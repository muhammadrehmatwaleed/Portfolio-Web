import { connectDB } from '../lib/db.js';
import Testimonial from '../models/Testimonial.js';
import { authenticateAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  await connectDB();

  if (req.method === 'GET') {
    try {
      const testimonials = await Testimonial.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: testimonials.length, testimonials });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'POST') {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    try {
      const { name, role, company, avatar, content, rating } = req.body;
      if (!name || !role || !content) {
        return res.status(400).json({ success: false, message: 'Name, role, and content are required' });
      }

      const testimonial = await Testimonial.create({
        name,
        role,
        company: company || '',
        avatar: avatar || '',
        content,
        rating: rating || 5,
      });

      return res.status(201).json({ success: true, message: 'Testimonial added successfully', testimonial });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
