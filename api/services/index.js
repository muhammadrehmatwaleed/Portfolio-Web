import { connectDB } from '../lib/db.js';
import Service from '../models/Service.js';
import { authenticateAdmin } from '../lib/auth.js';
import { DEFAULT_SERVICES } from '../../client/src/data/defaultServices.js';

const SEED_SERVICES = DEFAULT_SERVICES.map(({ _id, ...rest }) => rest);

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
      let services = await Service.find().sort({ order: 1, createdAt: 1 });
      if (services.length === 0) {
        services = await Service.insertMany(SEED_SERVICES);
      }
      return res.status(200).json({ success: true, count: services.length, services });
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
      const { title, subtitle, description, features, techStack, priceTag, icon, featured, order } = req.body;
      if (!title || !description) {
        return res.status(400).json({ success: false, message: 'Title and description are required' });
      }

      const service = await Service.create({
        title,
        subtitle: subtitle || '',
        description,
        features: Array.isArray(features) ? features : [],
        techStack: Array.isArray(techStack) ? techStack : [],
        priceTag: priceTag || '',
        icon: icon || 'Code2',
        featured: Boolean(featured),
        order: Number(order) || 0,
      });

      return res.status(201).json({ success: true, message: 'Service added successfully', service });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
