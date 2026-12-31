import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const ALLOWED_MIME_TYPES = [
  'video/mp4',
  'video/webm',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
];

export const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateMediaFile(file) {
  if (!file) {
    return 'No file selected.';
  }
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return `Unsupported file type (${file.type || 'unknown'}). Allowed: MP4, WebM, JPG, PNG, WebP, AVIF.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `File exceeds 100 MB limit (${formatFileSize(file.size)}).`;
  }
  return null;
}

export function uploadMediaWithProgress({
  file,
  onProgress,
  signal,
}) {
  return new Promise(async (resolve, reject) => {
    const validationError = validateMediaFile(file);
    if (validationError) {
      reject(new Error(validationError));
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      // Demo mode simulation with progress & cancellation support
      let progress = 0;
      const interval = setInterval(() => {
        if (signal?.aborted) {
          clearInterval(interval);
          reject(new Error('Upload cancelled.'));
          return;
        }
        progress += 20;
        onProgress?.(Math.min(progress, 100));
        if (progress >= 100) {
          clearInterval(interval);
          resolve({
            mode: 'demo',
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
            publicUrl: URL.createObjectURL(file),
          });
        }
      }, 150);
      return;
    }

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        reject(new Error('Authentication required to upload media.'));
        return;
      }

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const filePath = `uploads/${Date.now()}-${safeName}`;
      const uploadUrl = `${supabaseUrl}/storage/v1/object/media/${filePath}`;

      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl, true);
      xhr.setRequestHeader('Authorization', `Bearer ${session.access_token}`);
      xhr.setRequestHeader('apikey', supabaseAnonKey);
      xhr.setRequestHeader('Content-Type', file.type);

      if (signal) {
        signal.addEventListener('abort', () => {
          xhr.abort();
          reject(new Error('Upload cancelled.'));
        });
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress?.(percent);
        }
      };

      xhr.onload = async () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const {
            data: { publicUrl },
          } = supabase.storage.from('media').getPublicUrl(filePath);

          const { error: dbError } = await supabase
            .from('media_assets')
            .insert([
              {
                file_name: file.name,
                file_path: filePath,
                public_url: publicUrl,
                mime_type: file.type,
                file_size: file.size,
                uploaded_by: session.user.id,
              },
            ]);

          if (dbError) {
            reject(
              new Error(`Uploaded file, but metadata save failed: ${dbError.message}`)
            );
            return;
          }

          resolve({
            mode: 'supabase',
            fileName: file.name,
            filePath,
            fileSize: file.size,
            mimeType: file.type,
            publicUrl,
          });
        } else {
          reject(new Error(`Upload failed (${xhr.status}).`));
        }
      };

      xhr.onerror = () => {
        reject(new Error('Network error during upload.'));
      };

      xhr.send(file);
    } catch (err) {
      reject(err);
    }
  });
}
