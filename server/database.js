import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DB_FILE = join(__dirname, 'database.json');

// Initialize database structure
const defaultData = {
  users: [],
  pg_registrations: [],
  pg_listings: []
};

// Load database from file
function loadDatabase() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf8');
    return defaultData;
  }
  
  try {
    const data = readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(data);
    
    // Ensure all required arrays exist (for backward compatibility)
    if (!parsed.users) {
      parsed.users = [];
    }
    if (!parsed.pg_registrations) {
      parsed.pg_registrations = [];
    }
    if (!parsed.pg_listings) {
      parsed.pg_listings = [];
    }
    
    // Save updated structure if it was missing arrays
    if (!parsed.users || !parsed.pg_registrations || !parsed.pg_listings) {
      saveDatabase(parsed);
    }
    
    return parsed;
  } catch (error) {
    console.error('Error reading database:', error);
    return defaultData;
  }
}

// Save database to file
function saveDatabase(data) {
  try {
    writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving database:', error);
    throw error;
  }
}

// Database operations
class Database {
  constructor() {
    this.data = loadDatabase();
  }

  // Users
  insertUser(user) {
    const id = this.data.users.length > 0 
      ? Math.max(...this.data.users.map(u => u.id)) + 1 
      : 1;
    
    const newUser = {
      id,
      ...user,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    this.data.users.push(newUser);
    saveDatabase(this.data);
    return newUser;
  }

  getUserByEmail(email) {
    return this.data.users.find(u => u.email === email);
  }

  getUserById(id) {
    return this.data.users.find(u => u.id === parseInt(id));
  }

  // PG Registrations
  insertRegistration(registration) {
    const id = this.data.pg_registrations.length > 0 
      ? Math.max(...this.data.pg_registrations.map(r => r.id)) + 1 
      : 1;
    
    const newRegistration = {
      id,
      ...registration,
      status: registration.status || 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    this.data.pg_registrations.push(newRegistration);
    saveDatabase(this.data);
    return newRegistration;
  }

  getRegistrations(filter = {}) {
    let registrations = [...this.data.pg_registrations];
    
    if (filter.status) {
      registrations = registrations.filter(r => r.status === filter.status);
    }
    
    return registrations.sort((a, b) => 
      new Date(b.created_at) - new Date(a.created_at)
    );
  }

  getRegistrationById(id) {
    return this.data.pg_registrations.find(r => r.id === parseInt(id));
  }

  updateRegistrationStatus(id, status) {
    const registration = this.data.pg_registrations.find(r => r.id === parseInt(id));
    if (!registration) {
      return null;
    }
    
    registration.status = status;
    registration.updated_at = new Date().toISOString();
    saveDatabase(this.data);
    return registration;
  }

  // PG Listings
  insertListing(listing) {
    const id = this.data.pg_listings.length > 0 
      ? Math.max(...this.data.pg_listings.map(l => l.id)) + 1 
      : 1;
    
    const newListing = {
      id,
      ...listing,
      rating: listing.rating || 0,
      reviews: listing.reviews || 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    this.data.pg_listings.push(newListing);
    saveDatabase(this.data);
    return newListing;
  }

  getListings(filter = {}) {
    let listings = [...this.data.pg_listings];
    
    if (filter.city) {
      listings = listings.filter(l => l.city === filter.city);
    }
    
    if (filter.type) {
      listings = listings.filter(l => l.type === filter.type);
    }
    
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      listings = listings.filter(l => 
        l.pg_name.toLowerCase().includes(searchLower) ||
        l.locality.toLowerCase().includes(searchLower) ||
        l.city.toLowerCase().includes(searchLower)
      );
    }
    
    return listings.sort((a, b) => 
      new Date(b.created_at) - new Date(a.created_at)
    );
  }

  getListingById(id) {
    return this.data.pg_listings.find(l => l.id === parseInt(id));
  }
}

// Create singleton instance
const db = new Database();

// Initialize database on import
console.log('Database initialized successfully');

export default db;
