import express from 'express';
import { ObjectId } from 'mongodb';
import { getDatabase } from '../config/database';
import { auth } from '../middleware/auth';

const router = express.Router();

// Get all medicines (with filters)
router.get('/', async (req, res) => {
  try {
    const db = getDatabase();
    const { status, category, location, radius } = req.query;
    
    let filter: any = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (category) {
      filter.category = category;
    }
    
    // Location-based filtering (if coordinates provided)
    if (location && radius) {
      const [lng, lat] = (location as string).split(',').map(Number);
      filter.location = {
        $near: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: parseInt(radius as string) * 1000 // Convert km to meters
        }
      };
    }
    
    const medicines = await db.collection('medicines')
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(medicines);
  } catch (error) {
    console.error('Get medicines error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create medicine donation
router.post('/', auth, async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      quantity,
      expiryDate,
      images,
      location,
      pickupInstructions
    } = req.body;

    if (!name || !category || !quantity || !expiryDate || !location) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const db = getDatabase();
    
    const medicine = {
      name,
      category,
      description,
      quantity: parseInt(quantity),
      expiryDate: new Date(expiryDate),
      images: images || [],
      location: {
        type: 'Point',
        coordinates: [location.lng, location.lat]
      },
      address: location.address,
      pickupInstructions,
      donorId: req.user.userId,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('medicines').insertOne(medicine);
    
    res.status(201).json({
      ...medicine,
      _id: result.insertedId
    });
  } catch (error) {
    console.error('Create medicine error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get user's medicines
router.get('/my-donations', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    const medicines = await db.collection('medicines')
      .find({ donorId: req.user.userId })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(medicines);
  } catch (error) {
    console.error('Get user medicines error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Request medicine (for NGOs)
router.post('/request', auth, async (req, res) => {
  try {
    const { medicineId, message, urgency } = req.body;

    if (!medicineId) {
      return res.status(400).json({ message: 'Medicine ID is required' });
    }

    const db = getDatabase();
    
    // Check if medicine exists and is available
    const medicine = await db.collection('medicines').findOne({
      _id: new ObjectId(medicineId),
      status: 'available'
    });

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found or not available' });
    }

    // Create request
    const request = {
      medicineId: new ObjectId(medicineId),
      requesterId: req.user.userId,
      donorId: medicine.donorId,
      message: message || '',
      urgency: urgency || 'medium',
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('requests').insertOne(request);
    
    // Create notification for donor
    await db.collection('notifications').insertOne({
      userId: medicine.donorId,
      type: 'medicine_request',
      title: 'New Medicine Request',
      message: `Someone has requested your ${medicine.name}`,
      data: {
        requestId: result.insertedId,
        medicineId: medicineId
      },
      read: false,
      createdAt: new Date()
    });

    res.status(201).json({
      ...request,
      _id: result.insertedId
    });
  } catch (error) {
    console.error('Request medicine error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create general medicine request (for NGOs to request specific medicines)
router.post('/request-general', auth, async (req, res) => {
  try {
    const { 
      medicineName, 
      category, 
      quantity, 
      urgency, 
      description, 
      location, 
      contactInfo, 
      deadline 
    } = req.body;

    if (!medicineName || !category || !quantity || !description || !location || !contactInfo) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const db = getDatabase();
    
    // Create general request
    const request = {
      type: 'general',
      medicineName,
      category,
      quantity,
      urgency: urgency || 'medium',
      description,
      location: {
        address: location.address,
        radius: parseInt(location.radius) || 10
      },
      contactInfo,
      deadline: deadline ? new Date(deadline) : null,
      requesterId: req.user.userId,
      requesterName: req.user.name || 'Anonymous NGO',
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('requests').insertOne(request);
    
    // Find donors in the area and notify them
    const donors = await db.collection('users').find({ 
      role: 'donor',
      verified: true 
    }).toArray();

    // Create notifications for all donors
    const notifications = donors.map(donor => ({
      userId: donor._id,
      type: 'medicine_request_general',
      title: 'New Medicine Request in Your Area',
      message: `${request.requesterName} is looking for ${medicineName} - ${urgency} priority`,
      data: {
        requestId: result.insertedId,
        medicineName,
        category,
        urgency,
        location: location.address
      },
      read: false,
      createdAt: new Date()
    }));

    if (notifications.length > 0) {
      await db.collection('notifications').insertMany(notifications);
    }

    res.status(201).json({
      ...request,
      _id: result.insertedId,
      notifiedDonors: donors.length
    });
  } catch (error) {
    console.error('Create general request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update medicine status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['available', 'reserved', 'donated'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const db = getDatabase();
    
    const result = await db.collection('medicines').updateOne(
      { _id: new ObjectId(id), donorId: req.user.userId },
      { 
        $set: { 
          status,
          updatedAt: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Medicine not found or unauthorized' });
    }

    res.json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error('Update medicine status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get active medicine requests (for donors to see what's needed)
router.get('/requests', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    const requests = await db.collection('requests')
      .find({ 
        type: 'general',
        status: { $in: ['pending', 'active'] }
      })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(requests);
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get NGO's own requests
router.get('/my-requests', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    const requests = await db.collection('requests')
      .find({ requesterId: req.user.userId })
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(requests);
  } catch (error) {
    console.error('Get my requests error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;