import { useRef, useState } from 'react';
import { UploadCloud, X, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  uploadMediaWithProgress,
  formatFileSize,
} from '../../services/mediaService';

export default function MediaUploadManager() {
  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | uploading | success | error
  const [message, setMessage] = useState('');
  const abortRef = useRef(null);

  const startUpload = async (file) => {
    if (!file) return;
    setSelectedFile(file);
    setProgress(0);
    setStatus('uploading');
    setMessage('');

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await uploadMediaWithProgress({
        file,
        onProgress: setProgress,
        signal: controller.signal,
      });
      setStatus('success');
      setMessage(
        result.mode === 'demo'
          ? `Demo upload complete: ${result.fileName} (${formatFileSize(result.fileSize)})`
          : `Uploaded ${result.fileName} (${formatFileSize(result.fileSize)}) and saved metadata.`
      );
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Upload failed.');
    } finally {
      abortRef.current = null;
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    startUpload(file);
  };

  return (
    <div className="border hairline-border bg-void-900 p-8">
      <h2 className="font-display text-xl font-bold text-silver-50">
        Media Upload Manager
      </h2>
      <p className="mt-2 text-sm text-silver-400">
        Upload MP4, WebM, JPG, PNG, WebP, or AVIF assets (max 100 MB) to
        Supabase Storage.
      </p>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`mt-6 flex cursor-pointer flex-col items-center justify-center border border-dashed p-10 text-center transition ${
          dragging
            ? 'border-titanium-400 bg-void-850'
            : 'border-silver-600 bg-void-950 hover:border-titanium-400'
        }`}
      >
        <UploadCloud className="h-8 w-8 text-titanium-400" />
        <span className="mt-3 font-mono text-xs uppercase tracking-widest text-silver-200">
          Drag &amp; Drop or Click to Select File
        </span>
        <span className="mt-1 font-mono text-[10px] text-silver-600">
          MP4, WEBM, JPG, PNG, WEBP, AVIF — Max 100 MB
        </span>
        <input
          type="file"
          accept="video/mp4,video/webm,image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => startUpload(e.target.files?.[0])}
          disabled={status === 'uploading'}
          className="hidden"
        />
      </label>

      {selectedFile && (
        <div className="mt-6 border hairline-border bg-void-950 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-mono text-xs text-silver-100">
                {selectedFile.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-silver-600">
                {formatFileSize(selectedFile.size)} &middot;{' '}
                {selectedFile.type || 'unknown'}
              </p>
            </div>

            {status === 'uploading' && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-1 border hairline-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-tally-500 hover:border-tally-500"
              >
                <X className="h-3 w-3" />
                Cancel
              </button>
            )}
          </div>

          {status === 'uploading' && (
            <div className="mt-3">
              <div className="h-1.5 w-full bg-void-800">
                <div
                  className="h-full bg-titanium-400 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-silver-400">
                {progress}%
              </p>
            </div>
          )}
        </div>
      )}

      {status === 'success' && message && (
        <div className="mt-4 flex items-center gap-2 font-mono text-xs text-titanium-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {status === 'error' && message && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 font-mono text-xs text-tally-500"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
