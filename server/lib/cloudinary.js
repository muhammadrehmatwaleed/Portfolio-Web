// Cloudinary helper for in-memory image uploads
// FREE TIER ONLY: Cloudinary free tier 25GB storage/bandwidth

import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Upload base64 or data URI image directly to Cloudinary
 * @param {string} dataUri - e.g. "data:image/png;base64,..."
 * @param {string} folder - target Cloudinary folder name
 */
export async function uploadImage(dataUri, folder = 'mrw_portfolio') {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
    throw new Error('Cloudinary credentials are not configured in environment variables.');
  }

  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      dataUri,
      {
        folder,
        resource_type: 'image',
        transformation: [
          { quality: 'auto:good' },
          { fetch_format: 'auto' }
        ]
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
  });
}

/**
 * Upload raw document (e.g. PDF / DOCX resume) directly to Cloudinary
 * @param {string} dataUri - base64 data URI
 * @param {string} folder - target Cloudinary folder name
 * @param {string} fileName - optional original filename
 */
export async function uploadDocument(dataUri, folder = 'mrw_resume', fileName = 'resume.pdf') {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
    throw new Error('Cloudinary credentials are not configured in environment variables.');
  }

  const safeName = String(fileName || 'resume.pdf')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\s+/g, '_');

  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      dataUri,
      {
        folder,
        resource_type: 'raw',
        access_mode: 'public',
        public_id: `${Date.now()}_${safeName}`,
        use_filename: true,
        unique_filename: false,
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
  });
}

export default cloudinary;
