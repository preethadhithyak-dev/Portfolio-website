import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const ROOT_CATEGORIES = [
  { id: 'videos', label: '/videos', defaultSubfolders: ['cinematic-edits', 'music-videos'] },
  { id: 'posters', label: '/posters', defaultSubfolders: ['movie-posters', 'typography'] },
  { id: 'wallpapers', label: '/wallpapers', defaultSubfolders: ['desktop', 'mobile'] },
  { id: 'motion-graphics', label: '/motion-graphics', defaultSubfolders: ['logo-animation', 'vfx'] },
  { id: 'thumbnails', label: '/thumbnails', defaultSubfolders: ['featured'] },
  { id: 'profile', label: '/profile', defaultSubfolders: ['portraits'] },
];

export async function createStorageFolder(category, folderName) {
  const cleanName = folderName.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
  if (!cleanName) throw new Error('Folder name is required.');
  const path = `${category}/${cleanName}/.keep`;

  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', path: `${category}/${cleanName}` };
  }

  const { error } = await supabase.storage
    .from('media')
    .upload(path, new Blob([''], { type: 'text/plain' }), { upsert: true });

  if (error) throw new Error(error.message);
  return { ok: true, mode: 'supabase', path: `${category}/${cleanName}` };
}

export async function moveStorageFile(fromPath, toPath) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', fromPath, toPath };
  }

  const { error: moveError } = await supabase.storage
    .from('media')
    .move(fromPath, toPath);

  if (moveError) throw new Error(moveError.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from('media').getPublicUrl(toPath);

  await supabase
    .from('media_assets')
    .update({ file_path: toPath, public_url: publicUrl })
    .eq('file_path', fromPath);

  return { ok: true, mode: 'supabase', fromPath, toPath, publicUrl };
}

export async function deleteStorageFolder(folderPath) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', folderPath };
  }

  const { data: items, error: listError } = await supabase.storage
    .from('media')
    .list(folderPath);

  if (listError) throw new Error(listError.message);

  if (items && items.length > 0) {
    const paths = items.map((item) => `${folderPath}/${item.name}`);
    const { error: removeError } = await supabase.storage
      .from('media')
      .remove(paths);
    if (removeError) throw new Error(removeError.message);

    await supabase.from('media_assets').delete().in('file_path', paths);
  }

  return { ok: true, mode: 'supabase', folderPath };
}
