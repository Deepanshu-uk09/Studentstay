import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import db from './database.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
// CORS configuration - update with your frontend URL after deployment
const allowedOrigins = [
  'http://localhost:8080',
  'http://localhost:5173',
  process.env.FRONTEND_URL,
  // Add your deployed frontend URLs here
  // 'https://yourproject.vercel.app',
  // 'https://yourproject.netlify.app',
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());

// Simple token generation (in production, use JWT)
function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

// Simple password hashing (in production, use bcrypt)
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Register new user
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Check if user already exists
    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create new user
    const hashedPassword = hashPassword(password);
    const user = db.insertUser({
      name,
      email,
      phone,
      password: hashedPassword,
      role: 'user'
    });

    // Generate token
    const token = generateToken();

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        token,
        user: userWithoutPassword
      }
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register user',
      error: error.message
    });
  }
});

// Login user
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
    }

    // Find user
    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const hashedPassword = hashPassword(password);
    if (user.password !== hashedPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken();

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: userWithoutPassword
      }
    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to login',
      error: error.message
    });
  }
});

// Register a new PG
app.post('/api/pg/register', (req, res) => {
  try {
    const {
      pgName,
      ownerName,
      email,
      phone,
      city,
      locality,
      address,
      pgType,
      price,
      capacity,
      availableRooms,
      amenities,
      description,
      rules,
    } = req.body;

    // Validate required fields
    if (!pgName || !ownerName || !email || !phone || !city || !locality || !address || !pgType || !price || !capacity || !availableRooms || !amenities || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'All required fields must be provided' 
      });
    }

    // Insert into database
    const registration = db.insertRegistration({
      pg_name: pgName,
      owner_name: ownerName,
      email,
      phone,
      city,
      locality,
      address,
      pg_type: pgType,
      price: parseInt(price),
      capacity: parseInt(capacity),
      available_rooms: parseInt(availableRooms),
      amenities: JSON.stringify(amenities),
      description,
      rules: rules || null
    });

    res.status(201).json({
      success: true,
      message: 'PG registered successfully',
      data: {
        id: registration.id,
        pgName,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error('Error registering PG:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register PG',
      error: error.message
    });
  }
});

// Get all PG registrations (for admin)
app.get('/api/pg/registrations', (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const registrations = db.getRegistrations(filter);

    // Parse amenities JSON
    const formatted = registrations.map(reg => ({
      ...reg,
      amenities: JSON.parse(reg.amenities || '[]')
    }));

    res.json({
      success: true,
      data: formatted
    });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registrations',
      error: error.message
    });
  }
});

// Get approved PG listings (for public display)
app.get('/api/pg/listings', (req, res) => {
  try {
    const { city, type, search } = req.query;
    const filter = {};
    if (city) filter.city = city;
    if (type) filter.type = type;
    if (search) filter.search = search;

    const listings = db.getListings(filter);

    // Parse amenities JSON
    const formatted = listings.map(listing => ({
      ...listing,
      amenities: JSON.parse(listing.amenities || '[]')
    }));

    res.json({
      success: true,
      data: formatted
    });
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listings',
      error: error.message
    });
  }
});

// Get a single PG listing by ID
app.get('/api/pg/listings/:id', (req, res) => {
  try {
    const { id } = req.params;
    const listing = db.getListingById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'PG listing not found'
      });
    }

    listing.amenities = JSON.parse(listing.amenities || '[]');

    res.json({
      success: true,
      data: listing
    });
  } catch (error) {
    console.error('Error fetching listing:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listing',
      error: error.message
    });
  }
});

// Approve a PG registration (admin function)
app.patch('/api/pg/registrations/:id/approve', (req, res) => {
  try {
    const { id } = req.params;
    
    // Get the registration
    const registration = db.getRegistrationById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Update registration status
    db.updateRegistrationStatus(id, 'approved');

    // Create listing from registration
    const location = `${registration.locality}, ${registration.city}`;
    const priceText = `₹${registration.price.toLocaleString('en-IN')}`;
    
    db.insertListing({
      registration_id: parseInt(id),
      pg_name: registration.pg_name,
      location,
      city: registration.city,
      locality: registration.locality,
      price: priceText,
      type: registration.pg_type,
      amenities: registration.amenities,
      description: registration.description,
      image_url: null // image_url can be added later
    });

    res.json({
      success: true,
      message: 'PG approved and listed successfully'
    });
  } catch (error) {
    console.error('Error approving registration:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to approve registration',
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});

