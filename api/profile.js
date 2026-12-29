import { connectDB } from '../server/lib/db.js';
import Profile from '../server/models/Profile.js';
import { authenticateAdmin } from '../server/lib/auth.js';
import cloudinary from '../server/lib/cloudinary.js';

function extractCloudinaryRawPublicId(url) {
  const match = String(url || '').match(/\/raw\/upload\/(?:v\d+\/)?(.+?)(?:\?|$)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  await connectDB();

  if (req.method === 'GET' && req.query?.download === 'cv') {
    try {
      const profile = await Profile.findOne();
      const fileName = (profile?.resumeFileName || 'Muhammad_Rehmat_Waleed_CV.pdf').replace(/["\r\n]/g, '');

      // 1. Serve directly from MongoDB if uploaded CV data is stored
      if (profile?.resumeData && profile.resumeData.startsWith('data:')) {
        const match = profile.resumeData.match(/^data:([^;]+);base64,(.+)$/);
        if (match) {
          const mimeType = match[1] || 'application/pdf';
          const buffer = Buffer.from(match[2], 'base64');
          res.statusCode = 200;
          res.setHeader('Content-Type', mimeType);
          res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
          res.setHeader('Content-Length', buffer.length);
          return res.end(buffer);
        }
      }

      // 2. If resumeUrl is an external URL (e.g. Cloudinary), fetch on server (with signed URL fallback)
      const url = profile?.resumeUrl || '';
      if (url.startsWith('http://') || url.startsWith('https://')) {
        let response = await fetch(url);

        if (!response.ok && url.includes('res.cloudinary.com/') && url.includes('/raw/upload/')) {
          const publicId = extractCloudinaryRawPublicId(url);
          if (publicId && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
            const signedUrl = cloudinary.utils.private_download_url(publicId, '', {
              resource_type: 'raw',
              type: 'upload',
              attachment: true,
            });
            response = await fetch(signedUrl);
          }
        }

        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const contentType = response.headers.get('content-type') || 'application/pdf';
          res.statusCode = 200;
          res.setHeader('Content-Type', contentType);
          res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
          res.setHeader('Content-Length', buffer.length);
          return res.end(buffer);
        }
      }

      // 3. Fallback to bundled /resume.pdf
      res.statusCode = 302;
      res.setHeader('Location', '/resume.pdf');
      return res.end();
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'GET') {
    try {
      let profile = await Profile.findOne();
      if (!profile) {
        profile = await Profile.create({});
      }

      const profileObj = profile.toObject ? profile.toObject() : { ...profile };
      const hasUploadedResume = Boolean(profileObj.resumeData);
      const isCloudinaryRaw =
        typeof profileObj.resumeUrl === 'string' &&
        profileObj.resumeUrl.includes('res.cloudinary.com/') &&
        profileObj.resumeUrl.includes('/raw/');

      if (hasUploadedResume || isCloudinaryRaw) {
        profileObj.resumeUrl = '/api/profile?download=cv';
      }
      delete profileObj.resumeData;

      return res.status(200).json({ success: true, profile: profileObj });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'PUT') {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    try {
      const { _id, __v, createdAt, updatedAt, ...updates } = req.body || {};
      let profile = await Profile.findOne();
      if (!profile) {
        profile = new Profile(updates);
        await profile.save();
      } else {
        const currentSocial = profile.socialLinks?.toObject?.() || profile.socialLinks || {};
        const currentStats = profile.stats?.toObject?.() || profile.stats || {};

        if (updates.socialLinks) {
          updates.socialLinks = { ...currentSocial, ...updates.socialLinks };
        }
        if (updates.stats) {
          updates.stats = { ...currentStats, ...updates.stats };
        }

        // If admin manually pastes an external/local URL without resumeData, clear stale resumeData
        if (updates.resumeUrl && !updates.resumeData && updates.resumeUrl !== '/api/profile?download=cv') {
          updates.resumeData = '';
        }

        profile = await Profile.findByIdAndUpdate(
          profile._id,
          { $set: updates },
          { new: true, strict: false }
        );
      }

      const profileObj = profile.toObject ? profile.toObject() : { ...profile };
      if (profileObj.resumeData) {
        profileObj.resumeUrl = '/api/profile?download=cv';
      }
      delete profileObj.resumeData;

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        profile: profileObj,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
