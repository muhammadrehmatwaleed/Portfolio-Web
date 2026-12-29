import { connectDB } from '../lib/db.js';
import Project from '../models/Project.js';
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
    return res.status(400).json({ success: false, message: 'Project ID is required' });
  }

  await connectDB();

  // GET single project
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

  // PUT update project (admin protected)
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
      if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim());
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

  // DELETE project (admin protected)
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
