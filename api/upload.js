import { uploadImage, uploadDocument } from '../server/lib/cloudinary.js';
import { authenticateAdmin } from '../server/lib/auth.js';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // Allows high quality base64 image uploads within serverless limits
    },
  },
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const auth = authenticateAdmin(req);
  if (!auth.authenticated) {
    return res.status(401).json({ success: false, message: auth.error });
  }

  try {
    const { image, file, folder, resourceType, fileName } = req.body || {};
    const payload = file || image;

    if (!payload) {
      return res.status(400).json({ success: false, message: 'No file data provided' });
    }

    const isDocument = resourceType === 'raw' || (typeof payload === 'string' && !payload.startsWith('data:image/'));
    const result = isDocument
      ? await uploadDocument(payload, folder || 'mrw_resume', fileName || 'resume.pdf')
      : await uploadImage(payload, folder || 'mrw_portfolio');

    return res.status(200).json({
      success: true,
      message: isDocument ? 'Document uploaded successfully' : 'Image uploaded successfully',
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
    });
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to upload image to Cloudinary. Check your environment keys.',
      error: error.message,
    });
  }
}
