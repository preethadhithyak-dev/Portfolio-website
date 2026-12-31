import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { STUDIO_PROJECTS } from '../data/projects';

export async function fetchProjects() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: STUDIO_PROJECTS, source: 'fallback' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('year', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: STUDIO_PROJECTS, source: 'fallback' };
    }

    return { data, source: 'supabase' };
  } catch {
    return { data: STUDIO_PROJECTS, source: 'fallback' };
  }
}

export async function fetchProjectBySlug(slug) {
  if (!isSupabaseConfigured || !supabase) {
    const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
    return { data: found, source: 'fallback' };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
      return { data: found, source: 'fallback' };
    }

    return { data, source: 'supabase' };
  } catch {
    const found = STUDIO_PROJECTS.find((p) => p.slug === slug) || null;
    return { data: found, source: 'fallback' };
  }
}

export async function createProject(payload) {
  const slug =
    payload.slug ||
    payload.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const record = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    slug,
    title: payload.title.trim(),
    client: payload.client?.trim() || 'Deviser Visuals',
    category: payload.category,
    year: payload.year || String(new Date().getFullYear()),
    duration: payload.duration || '01:00',
    role: payload.role || 'Lead Editor',
    aspectRatio: payload.aspectRatio || '16:9',
    featured: payload.published ?? true,
    thumbnailUrl: payload.thumbnailUrl,
    videoUrl: payload.videoUrl || '',
    synopsis: payload.synopsis.trim(),
  };

  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', data: record };
  }

  const { data, error } = await supabase
    .from('projects')
    .insert([
      {
        slug: record.slug,
        title: record.title,
        client: record.client,
        category: record.category,
        year: record.year,
        duration: record.duration,
        role: record.role,
        aspect_ratio: record.aspectRatio,
        featured: record.featured,
        thumbnail_url: record.thumbnailUrl,
        video_url: record.videoUrl,
        synopsis: record.synopsis,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return { ok: true, mode: 'supabase', data };
}

export async function updateProject(id, updates) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', id, updates };
  }

  const { data, error } = await supabase
    .from('projects')
    .update({
      title: updates.title,
      category: updates.category,
      thumbnail_url: updates.thumbnailUrl,
      synopsis: updates.synopsis,
      featured: updates.featured,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return { ok: true, mode: 'supabase', data };
}

export async function deleteProject(id) {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true, mode: 'demo', id };
  }

  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
  return { ok: true, mode: 'supabase', id };
}
