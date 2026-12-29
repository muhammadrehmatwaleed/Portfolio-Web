import { connectDB } from '../lib/db.js';
import Service from '../models/Service.js';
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
    return res.status(400).json({ success: false, message: 'Service ID is required' });
  }

  await connectDB();

  if (req.method === 'GET') {
    try {
      const service = await Service.findById(id);
      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found' });
      }
      return res.status(200).json({ success: true, service });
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
      const { title, subtitle, description, features, techStack, priceTag, icon, featured, order } = req.body;
      const service = await Service.findByIdAndUpdate(
        id,
        {
          title,
          subtitle: subtitle || '',
          description,
          features: Array.isArray(features) ? features : [],
          techStack: Array.isArray(techStack) ? techStack : [],
          priceTag: priceTag || '',
          icon: icon || 'Code2',
          featured: Boolean(featured),
          order: Number(order) || 0,
        },
        { new: true, runValidators: true, strict: false }
      );

      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found' });
      }

      return res.status(200).json({ success: true, message: 'Service updated', service });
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
      const service = await Service.findByIdAndDelete(id);
      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found' });
      }
      return res.status(200).json({ success: true, message: 'Service deleted' });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
