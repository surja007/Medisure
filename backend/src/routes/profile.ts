import express from 'express';
import { getDatabase } from '../config/database';
import { auth } from '../middleware/auth';
import { ObjectId } from 'mongodb';

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    // Get user basic info
    const user = await db.collection('users').findOne(
      { _id: new ObjectId(req.user.userId) },
      { projection: { password: 0 } }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user statistics based on role
    let stats = {};
    
    if (user.role === 'donor') {
      // Get donor statistics
      const donations = await db.collection('medicines').find({ donorId: req.user.userId }).toArray();
      const totalDonations = donations.length;
      const completedDonations = donations.filter(d => d.status === 'completed').length;
      
      // Get total requests received
      const requests = await db.collection('requests').find({ donorId: req.user.userId }).toArray();
      const totalRequests = requests.length;
      
      // Calculate estimated value (simplified calculation)
      const totalValue = donations.reduce((sum, donation) => {
        // Rough estimate: ₹100 per medicine unit
        return sum + (parseInt(donation.quantity) || 1) * 100;
      }, 0);

      stats = {
        totalDonations,
        completedDonations,
        helpedPeople: completedDonations, // Simplified: 1 donation = 1 person helped
        totalValue: `₹${totalValue.toLocaleString()}`,
        totalRequests
      };
    } else if (user.role === 'ngo') {
      // Get NGO statistics
      const requests = await db.collection('requests').find({ requesterId: req.user.userId }).toArray();
      const totalRequests = requests.length;
      const completedRequests = requests.filter(r => r.status === 'fulfilled').length;
      
      // Get medicines received
      const receivedMedicines = await db.collection('medicines').find({ 
        status: 'completed',
        // This would need to be tracked better in a real system
      }).toArray();
      
      // Calculate estimated value received
      const totalValue = completedRequests * 500; // Rough estimate per request

      stats = {
        totalRequests,
        completedDonations: completedRequests,
        helpedPeople: completedRequests * 10, // Estimate: each request helps 10 people
        totalValue: `₹${totalValue.toLocaleString()}`
      };
    }

    res.json({
      ...user,
      stats
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update user profile
router.patch('/profile', auth, async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      city,
      state,
      pincode,
      organizationName,
      registrationNumber,
      description,
      website,
      contactPerson
    } = req.body;

    const db = getDatabase();
    
    // Prepare update data
    const updateData: any = {
      updatedAt: new Date()
    };

    // Add fields that are provided
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (address) updateData.address = address;
    if (city) updateData.city = city;
    if (state) updateData.state = state;
    if (pincode) updateData.pincode = pincode;
    if (description) updateData.description = description;

    // NGO-specific fields
    if (organizationName) updateData.organizationName = organizationName;
    if (registrationNumber) updateData.registrationNumber = registrationNumber;
    if (website) updateData.website = website;
    if (contactPerson) updateData.contactPerson = contactPerson;

    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(req.user.userId) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get updated user data
    const updatedUser = await db.collection('users').findOne(
      { _id: new ObjectId(req.user.userId) },
      { projection: { password: 0 } }
    );

    res.json(updatedUser);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Upload profile avatar
router.post('/profile/avatar', auth, async (req, res) => {
  try {
    const { avatar } = req.body;

    if (!avatar) {
      return res.status(400).json({ message: 'Avatar data is required' });
    }

    const db = getDatabase();
    
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(req.user.userId) },
      { 
        $set: { 
          avatar,
          updatedAt: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'Avatar updated successfully', avatar });
  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get public profile (for other users to view)
router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const db = getDatabase();
    
    const user = await db.collection('users').findOne(
      { _id: new ObjectId(userId) },
      { 
        projection: { 
          password: 0, 
          email: 0, 
          phone: 0,
          address: 0,
          pincode: 0
        } 
      }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get basic public stats
    let stats = {};
    
    if (user.role === 'donor') {
      const donations = await db.collection('medicines').find({ donorId: userId }).toArray();
      const completedDonations = donations.filter(d => d.status === 'completed').length;
      
      stats = {
        totalDonations: donations.length,
        completedDonations,
        helpedPeople: completedDonations
      };
    } else if (user.role === 'ngo') {
      const requests = await db.collection('requests').find({ requesterId: userId }).toArray();
      const completedRequests = requests.filter(r => r.status === 'fulfilled').length;
      
      stats = {
        totalRequests: requests.length,
        completedRequests,
        helpedPeople: completedRequests * 10
      };
    }

    res.json({
      ...user,
      stats
    });
  } catch (error) {
    console.error('Get public profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;