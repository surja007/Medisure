import express from 'express';
import { ObjectId } from 'mongodb';
import { getDatabase } from '../config/database';
import { auth } from '../middleware/auth';

const router = express.Router();

// Get user notifications
router.get('/', auth, async (req, res) => {
  try {
    const db = getDatabase();
    const { limit = 20, skip = 0 } = req.query;
    
    const notifications = await db.collection('notifications')
      .find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit as string))
      .skip(parseInt(skip as string))
      .toArray();
    
    res.json(notifications);
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get unread notification count
router.get('/unread-count', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    const count = await db.collection('notifications').countDocuments({
      userId: req.user.userId,
      read: false
    });
    
    res.json({ count });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Mark notification as read
router.patch('/:id/read', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDatabase();
    
    const result = await db.collection('notifications').updateOne(
      { 
        _id: new ObjectId(id), 
        userId: req.user.userId 
      },
      { 
        $set: { 
          read: true,
          readAt: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Mark notification read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Mark all notifications as read
router.patch('/mark-all-read', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    await db.collection('notifications').updateMany(
      { 
        userId: req.user.userId,
        read: false
      },
      { 
        $set: { 
          read: true,
          readAt: new Date()
        }
      }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Mark all notifications read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete notification
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDatabase();
    
    const result = await db.collection('notifications').deleteOne({
      _id: new ObjectId(id),
      userId: req.user.userId
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    res.json({ message: 'Notification deleted' });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;