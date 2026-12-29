import { connectDB } from '../lib/db.js';
import Project from '../models/Project.js';
import { authenticateAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  await connectDB();

  // GET all projects
  if (req.method === 'GET') {
    try {
      const { category, featured } = req.query;
      const filter = {};

      if (category && category !== 'All') {
        filter.category = category;
      }
      if (featured === 'true') {
        filter.featured = true;
      }

      const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
      return res.status(200).json({ success: true, count: projects.length, projects });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // POST create new project (admin protected)
  if (req.method === 'POST') {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    try {
      const { title, category, description, longDescription, image, tags, githubUrl, liveUrl, featured, order } = req.body;

      if (!title || !description || !image) {
        return res.status(400).json({ success: false, message: 'Title, description, and image are required' });
      }

      const project = await Project.create({
        title,
        category: category || 'Full Stack',
        description,
        longDescription: longDescription || '',
        image,
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []),
        githubUrl: githubUrl || '',
        liveUrl: liveUrl || '',
        featured: Boolean(featured),
        order: Number(order) || 0,
      });

      return res.status(201).json({ success: true, message: 'Project created successfully', project });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
