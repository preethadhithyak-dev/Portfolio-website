import { useState } from 'react';
import { ImagePlus, CheckCircle2, Crop } from 'lucide-react';
import { updateProject } from '../../services/projectService';
import { uploadMediaWithProgress } from '../../services/mediaService';

const ASPECT_OPTIONS = [
  { id: '16:9', label: '16:9 Cinema', ratio: 16 / 9, cls: 'aspect-video' },
  { id: '21:9', label: '21:9 Anamorphic', ratio: 21 / 9, cls: 'aspect-[21/9]' },
  { id: '4:5', label: '4:5 Editorial', ratio: 4 / 5, cls: 'aspect-[4/5]' },
];

function cropAndOptimizeImage(file, targetRatio) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const srcRatio = img.width / img.height;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (srcRatio > targetRatio) {
        sw = img.height * targetRatio;
        sx = (img.width - sw) / 2;
      } else if (srcRatio < targetRatio) {
        sh = img.width / targetRatio;
        sy = (img.height - sh) / 2;
      }

      const outWidth = Math.min(1600, Math.round(sw));
      const outHeight = Math.round(outWidth / targetRatio);

      const canvas = document.createElement('canvas');
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outWidth, outHeight);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Image optimization failed.'));
            return;
          }
          const optimizedFile = new File(
            [blob],
            file.name.replace(/\.[^.]+$/, '.webp'),
            { type: 'image/webp' }
          );
          resolve({
            file: optimizedFile,
            previewUrl: URL.createObjectURL(blob),
          });
        },
        'image/webp',
        0.86
      );
    };
    img.onerror = () => reject(new Error('Unable to read image.'));
    img.src = url;
  });
}

export default function ThumbnailManager({ projects, setProjects }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id || '');
  const [aspect, setAspect] = useState(ASPECT_OPTIONS[0]);
  const [previewUrl, setPreviewUrl] = useState('');
  const [optimizedFile, setOptimizedFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  const selectedProject = projects.find((p) => p.id === selectedId) || projects[0];

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus('');
    try {
      const result = await cropAndOptimizeImage(file, aspect.ratio);
      setOptimizedFile(result.file);
      setPreviewUrl(result.previewUrl);
      setStatus(`Optimized to WebP (${(result.file.size / 1024).toFixed(0)} KB)`);
    } catch (err) {
      setStatus(err.message);
    }
  };

  const handlePublishThumbnail = async () => {
    if (!selectedProject || !optimizedFile) return;
    setSaving(true);
    try {
      const uploadRes = await uploadMediaWithProgress({ file: optimizedFile });
      const nextUrl = uploadRes.publicUrl || previewUrl;
      await updateProject(selectedProject.id, {
        ...selectedProject,
        thumbnailUrl: nextUrl,
        aspectRatio: aspect.id,
      });
      setProjects((prev) =>
        prev.map((p) =>
          p.id === selectedProject.id
            ? { ...p, thumbnailUrl: nextUrl, aspectRatio: aspect.id }
            : p
        )
      );
      setStatus(`Thumbnail updated for "${selectedProject.title}".`);
    } catch (err) {
      setStatus(err.message || 'Failed to update thumbnail.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-8 border hairline-border bg-void-900 p-8">
      <div className="flex items-center gap-2.5 text-titanium-400">
        <Crop className="h-4 w-4" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          Thumbnail &amp; Aspect Ratio Control
        </span>
      </div>
      <h3 className="mt-2 font-display text-xl font-bold text-silver-50">
        Custom Thumbnail Manager
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-silver-400">
              Target Project
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="mt-2 w-full border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.client})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-silver-400">
              Aspect Ratio
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAspect(opt)}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition ${
                    aspect.id === opt.id
                      ? 'bg-silver-50 text-void-950 font-semibold'
                      : 'border hairline-border bg-void-950 text-silver-400 hover:text-silver-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 border hairline-border bg-void-950 px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-silver-200 hover:border-titanium-400 hover:text-titanium-300">
            <ImagePlus className="h-4 w-4" />
            Select &amp; Crop Thumbnail
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>

          {optimizedFile && (
            <button
              type="button"
              onClick={handlePublishThumbnail}
              disabled={saving}
              className="ml-3 inline-flex items-center gap-2 bg-silver-50 px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-void-950 hover:bg-titanium-300 disabled:opacity-60"
            >
              {saving ? 'Publishing...' : 'Publish Thumbnail'}
            </button>
          )}

          {status && (
            <p className="flex items-center gap-2 font-mono text-xs text-titanium-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              {status}
            </p>
          )}
        </div>

        {/* Live Preview */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-silver-400 mb-2">
            Preview ({aspect.id})
          </p>
          <div
            className={`w-full overflow-hidden border hairline-border bg-void-950 ${aspect.cls}`}
          >
            <img
              src={previewUrl || selectedProject?.thumbnailUrl}
              alt="Thumbnail preview"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
