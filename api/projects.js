import { connectDB } from '../server/lib/db.js';
import Project from '../server/models/Project.js';
import { authenticateAdmin } from '../server/lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query || {};

  await connectDB();

  if (id) {
    if (req.method === 'GET') {
      try {
        const project = await Project.findById(id);
        if (!project) {
          return res.status(404).json({ success: false, message: 'Project not found' });
        }
        return res.status(200).json({ success: true, project });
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
        const { title, category, description, longDescription, image, tags, githubUrl, liveUrl, featured, order } = req.body;

        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (category !== undefined) updateData.category = category;
        if (description !== undefined) updateData.description = description;
        if (longDescription !== undefined) updateData.longDescription = longDescription;
        if (image !== undefined) updateData.image = image;
        if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
        if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
        if (liveUrl !== undefined) updateData.liveUrl = liveUrl;
        if (featured !== undefined) updateData.featured = Boolean(featured);
        if (order !== undefined) updateData.order = Number(order);

        const project = await Project.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        if (!project) {
          return res.status(404).json({ success: false, message: 'Project not found' });
        }

        return res.status(200).json({ success: true, message: 'Project updated successfully', project });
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
        const project = await Project.findByIdAndDelete(id);
        if (!project) {
          return res.status(404).json({ success: false, message: 'Project not found' });
        }
        return res.status(200).json({ success: true, message: 'Project deleted successfully' });
      } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
      }
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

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
        tags: Array.isArray(tags) ? tags : tags ? tags.split(',').map((t) => t.trim()) : [],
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
