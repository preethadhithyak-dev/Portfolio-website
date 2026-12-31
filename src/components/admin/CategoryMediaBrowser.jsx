import { useState } from 'react';
import { Folder, FolderPlus, Trash2, ArrowRightLeft } from 'lucide-react';
import {
  ROOT_CATEGORIES,
  createStorageFolder,
  deleteStorageFolder,
} from '../../services/storageTreeService';

export default function CategoryMediaBrowser() {
  const [selectedCategory, setSelectedCategory] = useState(ROOT_CATEGORIES[0].id);
  const [foldersByCat, setFoldersByCat] = useState(() =>
    Object.fromEntries(
      ROOT_CATEGORIES.map((c) => [c.id, c.defaultSubfolders])
    )
  );
  const [newFolderName, setNewFolderName] = useState('');
  const [feedback, setFeedback] = useState('');

  const currentFolders = foldersByCat[selectedCategory] || [];

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    try {
      const res = await createStorageFolder(selectedCategory, newFolderName);
      const slug = res.path.split('/').pop();
      setFoldersByCat((prev) => ({
        ...prev,
        [selectedCategory]: Array.from(new Set([...(prev[selectedCategory] || []), slug])),
      }));
      setNewFolderName('');
      setFeedback(`Created /${res.path}`);
    } catch (err) {
      setFeedback(err.message);
    }
  };

  const handleDeleteFolder = async (folder) => {
    try {
      await deleteStorageFolder(`${selectedCategory}/${folder}`);
      setFoldersByCat((prev) => ({
        ...prev,
        [selectedCategory]: (prev[selectedCategory] || []).filter(
          (f) => f !== folder
        ),
      }));
      setFeedback(`Deleted /${selectedCategory}/${folder}`);
    } catch (err) {
      setFeedback(err.message);
    }
  };

  return (
    <div className="mt-8 border hairline-border bg-void-900 p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
            Storage Architecture
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-silver-50">
            Category &amp; Folder Manager
          </h3>
        </div>
        <span className="font-mono text-[10px] text-silver-600">
          Isolated paths prevent accidental media deletion
        </span>
      </div>

      {/* Root Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b hairline-border pb-4">
        {ROOT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.id);
              setFeedback('');
            }}
            className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition ${
              selectedCategory === cat.id
                ? 'bg-silver-50 text-void-950 font-semibold'
                : 'border hairline-border bg-void-950 text-silver-400 hover:text-silver-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Create Folder Form */}
      <form onSubmit={handleCreateFolder} className="mt-6 flex gap-3">
        <input
          type="text"
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          placeholder={`New folder inside /${selectedCategory}/...`}
          className="flex-1 border hairline-border bg-void-950 px-4 py-2 text-xs text-silver-100 placeholder:text-silver-600 focus:border-titanium-400 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 border hairline-border bg-void-950 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-200 hover:border-titanium-400 hover:text-titanium-300"
        >
          <FolderPlus className="h-3.5 w-3.5" />
          Create Folder
        </button>
      </form>

      {/* Folder List */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {currentFolders.map((folder) => (
          <div
            key={folder}
            className="flex items-center justify-between border hairline-border bg-void-950 px-4 py-3"
          >
            <div className="flex items-center gap-2.5">
              <Folder className="h-4 w-4 text-titanium-400" />
              <span className="font-mono text-xs text-silver-200">
                /{selectedCategory}/{folder}/
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                title="Move files supported via storageTreeService"
                className="p-1 text-silver-600"
              >
                <ArrowRightLeft className="h-3.5 w-3.5" />
              </span>
              <button
                type="button"
                onClick={() => handleDeleteFolder(folder)}
                aria-label={`Delete folder ${folder}`}
                className="p-1 text-silver-400 hover:text-tally-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {feedback && (
        <p className="mt-4 font-mono text-xs text-titanium-300">{feedback}</p>
      )}
    </div>
  );
}
