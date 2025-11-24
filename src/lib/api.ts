const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export interface PGRegistrationData {
  pgName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  locality: string;
  address: string;
  pgType: 'Boys' | 'Girls' | 'Co-living';
  price: string;
  capacity: string;
  availableRooms: string;
  amenities: string[];
  description: string;
  rules?: string;
}

export interface PGListing {
  id: number;
  pg_name: string;
  location: string;
  city: string;
  locality: string;
  price: string;
  rating: number;
  reviews: number;
  type: string;
  amenities: string[];
  description: string;
  image_url?: string;
}

// Register a new PG
export async function registerPG(data: PGRegistrationData) {
  const response = await fetch(`${API_BASE_URL}/pg/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to register PG');
  }

  return response.json();
}

// Get all PG listings
export async function getPGListings(params?: {
  city?: string;
  type?: string;
  search?: string;
}): Promise<PGListing[]> {
  const queryParams = new URLSearchParams();
  if (params?.city) queryParams.append('city', params.city);
  if (params?.type) queryParams.append('type', params.type);
  if (params?.search) queryParams.append('search', params.search);

  const url = `${API_BASE_URL}/pg/listings${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch PG listings');
  }

  const result = await response.json();
  return result.data || [];
}

// Get a single PG listing by ID
export async function getPGListing(id: number): Promise<PGListing> {
  const response = await fetch(`${API_BASE_URL}/pg/listings/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch PG listing');
  }

  const result = await response.json();
  return result.data;
}

// Authentication APIs
export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    phone: string;
    role?: string;
  };
}

// Register a new user
export async function registerUser(data: RegisterData): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Registration failed');
  }

  const result = await response.json();
  return result.data;
}

// Login user
export async function loginUser(data: LoginData): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Login failed');
  }

  const result = await response.json();
  return result.data;
}

