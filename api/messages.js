import { connectDB } from '../server/lib/db.js';
import Message from '../server/models/Message.js';
import { authenticateAdmin } from '../server/lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query || {};

  if (id) {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    await connectDB();

    if (req.method === 'PATCH') {
      try {
        const { isRead } = req.body || {};
        const updated = await Message.findByIdAndUpdate(
          id,
          { isRead: isRead !== undefined ? isRead : true },
          { new: true }
        );
        if (!updated) {
          return res.status(404).json({ success: false, message: 'Message not found' });
        }
        return res.status(200).json({ success: true, message: 'Status updated', messageData: updated });
      } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
      }
    }

    if (req.method === 'DELETE') {
      try {
        const deleted = await Message.findByIdAndDelete(id);
        if (!deleted) {
          return res.status(404).json({ success: false, message: 'Message not found' });
        }
        return res.status(200).json({ success: true, message: 'Message deleted successfully' });
      } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
      }
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  await connectDB();

  if (req.method === 'GET') {
    const auth = authenticateAdmin(req);
    if (!auth.authenticated) {
      return res.status(401).json({ success: false, message: auth.error });
    }

    try {
      const messages = await Message.find().sort({ createdAt: -1 });
      const unreadCount = await Message.countDocuments({ isRead: false });
      return res.status(200).json({ success: true, count: messages.length, unreadCount, messages });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, email, subject, message } = req.body || {};

      if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Please provide name, email, and message' });
      }

      if (message.length > 3000) {
        return res.status(400).json({ success: false, message: 'Message is too long (max 3000 characters)' });
      }

      const newMessage = await Message.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject ? subject.trim() : 'Project Inquiry / Message from Portfolio',
        message: message.trim(),
      });

      return res.status(201).json({
        success: true,
        message: 'Your message has been received! Rehmat will get back to you shortly.',
        data: { id: newMessage._id, createdAt: newMessage.createdAt },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
