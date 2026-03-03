import React, { useEffect, useState } from 'react';
import { ImageItem } from '../../types';
import ImageCard from '../ui/ImageCard';
import Loader from '../ui/Loader';
import ImageDetails from './ImageDetails';

interface ImageGalleryProps {
  images: ImageItem[];
  loading: boolean;
  error: string | null;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, loading, error }) => {
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);

  // Grid layout for different screen sizes
  const gridClass = "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
  
  // Create skeleton loaders for loading state
  const skeletons = Array.from({ length: 8 }).map((_, index) => (
    <div 
      key={`skeleton-${index}`}
      className="bg-slate-200 dark:bg-slate-700 rounded-lg h-[220px] animate-pulse"
    />
  ));

  return (
    <div className="w-full">
      {error && (
        <div className="p-4 mb-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {loading ? (
        <div className={gridClass}>
          {skeletons}
        </div>
      ) : images.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-slate-500 dark:text-slate-400 mb-2">No images found</p>
          <p className="text-sm text-slate-400 dark:text-slate-500">Upload images to see them here</p>
        </div>
      ) : (
        <div className={gridClass}>
          {images.map(image => (
            <ImageCard 
              key={image.id} 
              image={image} 
              onClick={(img) => setSelectedImage(img)}
            />
          ))}
        </div>
      )}

      {/* Image details modal */}
      {selectedImage && (
        <ImageDetails 
          image={selectedImage} 
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
};

export default ImageGallery;