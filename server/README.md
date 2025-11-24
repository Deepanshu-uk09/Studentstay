# Stay Path Finder - Backend Server

This is the backend server for the Stay Path Finder application, handling PG registration and listing data.

## Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Or for production:
```bash
npm start
```

The server will run on `http://localhost:3001` by default.

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### PG Registration
- `POST /api/pg/register` - Register a new PG
  - Body: PG registration data (see frontend form)
  - Returns: Registration ID and status

### PG Listings
- `GET /api/pg/listings` - Get all approved PG listings
  - Query params: `city`, `type`, `search`
  - Returns: Array of PG listings

- `GET /api/pg/listings/:id` - Get a single PG listing by ID
  - Returns: Single PG listing object

### Admin Endpoints
- `GET /api/pg/registrations` - Get all PG registrations (for admin review)
  - Query params: `status` (pending, approved, rejected)
  - Returns: Array of registrations

- `PATCH /api/pg/registrations/:id/approve` - Approve a PG registration
  - Creates a listing from the approved registration

## Database

The server uses SQLite database (`pg_database.db`) which is automatically created in the server directory.

### Tables

1. **pg_registrations** - Stores all PG registration submissions
   - Status: pending, approved, rejected

2. **pg_listings** - Stores approved and published PG listings
   - Created when a registration is approved

## Environment Variables

- `PORT` - Server port (default: 3001)

## Frontend Configuration

Make sure to set the API URL in your frontend `.env` file:

```
VITE_API_URL=http://localhost:3001/api
```

