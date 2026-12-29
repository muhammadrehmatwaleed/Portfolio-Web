import { connectDB } from '../server/lib/db.js';
import Profile from '../server/models/Profile.js';
import { authenticateAdmin } from '../server/lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  await connectDB();

  if (req.method === 'GET') {
    try {
      let profile = await Profile.findOne();
      if (!profile) {
        // Create initial default profile if none exists
        profile = await Profile.create({});
      }
      return res.status(200).json({ success: true, profile });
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

        profile = await Profile.findByIdAndUpdate(
          profile._id,
          { $set: updates },
          { new: true, strict: false }
        );
      }

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        profile,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
