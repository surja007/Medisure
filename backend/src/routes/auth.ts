import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../config/database';
import { auth } from '../middleware/auth';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Sign up
router.post('/signup', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['donor', 'ngo'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const db = getDatabase();
    
    // Check if user already exists
    const existingUser = await db.collection('users').findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = {
      email,
      password: hashedPassword,
      name,
      role,
      verified: role === 'donor', // Donors are auto-verified, NGOs need manual verification
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('users').insertOne(user);
    
    // Generate JWT
    const token = jwt.sign(
      { userId: result.insertedId, email, role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    
    res.status(201).json({
      user: { ...userWithoutPassword, _id: result.insertedId },
      token
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Sign in
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const db = getDatabase();
    
    // Find user
    const user = await db.collection('users').findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Signin error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get profile with stats
router.get('/profile', auth, async (req, res) => {
  try {
    const db = getDatabase();
    
    // Get user basic info
    const user = await db.collection('users').findOne(
      { _id: req.user.userId },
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
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update profile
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
      { _id: req.user.userId },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get updated user data
    const updatedUser = await db.collection('users').findOne(
      { _id: req.user.userId },
      { projection: { password: 0 } }
    );

    res.json(updatedUser);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Sign out (client-side token removal)
router.post('/signout', (req, res) => {
  res.json({ message: 'Signed out successfully' });
});

export default router;