import type { ImageMetadata, ApiResponse } from '../types/gallery';

const API_BASE_URL = 'http://localhost:8787';

export function filterImagesByCategories(images: ImageMetadata[], selectedCategories: Set<string>): ImageMetadata[] {
  if (selectedCategories.size === 0) return images;
  return images.filter(image => 
    image.categories.some((category: string) => selectedCategories.has(category))
  );
}

export function getAllCategories(images: ImageMetadata[]): string[] {
  const categoriesSet = new Set<string>();
  images.forEach(image => {
    image.categories.forEach((category: string) => categoriesSet.add(category));
  });
  return Array.from(categoriesSet).sort();
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export async function fetchGalleryImages(): Promise<ImageMetadata[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/images`);
    if (!response.ok) throw new Error('Failed to fetch gallery images');
    
    const result = await response.json() as ApiResponse<ImageMetadata[]>;
    if (!result.success) {
      throw new Error(result.error || 'Failed to fetch gallery images');
    }

    return result.data || [];
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    return [];
  }
} 