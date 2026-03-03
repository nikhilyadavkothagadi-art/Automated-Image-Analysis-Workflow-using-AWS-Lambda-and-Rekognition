import React, { useEffect } from 'react';
import { useS3Images } from '../hooks/useS3Images';
import ImageGallery from '../components/gallery/ImageGallery';
import Layout from '../components/layout/Layout';
import { ArrowDownToLine } from 'lucide-react';
import Button from '../components/ui/Button';

const OutputGallery: React.FC = () => {
  const { images, loading, error, fetchImages } = useS3Images();

  useEffect(() => {
    fetchImages('output');
  }, [fetchImages]);

  return (
    <Layout title="Output Bucket">
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          View processed images from your AWS pipeline. These images have been transformed according to your configured processes.
        </p>
        
        <Button className="flex items-center gap-2">
          <ArrowDownToLine size={16} />
          <span>Download All</span>
        </Button>
      </div>
      
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <ImageGallery 
          images={images} 
          loading={loading}
          error={error}
        />
      </div>
    </Layout>
  );
};

export default OutputGallery;