import React, { useEffect, useRef } from 'react';
import { useS3Images } from '../hooks/useS3Images';
import ImageGallery from '../components/gallery/ImageGallery';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import { UploadCloud } from 'lucide-react';

const InputGallery: React.FC = () => {
  const { images, loading, error, fetchImages, uploadImage } = useS3Images();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchImages('input');
  }, [fetchImages]);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const result = await uploadImage(file, 'input');
      if (result?.success) {
        console.log('Upload successful:', result.key);
        // Optional: Show success toast/notification here
      } else {
        console.error('Upload failed:', result?.error);
        // Error is already set in the hook and will be displayed by the ImageGallery
      }
    } catch (err) {
      console.error('Upload error:', err);
      // Error is already set in the hook and will be displayed by the ImageGallery
    } finally {
      // Reset the file input to allow re-uploading the same file
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <Layout title="Input Bucket">
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Browse and manage original images stored in your input S3 bucket. These images are ready for processing.
        </p>
        
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleUpload}
          accept="image/jpeg,image/png"
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload">
          <Button className="flex items-center gap-2" as="span">
            <UploadCloud size={16} />
            <span>Upload Image</span>
          </Button>
        </label>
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

export default InputGallery;