import { galleryData } from './gallery';

export interface Photo {
  id: string;
  title: string;
  description?: string;
  tags: string[];
  taken?: string;
  /** Image URLs. Absent on sample entries, which render as a tinted tile. */
  thumb?: string;
  full?: string;
  width?: number;
  height?: number;
}

// Photos live outside the repo: in an R2 bucket in production, or in
// public/_photos during development. Both hold a photos.json manifest.
const base = (import.meta.env.VITE_PHOTOS_BASE ?? '/_photos').replace(/\/$/, '');

const samples: Photo[] = galleryData.map((g) => ({
  id: g.id,
  title: g.title,
  description: g.description,
  tags: g.categories,
}));

export async function loadPhotos(): Promise<{ photos: Photo[]; sample: boolean }> {
  try {
    const res = await fetch(`${base}/photos.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const manifest = (await res.json()) as { photos: Photo[] };
    if (!Array.isArray(manifest.photos) || manifest.photos.length === 0) throw new Error('empty');
    const photos = manifest.photos.map((p) => ({
      ...p,
      thumb: p.thumb && `${base}/${p.thumb}`,
      full: p.full && `${base}/${p.full}`,
    }));
    return { photos, sample: false };
  } catch {
    // No library reachable yet: show the sample titles so the window isn't empty.
    return { photos: samples, sample: true };
  }
}
