import express from 'express';
import { getDatabase } from '../config/database';
import { auth } from '../middleware/auth';

const router = express.Router();

// Get user stats
router.get('/stats', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    if (req.user.role === 'donor') {
      const totalDonations = await db.collection('medicines').countDocuments({
        donorId: req.user.userId
      });
      
      const activeDonations = await db.collection('medicines').countDocuments({
        donorId: req.user.userId,
        status: 'available'
      });
      
      const completedDonations = await db.collection('medicines').countDocuments({
        donorId: req.user.userId,
        status: 'donated'
      });
      
      res.json({
        totalDonations,
        activeDonations,
        completedDonations
      });
    } else if (req.user.role === 'ngo') {
      const totalRequests = await db.collection('requests').countDocuments({
        requesterId: req.user.userId
      });
      
      const pendingRequests = await db.collection('requests').countDocuments({
        requesterId: req.user.userId,
        status: 'pending'
      });
      
      const approvedRequests = await db.collection('requests').countDocuments({
        requesterId: req.user.userId,
        status: 'approved'
      });
      
      res.json({
        totalRequests,
        pendingRequests,
        approvedRequests
      });
    }
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;