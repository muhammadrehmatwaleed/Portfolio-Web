import { connectDB } from '../lib/db.js';
import Message from '../models/Message.js';
import { authenticateAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  await connectDB();

  // GET messages (admin only)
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

  // POST new message (public contact form)
  if (req.method === 'POST') {
    try {
      const { name, email, subject, message } = req.body || {};

      if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Please provide name, email, and message' });
      }

      // Basic anti-spam validation (length cap)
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
