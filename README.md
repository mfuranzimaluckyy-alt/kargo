# Shipment Backend API

A comprehensive backend API for a shipment tracking system built with Node.js, Express, MongoDB, and Socket.io.

## Features

- **User Management**: Role-based authentication (Manager, Driver, Customer)
- **Shipment Tracking**: Full lifecycle management from creation to delivery
- **Real-Time Updates**: Socket.io integration for live location tracking
- **File Uploads**: Cloudinary integration for proof of delivery photos
- **Validation**: Joi schemas for request validation
- **Security**: JWT authentication and role-based access control

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Real-Time**: Socket.io
- **Authentication**: JWT
- **File Storage**: Cloudinary
- **Validation**: Joi

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user

### Admin Operations (`/api/admin`)
- `POST /shipments` - Create a new shipment
- `PATCH /assign/:shipmentId` - Assign driver to shipment
- `GET /inventory` - Get all shipments in stock

### Driver Operations (`/api/driver`)
- `GET /my-tasks` - Get assigned shipments
- `PATCH /update-status/:id` - Update shipment status (with optional photo upload)

### Public Tracking (`/api/track`)
- `GET /:trackingNumber` - Track shipment by tracking number

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Start the server: `npm start`

## Usage

### Register a Manager
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Manager","email":"manager@example.com","password":"password","role":"manager"}'
```

### Create a Shipment
```bash
curl -X POST http://localhost:5000/api/admin/shipments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"currentLocation":{"lat":40.7128,"lng":-74.0060,"address":"New York"}}'
```

### Track a Shipment
```bash
curl http://localhost:5000/api/track/TRK-123456
```

## Real-Time Features

- Drivers can emit `locationUpdate` events via Socket.io
- Customers join tracking rooms to receive live updates
- Location data is saved to MongoDB and broadcasted to subscribers

## Database Schema

### User
- name, email, password (hashed), role, phoneNumber

### Shipment
- trackingNumber, status, currentLocation, history, assignedDriver, customer, startTime, endTime, proofOfDelivery

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request