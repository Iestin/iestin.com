export interface ImageMetadata {
  id: string;
  title: string;
  description: string;
  categories: string[];
  url: string;
  uploadDate: string;
  dimensions?: {
    width: number;
    height: number;
  };
  location?: {
    name: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
}

export interface GalleryState {
  images: ImageMetadata[];
  selectedCategories: Set<string>;
  isModalOpen: boolean;
  currentImage: ImageMetadata | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
} 