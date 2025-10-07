// MongoDB Database Setup Script for MediShare
// Run with: mongosh medishare scripts/setup-database.js

print("🚀 Setting up MediShare database...");

// Switch to medishare database
use('medishare');

// Drop existing collections if they exist (for clean setup)
print("🗑️ Cleaning existing collections...");
db.users.drop();
db.medicines.drop();
db.requests.drop();
db.notifications.drop();

print("📋 Creating collections...");

// Create users collection with validation
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "password", "name", "role", "verified", "createdAt"],
      properties: {
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
          description: "must be a valid email address"
        },
        password: {
          bsonType: "string",
          minLength: 6,
          description: "must be a string with at least 6 characters"
        },
        name: {
          bsonType: "string",
          minLength: 2,
          description: "must be a string with at least 2 characters"
        },
        role: {
          bsonType: "string",
          enum: ["donor", "ngo", "admin"],
          description: "must be one of: donor, ngo, admin"
        },
        verified: {
          bsonType: "bool",
          description: "must be a boolean"
        },
        phone: {
          bsonType: ["string", "null"],
          description: "optional phone number"
        },
        address: {
          bsonType: ["object", "null"],
          description: "optional address object"
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date"
        },
        updatedAt: {
          bsonType: "date",
          description: "must be a date"
        }
      }
    }
  }
});

// Create medicines collection with validation
db.createCollection("medicines", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "category", "quantity", "expiryDate", "location", "donorId", "status", "createdAt"],
      properties: {
        name: {
          bsonType: "string",
          minLength: 2,
          description: "must be a string with at least 2 characters"
        },
        category: {
          bsonType: "string",
          enum: ["Pain Relief", "Antibiotics", "Vitamins", "Heart Medicine", "Diabetes", "Blood Pressure", "Respiratory", "Digestive", "Skin Care", "Eye Care", "Other"],
          description: "must be a valid medicine category"
        },
        description: {
          bsonType: ["string", "null"],
          description: "optional description"
        },
        quantity: {
          bsonType: "int",
          minimum: 1,
          description: "must be a positive integer"
        },
        expiryDate: {
          bsonType: "date",
          description: "must be a date"
        },
        images: {
          bsonType: "array",
          items: {
            bsonType: "string"
          },
          description: "array of image URLs"
        },
        location: {
          bsonType: "object",
          required: ["type", "coordinates"],
          properties: {
            type: {
              bsonType: "string",
              enum: ["Point"],
              description: "must be 'Point'"
            },
            coordinates: {
              bsonType: "array",
              minItems: 2,
              maxItems: 2,
              items: {
                bsonType: "double"
              },
              description: "must be [longitude, latitude]"
            }
          }
        },
        address: {
          bsonType: "string",
          description: "human readable address"
        },
        pickupInstructions: {
          bsonType: ["string", "null"],
          description: "optional pickup instructions"
        },
        donorId: {
          bsonType: "objectId",
          description: "reference to users collection"
        },
        status: {
          bsonType: "string",
          enum: ["available", "reserved", "donated", "expired"],
          description: "must be one of: available, reserved, donated, expired"
        },
        reservedBy: {
          bsonType: ["objectId", "null"],
          description: "optional reference to users collection"
        },
        reservedAt: {
          bsonType: ["date", "null"],
          description: "optional reservation date"
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date"
        },
        updatedAt: {
          bsonType: "date",
          description: "must be a date"
        }
      }
    }
  }
});

// Create requests collection with validation
db.createCollection("requests", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["medicineId", "requesterId", "status", "createdAt"],
      properties: {
        medicineId: {
          bsonType: "objectId",
          description: "reference to medicines collection"
        },
        requesterId: {
          bsonType: "objectId",
          description: "reference to users collection"
        },
        message: {
          bsonType: ["string", "null"],
          description: "optional request message"
        },
        urgency: {
          bsonType: "string",
          enum: ["low", "medium", "high", "critical"],
          description: "request urgency level"
        },
        status: {
          bsonType: "string",
          enum: ["pending", "approved", "rejected", "completed", "cancelled"],
          description: "must be one of: pending, approved, rejected, completed, cancelled"
        },
        responseMessage: {
          bsonType: ["string", "null"],
          description: "optional response from donor"
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date"
        },
        updatedAt: {
          bsonType: "date",
          description: "must be a date"
        }
      }
    }
  }
});

// Create notifications collection
db.createCollection("notifications", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "type", "title", "message", "read", "createdAt"],
      properties: {
        userId: {
          bsonType: "objectId",
          description: "reference to users collection"
        },
        type: {
          bsonType: "string",
          enum: ["request", "approval", "rejection", "donation", "expiry", "system"],
          description: "notification type"
        },
        title: {
          bsonType: "string",
          description: "notification title"
        },
        message: {
          bsonType: "string",
          description: "notification message"
        },
        read: {
          bsonType: "bool",
          description: "read status"
        },
        relatedId: {
          bsonType: ["objectId", "null"],
          description: "optional reference to related document"
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date"
        }
      }
    }
  }
});

print("📊 Creating indexes...");

// Users collection indexes
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "role": 1 });
db.users.createIndex({ "verified": 1 });
db.users.createIndex({ "createdAt": -1 });

// Medicines collection indexes
db.medicines.createIndex({ "donorId": 1 });
db.medicines.createIndex({ "status": 1 });
db.medicines.createIndex({ "category": 1 });
db.medicines.createIndex({ "expiryDate": 1 });
db.medicines.createIndex({ "location": "2dsphere" }); // Geospatial index
db.medicines.createIndex({ "createdAt": -1 });
db.medicines.createIndex({ "reservedBy": 1 });
db.medicines.createIndex({ "status": 1, "expiryDate": 1 }); // Compound index

// Requests collection indexes
db.requests.createIndex({ "medicineId": 1 });
db.requests.createIndex({ "requesterId": 1 });
db.requests.createIndex({ "status": 1 });
db.requests.createIndex({ "urgency": 1 });
db.requests.createIndex({ "createdAt": -1 });
db.requests.createIndex({ "medicineId": 1, "status": 1 }); // Compound index

// Notifications collection indexes
db.notifications.createIndex({ "userId": 1 });
db.notifications.createIndex({ "read": 1 });
db.notifications.createIndex({ "type": 1 });
db.notifications.createIndex({ "createdAt": -1 });
db.notifications.createIndex({ "userId": 1, "read": 1 }); // Compound index

print("🌱 Inserting sample data...");

// Insert sample admin user
const adminUser = {
  email: "admin@medishare.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm", // password: admin123
  name: "System Administrator",
  role: "admin",
  verified: true,
  createdAt: new Date(),
  updatedAt: new Date()
};

const adminResult = db.users.insertOne(adminUser);
print(`✅ Created admin user with ID: ${adminResult.insertedId}`);

// Insert sample donor user
const donorUser = {
  email: "donor@example.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm", // password: admin123
  name: "John Donor",
  role: "donor",
  verified: true,
  phone: "+1234567890",
  address: {
    street: "123 Main St",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "USA"
  },
  createdAt: new Date(),
  updatedAt: new Date()
};

const donorResult = db.users.insertOne(donorUser);
print(`✅ Created donor user with ID: ${donorResult.insertedId}`);

// Insert sample NGO user
const ngoUser = {
  email: "ngo@helpinghands.org",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm", // password: admin123
  name: "Helping Hands NGO",
  role: "ngo",
  verified: true,
  phone: "+1987654321",
  address: {
    street: "456 Care Ave",
    city: "New York",
    state: "NY",
    zipCode: "10002",
    country: "USA"
  },
  createdAt: new Date(),
  updatedAt: new Date()
};

const ngoResult = db.users.insertOne(ngoUser);
print(`✅ Created NGO user with ID: ${ngoResult.insertedId}`);

// Insert sample medicines
const sampleMedicines = [
  {
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    description: "Unopened box of 20 tablets for fever and pain relief",
    quantity: 2,
    expiryDate: new Date("2025-12-31"),
    images: [],
    location: {
      type: "Point",
      coordinates: [-74.006, 40.7128] // NYC coordinates
    },
    address: "123 Main St, New York, NY 10001",
    pickupInstructions: "Available weekdays 9-5 PM. Ring doorbell.",
    donorId: donorResult.insertedId,
    status: "available",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Amoxicillin 250mg",
    category: "Antibiotics",
    description: "Sealed bottle of antibiotic capsules",
    quantity: 1,
    expiryDate: new Date("2025-08-15"),
    images: [],
    location: {
      type: "Point",
      coordinates: [-74.010, 40.7150]
    },
    address: "789 Health St, New York, NY 10001",
    pickupInstructions: "Contact before pickup. Available evenings.",
    donorId: donorResult.insertedId,
    status: "available",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Vitamin D3 1000 IU",
    category: "Vitamins",
    description: "Bottle of 60 vitamin D3 softgels",
    quantity: 1,
    expiryDate: new Date("2026-03-20"),
    images: [],
    location: {
      type: "Point",
      coordinates: [-74.015, 40.7200]
    },
    address: "321 Wellness Blvd, New York, NY 10003",
    pickupInstructions: "Leave at front desk with doorman.",
    donorId: donorResult.insertedId,
    status: "available",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const medicineResults = db.medicines.insertMany(sampleMedicines);
print(`✅ Created ${medicineResults.insertedIds.length} sample medicines`);

// Insert sample request
const sampleRequest = {
  medicineId: medicineResults.insertedIds[0],
  requesterId: ngoResult.insertedId,
  message: "We urgently need pain relief medication for our patients. Can arrange pickup today.",
  urgency: "high",
  status: "pending",
  createdAt: new Date(),
  updatedAt: new Date()
};

const requestResult = db.requests.insertOne(sampleRequest);
print(`✅ Created sample request with ID: ${requestResult.insertedId}`);

// Insert sample notifications
const sampleNotifications = [
  {
    userId: donorResult.insertedId,
    type: "request",
    title: "New Medicine Request",
    message: "Helping Hands NGO has requested your Paracetamol donation",
    read: false,
    relatedId: requestResult.insertedId,
    createdAt: new Date()
  },
  {
    userId: ngoResult.insertedId,
    type: "system",
    title: "Welcome to MediShare",
    message: "Your NGO account has been verified. You can now request medicines.",
    read: false,
    relatedId: null,
    createdAt: new Date()
  }
];

const notificationResults = db.notifications.insertMany(sampleNotifications);
print(`✅ Created ${notificationResults.insertedIds.length} sample notifications`);

print("📈 Database statistics:");
print(`Users: ${db.users.countDocuments()}`);
print(`Medicines: ${db.medicines.countDocuments()}`);
print(`Requests: ${db.requests.countDocuments()}`);
print(`Notifications: ${db.notifications.countDocuments()}`);

print("🎉 Database setup completed successfully!");
print("");
print("Sample login credentials:");
print("Admin: admin@medishare.com / admin123");
print("Donor: donor@example.com / admin123");
print("NGO: ngo@helpinghands.org / admin123");
print("");
print("Next steps:");
print("1. Update backend/.env with your MongoDB URI");
print("2. Start the backend server: npm run backend:dev");
print("3. Start the frontend: npm run frontend:dev");