import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ImageItem } from '../../types';
import { formatFileSize, formatDate } from '../../utils/formatting';
import Button from '../ui/Button';

interface ImageDetailsProps {
  image: ImageItem;
  onClose: () => void;
}

const ImageDetails: React.FC<ImageDetailsProps> = ({ image, onClose }) => {
  // Close on escape key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-scale-in">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 className="font-medium text-lg text-slate-900 dark:text-white">{image.name}</h2>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Close details"
          >
            <X size={20} className="text-slate-500 dark:text-slate-400" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 p-4 max-h-[calc(90vh-4rem)] overflow-y-auto">
          <div className="relative aspect-square bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden">
            <img 
              src={image.url} 
              alt={image.name} 
              className="w-full h-full object-contain"
            />
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Details</h3>
              <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-500 dark:text-slate-400">File name:</span>
                  <span className="text-sm font-medium">{image.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Size:</span>
                  <span className="text-sm font-medium">{formatFileSize(image.size)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Last modified:</span>
                  <span className="text-sm font-medium">{formatDate(image.lastModified)}</span>
                </div>
              </div>
            </div>
            
            {image.metadata && Object.keys(image.metadata).length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Metadata</h3>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 space-y-2">
                  {Object.entries(image.metadata).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-sm text-slate-500 dark:text-slate-400">{key}:</span>
                      <span className="text-sm font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="pt-4 flex space-x-2">
              <a 
                href={image.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full">View Original</Button>
              </a>
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={onClose}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDetails;