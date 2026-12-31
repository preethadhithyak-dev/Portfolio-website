import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  createProject,
  updateProject,
  deleteProject,
} from '../../services/projectService';
import { PROJECT_CATEGORIES } from '../../data/projects';

const EMPTY_FORM = {
  title: '',
  client: '',
  category: PROJECT_CATEGORIES[1],
  year: '2026',
  duration: '01:30',
  thumbnailUrl: '',
  videoUrl: '',
  synopsis: '',
  featured: true,
};

export default function ProjectCrudManager({ projects, setProjects }) {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [notice, setNotice] = useState({ type: '', text: '' });

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (proj) => {
    setEditingId(proj.id);
    setForm({
      title: proj.title,
      client: proj.client || '',
      category: proj.category,
      year: proj.year,
      duration: proj.duration || '01:00',
      thumbnailUrl: proj.thumbnailUrl || '',
      videoUrl: proj.videoUrl || '',
      synopsis: proj.synopsis || '',
      featured: proj.featured ?? true,
    });
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });

    try {
      if (editingId) {
        await updateProject(editingId, form);
        setProjects((prev) =>
          prev.map((p) => (p.id === editingId ? { ...p, ...form } : p))
        );
        setNotice({ type: 'success', text: `Updated "${form.title}".` });
      } else {
        const res = await createProject(form);
        setProjects((prev) => [res.data, ...prev]);
        setNotice({ type: 'success', text: `Created "${form.title}".` });
      }
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Save failed.' });
    }
  };

  const togglePublish = async (proj) => {
    try {
      const nextFeatured = !proj.featured;
      await updateProject(proj.id, { ...proj, featured: nextFeatured });
      setProjects((prev) =>
        prev.map((p) =>
          p.id === proj.id ? { ...p, featured: nextFeatured } : p
        )
      );
      setNotice({
        type: 'success',
        text: `${proj.title} ${nextFeatured ? 'published' : 'unpublished'}.`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  const moveOrder = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setProjects(copy);
    setNotice({ type: 'success', text: `Reordered "${moved.title}".` });
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setConfirmDeleteId(null);
      setNotice({ type: 'success', text: 'Project deleted.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-silver-200">
          Portfolio Projects ({projects.length})
        </h2>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 bg-silver-50 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-void-950 hover:bg-titanium-300"
        >
          <Plus className="h-3.5 w-3.5" />
          New Project
        </button>
      </div>

      {notice.text && (
        <div
          role={notice.type === 'error' ? 'alert' : 'status'}
          className={`flex items-center gap-2 border px-4 py-3 font-mono text-xs ${
            notice.type === 'error'
              ? 'border-tally-500/40 bg-void-900 text-tally-500'
              : 'border-titanium-400/40 bg-void-900 text-titanium-300'
          }`}
        >
          {notice.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="border hairline-border bg-void-900 p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-bold text-silver-50">
            {editingId ? 'Edit Project' : 'Create New Project'}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Project Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Client / Brand"
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
              className="border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
            >
              {PROJECT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Thumbnail URL *"
              required
              value={form.thumbnailUrl}
              onChange={(e) =>
                setForm({ ...form, thumbnailUrl: e.target.value })
              }
              className="border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
            />
          </div>

          <textarea
            rows={3}
            required
            placeholder="Project Description *"
            value={form.synopsis}
            onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
            className="w-full border hairline-border bg-void-950 px-3.5 py-2.5 text-sm text-silver-100 focus:border-titanium-400 focus:outline-none"
          />

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="border hairline-border px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-400 hover:text-silver-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-silver-50 px-5 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-void-950 hover:bg-titanium-300"
            >
              {editingId ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      )}

      {/* Project List */}
      <div className="border hairline-border bg-void-900 divide-y hairline-border">
        {projects.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <p className="font-display text-sm font-semibold text-silver-50">
                  {item.title}
                </p>
                <span
                  className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 border ${
                    item.featured
                      ? 'border-titanium-400/40 text-titanium-300'
                      : 'border-silver-600/40 text-silver-600'
                  }`}
                >
                  {item.featured ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-silver-400">
                {item.client} &middot; {item.category} &middot; {item.year}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => moveOrder(idx, -1)}
                disabled={idx === 0}
                aria-label="Move up"
                className="p-1.5 text-silver-400 hover:text-silver-100 disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => moveOrder(idx, 1)}
                disabled={idx === projects.length - 1}
                aria-label="Move down"
                className="p-1.5 text-silver-400 hover:text-silver-100 disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => togglePublish(item)}
                aria-label={item.featured ? 'Unpublish' : 'Publish'}
                className="p-1.5 text-silver-400 hover:text-titanium-300"
              >
                {item.featured ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(item)}
                aria-label={`Edit ${item.title}`}
                className="p-1.5 text-silver-400 hover:text-titanium-300"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteId(item.id)}
                aria-label={`Delete ${item.title}`}
                className="p-1.5 text-silver-400 hover:text-tally-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmation Dialog */}
      {confirmDeleteId && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-void-950/90 p-4"
        >
          <div className="w-full max-w-sm border hairline-border bg-void-900 p-6">
            <h3 className="font-display text-lg font-bold text-silver-50">
              Confirm Deletion
            </h3>
            <p className="mt-2 text-xs text-silver-400">
              Are you sure you want to delete this project? Unrelated media in
              Storage will not be affected.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="border hairline-border px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteId)}
                className="bg-tally-500 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
