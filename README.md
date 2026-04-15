# Order Management System

A simple, clean Express.js-based order management API with in-memory storage.

## Features

- ✅ Create orders with multiple items
- ✅ Update order status (RECEIVED → PROCESSING → READY → DELIVERED)
- ✅ Filter orders by status, phone, or customer name
- ✅ Dashboard with statistics (total orders, revenue, status counts)
- ✅ Automatic estimated delivery date (2 days from creation)
- ✅ UUID-based order IDs
- ✅ Comprehensive validation and error handling

## Project Structure

```
├── index.js                     # Main server file
├── package.json                 # Project dependencies
├── routes/
│   └── orders.js               # API route definitions
├── controllers/
│   └── orderController.js       # Business logic
├── utils/
│   └── pricing.js              # Pricing calculations
└── data/
    └── store.js                # In-memory data storage
```

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **UUID Generation**: uuid v4
- **Storage**: In-memory (JavaScript arrays)

## Installation

1. Download/extract the project folder
2. Navigate to project directory:
   ```bash
   cd Assignment
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Standard mode:
```bash
npm start
```

### Development mode (with auto-reload):
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### 1. Create Order
**POST** `/orders`

**Request Body:**
```json
{
  "customerName": "John Doe",
  "phone": "9876543210",
  "items": [
    { "type": "Shirt", "quantity": 2 },
    { "type": "Pants", "quantity": 1 },
    { "type": "Saree", "quantity": 1 }
  ]
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "customerName": "John Doe",
    "phone": "9876543210",
    "items": [...],
    "totalPrice": 75,
    "status": "RECEIVED",
    "createdAt": "2026-04-15T10:30:00.000Z",
    "estimatedDeliveryDate": "2026-04-17"
  }
}
```

**Valid Item Types:**
- Shirt: $10
- Pants: $15
- Saree: $20

### 2. Get Orders
**GET** `/orders`

**Query Parameters (all optional):**
- `status` - Filter by status (RECEIVED, PROCESSING, READY, DELIVERED)
- `phone` - Filter by phone number
- `customerName` - Filter by customer name (partial match)

**Examples:**
```
GET /orders
GET /orders?status=RECEIVED
GET /orders?phone=9876543210
GET /orders?customerName=John
GET /orders?status=PROCESSING&phone=9876543210
```

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "count": 5
}
```

### 3. Update Order Status
**PUT** `/orders/:id/status`

**Request Body:**
```json
{
  "status": "PROCESSING"
}
```

**Valid Statuses:**
- RECEIVED (initial)
- PROCESSING
- READY
- DELIVERED

**Response (200):**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {...}
}
```

### 4. Dashboard Statistics
**GET** `/orders/dashboard`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalOrders": 5,
    "totalRevenue": 450,
    "statusCounts": {
      "RECEIVED": 2,
      "PROCESSING": 1,
      "READY": 1,
      "DELIVERED": 1
    }
  }
}
```

### 5. Health Check
**GET** `/health`

**Response (200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Validation & Error Handling

The API validates all inputs and returns appropriate HTTP status codes:

- `400 Bad Request` - Invalid input (missing fields, invalid types, etc.)
- `404 Not Found` - Order ID doesn't exist
- `500 Internal Server Error` - Server error
- `201 Created` - Order created successfully
- `200 OK` - Request successful

**Example Error Response:**
```json
{
  "success": false,
  "message": "Error: Invalid item type \"Shoes\". Valid types are: Shirt, Pants, Saree"
}
```

## Testing with Postman

A Postman collection file is included: `postman_collection.json`

1. Open Postman
2. Click "Import"
3. Select `postman_collection.json`
4. All endpoints will be pre-configured and ready to test

## Code Quality

- ✅ Clean separation of concerns (routes, controllers, utils)
- ✅ Comprehensive comments
- ✅ Consistent error handling
- ✅ Input validation at controller level
- ✅ Reusable utility functions
- ✅ Simple, readable code (no over-engineering)

## Notes

- All data is stored in-memory and will be lost when the server restarts
- No authentication/authorization required
- No database - uses JavaScript arrays for storage
- UUIDs are generated automatically for each order
- Estimated delivery date is calculated as order creation date + 2 days

## Future Enhancements

- Add persistent database (MongoDB, PostgreSQL)
- Add authentication/authorization
- Add order history and audit logging
- Add email notifications
- Add payment processing
- Deploy to cloud (AWS, Heroku, etc.)
