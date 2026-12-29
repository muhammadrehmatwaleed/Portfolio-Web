import { connectDB } from '../lib/db.js';
import Message from '../models/Message.js';
import { authenticateAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Message ID is required' });
  }

  const auth = authenticateAdmin(req);
  if (!auth.authenticated) {
    return res.status(401).json({ success: false, message: auth.error });
  }

  await connectDB();

  // PATCH toggle read/unread
  if (req.method === 'PATCH') {
    try {
      const { isRead } = req.body;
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

  // DELETE message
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
