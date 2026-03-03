import React, { useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { ImageItem } from '../../types';
import { formatFileSize, formatDate } from '../../utils/formatting';

interface ImageCardProps {
  image: ImageItem;
  onClick?: (image: ImageItem) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleClick = () => {
    if (onClick) onClick(image);
  };

  return (
    <div 
      className="group relative bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 h-[220px]"
      onClick={handleClick}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
      
      {/* Image placeholder / skeleton */}
      {!loaded && !error && (
        <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 animate-pulse" />
      )}
      
      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 dark:bg-red-900/20">
          <p className="text-red-500 dark:text-red-400 text-sm">Failed to load image</p>
        </div>
      )}
      
      {/* Actual image */}
      <img
        src={image.url}
        alt={image.name}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
      
      {/* Hover overlay with info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent z-20 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-medium truncate mb-1">{image.name}</h3>
        <div className="flex items-center justify-between text-xs text-white/80">
          <span>{formatFileSize(image.size)}</span>
          <span>{formatDate(image.lastModified).split(',')[0]}</span>
        </div>
      </div>
      
      {/* Action buttons on hover */}
      <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <button 
          className="p-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors"
          aria-label="View details"
          onClick={(e) => {
            e.stopPropagation();
            if (onClick) onClick(image);
          }}
        >
          <Info size={14} className="text-slate-700 dark:text-slate-200" />
        </button>
        <a
          href={image.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors"
          aria-label="Open original"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink size={14} className="text-slate-700 dark:text-slate-200" />
        </a>
      </div>
    </div>
  );
};

export default ImageCard;