export interface ImageItem {
  id: string;
  url: string;
  name: string;
  size?: number;
  lastModified?: string;
  metadata?: Record<string, string>;
}

export type BucketType = 'input' | 'output';

export interface GalleryContextType {
  loading: boolean;
  error: string | null;
  images: ImageItem[];
  fetchImages: (bucketType: BucketType) => Promise<void>;
}