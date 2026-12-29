import { connectDB } from '../lib/db.js';
import Testimonial from '../models/Testimonial.js';
import { authenticateAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Testimonial ID is required' });
  }

  await connectDB();

  if (req.method === 'GET') {
    try {
      const testimonial = await Testimonial.findById(id);
      if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found' });
      }
      return res.status(200).json({ success: true, testimonial });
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
      const { name, role, company, avatar, content, rating } = req.body;
      const testimonial = await Testimonial.findByIdAndUpdate(
        id,
        { name, role, company, avatar, content, rating },
        { new: true, runValidators: true }
      );

      if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found' });
      }

      return res.status(200).json({ success: true, message: 'Testimonial updated', testimonial });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'DELETE') {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    try {
      const testimonial = await Testimonial.findByIdAndDelete(id);
      if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found' });
      }
      return res.status(200).json({ success: true, message: 'Testimonial deleted' });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
