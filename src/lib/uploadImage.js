import { supabase } from './supabase';

const BUCKET_NAME = 'images';

/**
 * Upload a single image file to Supabase Storage
 * @param {File} file - The file to upload
 * @param {string} folder - Subfolder within the bucket (e.g., 'covers', 'gallery')
 * @returns {Promise<string>} - Public URL of the uploaded image
 */
export const uploadImage = async (file, folder = 'vendors') => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(data.path);

  return urlData.publicUrl;
};

/**
 * Upload multiple image files to Supabase Storage
 * @param {FileList|File[]} files - Files to upload
 * @param {string} folder - Subfolder within the bucket
 * @returns {Promise<string[]>} - Array of public URLs
 */
export const uploadMultipleImages = async (files, folder = 'vendors/gallery') => {
  const uploadPromises = Array.from(files).map((file) => uploadImage(file, folder));
  return Promise.all(uploadPromises);
};

/**
 * Delete an image from Supabase Storage by its public URL
 * @param {string} publicUrl - The full public URL of the image
 */
export const deleteImage = async (publicUrl) => {
  const urlObj = new URL(publicUrl);
  const pathParts = urlObj.pathname.split(`/storage/v1/object/public/${BUCKET_NAME}/`);
  if (pathParts.length < 2) return;

  const filePath = pathParts[1];
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

  if (error) {
    console.error('Failed to delete image:', error.message);
  }
};
