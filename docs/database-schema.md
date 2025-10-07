# Database Schema

## Collections

### users
```javascript
{
  _id: ObjectId,
  email: String (unique, validated),
  password: String (hashed, min 6 chars),
  name: String (min 2 chars),
  role: String, // 'donor' | 'ngo' | 'admin'
  verified: Boolean, // Auto-true for donors, manual for NGOs
  phone: String (optional),
  address: { // Optional address object
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### medicines
```javascript
{
  _id: ObjectId,
  name: String (min 2 chars),
  category: String, // Enum: Pain Relief, Antibiotics, Vitamins, etc.
  description: String (optional),
  quantity: Number (min 1),
  expiryDate: Date,
  images: [String], // Array of image URLs
  location: {
    type: 'Point', // GeoJSON Point
    coordinates: [Number, Number] // [longitude, latitude]
  },
  address: String, // Human readable address
  pickupInstructions: String (optional),
  donorId: ObjectId, // Reference to users collection
  status: String, // 'available' | 'reserved' | 'donated' | 'expired'
  reservedBy: ObjectId (optional), // Reference to users collection
  reservedAt: Date (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### requests
```javascript
{
  _id: ObjectId,
  medicineId: ObjectId, // Reference to medicines collection
  requesterId: ObjectId, // Reference to users collection
  message: String (optional),
  urgency: String, // 'low' | 'medium' | 'high' | 'critical'
  status: String, // 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled'
  responseMessage: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### notifications
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // Reference to users collection
  type: String, // 'request' | 'approval' | 'rejection' | 'donation' | 'expiry' | 'system'
  title: String,
  message: String,
  read: Boolean,
  relatedId: ObjectId (optional), // Reference to related document
  createdAt: Date
}
```

## Indexes

### users
- `email` (unique)
- `role`
- `verified`
- `createdAt` (descending)

### medicines
- `donorId`
- `status`
- `category`
- `expiryDate`
- `location` (2dsphere for geospatial queries)
- `createdAt` (descending)
- `reservedBy`
- `status + expiryDate` (compound index)

### requests
- `medicineId`
- `requesterId`
- `status`
- `urgency`
- `createdAt` (descending)
- `medicineId + status` (compound index)

### notifications
- `userId`
- `read`
- `type`
- `createdAt` (descending)
- `userId + read` (compound index)

## Sample Data

### Sample User (Donor)
```javascript
{
  email: "john@example.com",
  name: "John Doe",
  role: "donor",
  verified: true
}
```

### Sample User (NGO)
```javascript
{
  email: "help@ngo.org",
  name: "Helping Hands NGO",
  role: "ngo",
  verified: false // Requires manual verification
}
```

### Sample Medicine
```javascript
{
  name: "Paracetamol 500mg",
  category: "Pain Relief",
  description: "Unopened box of 20 tablets",
  quantity: 1,
  expiryDate: "2025-12-31",
  location: {
    type: "Point",
    coordinates: [-74.006, 40.7128] // NYC coordinates
  },
  address: "123 Main St, New York, NY",
  status: "available"
}
```