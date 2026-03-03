import { useState, useCallback } from 'react';
import { S3Client, ListObjectsV2Command, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
// Removed unused uuid import
import { BucketType, ImageItem } from '../types';

// Debug log environment variables
console.log('Environment variables:', {
  region: import.meta.env.VITE_AWS_REGION,
  accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID ? '***' : 'not set',
  secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY ? '***' : 'not set',
  inputBucket: import.meta.env.VITE_AWS_INPUT_BUCKET,
  outputBucket: import.meta.env.VITE_AWS_OUTPUT_BUCKET
});

const s3Client = new S3Client({
  region: import.meta.env.VITE_AWS_REGION,
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID,
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY
  }
});

const BUCKET_NAMES = {
  input: import.meta.env.VITE_AWS_INPUT_BUCKET,
  output: import.meta.env.VITE_AWS_OUTPUT_BUCKET
};

if (!BUCKET_NAMES.input || !BUCKET_NAMES.output) {
  console.error('Missing required bucket names in environment variables');
}

export const useS3Images = () => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File, bucketType: BucketType = 'input') => {
    setLoading(true);
    setError(null);

    try {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        throw new Error('Only JPG and PNG images are allowed');
      }

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        throw new Error('Image size must be less than 5MB');
      }

      const key = file.name.replace(/[^a-zA-Z0-9.\-]/g, '_');
      
      console.log('Uploading file:', { 
        bucket: BUCKET_NAMES[bucketType],
        key,
        type: file.type,
        size: file.size 
      });

      const command = new PutObjectCommand({
        Bucket: BUCKET_NAMES[bucketType],
        Key: key,
        Body: await file.arrayBuffer(),
        ContentType: file.type,
      });

      const response = await s3Client.send(command);
      console.log('Upload successful:', response);
      
      // Refresh the image list
      await fetchImages(bucketType);
      return { success: true, key };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload image';
      console.error('Upload error:', errorMessage, err);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const fetchImages = useCallback(async (bucketType: BucketType) => {
    setLoading(true);
    setError(null);
    
    try {
      const bucketName = BUCKET_NAMES[bucketType];
      
      const command = new ListObjectsV2Command({
        Bucket: bucketName
      });

      const response = await s3Client.send(command);
      
      if (!response.Contents) {
        setImages([]);
        return;
      }

      const imageList = await Promise.all(
        response.Contents.map(async (item) => {
          if (!item.Key) return null;

          try {
            const getObjectCommand = new GetObjectCommand({
              Bucket: bucketName,
              Key: item.Key
            });

            const url = await getSignedUrl(s3Client, getObjectCommand, { expiresIn: 3600 });

            return {
              id: item.Key,
              name: item.Key.split('/').pop() || item.Key,
              url,
              size: item.Size ?? 0,
              lastModified: item.LastModified?.toISOString() ?? new Date().toISOString(),
              metadata: {}
            } as ImageItem;
          } catch (error) {
            console.error('Error generating URL for', item.Key, error);
            return null;
          }
        })
      );

      // Filter out null values and ensure type safety
      const validImages = imageList.filter((item): item is ImageItem => item !== null);
      setImages(validImages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch images');
    } finally {
      setLoading(false);
    }
  }, []);

  return { images, loading, error, fetchImages, uploadImage };
};