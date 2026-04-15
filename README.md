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

## Interactive Web Dashboard

A beautiful, modern web dashboard is included! Simply open `http://localhost:3000` in your browser after starting the server.

### Dashboard Features:
- 📊 **Real-time Statistics** - Total orders, revenue, and status breakdown
- ➕ **Create Orders** - Form to add new orders with multiple items
- 📋 **View All Orders** - List all orders with details
- 🔍 **Filter Orders** - Filter by status, phone, or customer name
- 🔄 **Update Status** - Change order status with dropdown
- 💾 **Auto-refresh** - Dashboard updates every 5 seconds

### Screenshot:
The dashboard provides an intuitive interface with:
- Stat cards showing KPIs
- Order creation form with item management
- Orders list with detail view
- Status update functionality

## Testing with Postman

A Postman collection file is included: `postman_collection.json`

1. Open Postman
2. Click "Import"
3. Select `postman_collection.json`
4. All endpoints will be pre-configured and ready to test

### Alternative: Using Browser Dashboard
1. Start the server: `npm start`
2. Open `http://localhost:3000` in your browser
3. Use the GUI to test all functionality

## Code Quality

- ✅ Clean separation of concerns (routes, controllers, utils)
- ✅ Comprehensive comments
- ✅ Consistent error handling
- ✅ Input validation at controller level
- ✅ Reusable utility functions
- ✅ Simple, readable code (no over-engineering)

## Features Implemented

### Core Features (100% Complete)
- ✅ **Create Orders** - Accept customer name, phone, and items
- ✅ **Order Status Management** - RECEIVED → PROCESSING → READY → DELIVERED
- ✅ **Query Filtering** - Filter by status, phone, or customer name
- ✅ **Pricing System** - Hardcoded prices for Shirt ($10), Pants ($15), Saree ($20)
- ✅ **UUID Generation** - Unique order IDs using uuid v4
- ✅ **Automatic Delivery Date** - Set to 2 days from order creation
- ✅ **Dashboard Statistics** - Total orders, revenue, status counts

### Bonus Features (Implemented)
- ✅ **Web Dashboard** - Interactive GUI for order management
- ✅ **Error Handling Middleware** - Comprehensive validation and error responses
- ✅ **In-Memory Storage** - Fast, simple array-based data store
- ✅ **HTTP Status Codes** - Proper 201, 200, 400, 404, 500 responses
- ✅ **Postman Collection** - 12 pre-configured test requests

## AI Usage Report

### Tools Used
- **GitHub Copilot** - Main AI assistant for code generation and implementation
- **Claude Haiku** - For complex logic and explanations

### What Copilot Did Well
1. **Code Generation** - Generated clean, well-structured boilerplate code
2. **API Design** - Helped design RESTful endpoints with proper conventions
3. **Error Handling** - Provided comprehensive validation and error messages
4. **Dashboard UI** - Generated responsive HTML/CSS/JavaScript interface
5. **Documentation** - Created clear comments and API documentation

### Sample Prompts Used
```
"Create a Node.js/Express order management API with:
- POST /orders for creating orders
- GET /orders with filtering
- PUT /orders/:id/status for status updates
- In-memory storage with UUID"
```

```
"Generate an interactive web dashboard for this Express API with:
- Form to create orders
- List to view all orders
- Real-time statistics"
```

### Where AI Needed Improvement
1. **Port Conflicts** - Initial code didn't include port availability checks (manually added error handling)
2. **Dashboard Refresh** - First dashboard version lacked auto-refresh (improved with setInterval)
3. **Static File Serving** - Needed to add `express.static('public')` middleware manually
4. **Git Integration** - No git setup automation in code (manually created .gitignore)

### Improvements Made
1. **Port Conflict Resolution** - Added graceful error handling for port conflicts
2. **Auto-refresh Dashboard** - Implemented 5-second auto-refresh for live stats
3. **Enhanced Validation** - Added stricter input validation with meaningful error messages
4. **Better Documentation** - Expanded README with setup instructions and examples
5. **Responsive Design** - Made dashboard mobile-friendly with media queries
6. **Error Cases** - Tested and fixed edge cases (duplicate items, invalid statuses, etc.)

## Tradeoffs

### What Was Skipped
1. **Database Integration** - Used in-memory storage instead of MongoDB/PostgreSQL
   - *Reason: Requirements specified in-memory storage for simplicity*
2. **Authentication/Authorization** - No user login or permission system
   - *Reason: Out of scope per requirements*
3. **Payment Processing** - No payment gateway integration
   - *Reason: Not required for MVP*
4. **Email Notifications** - No email alerts on order status changes
   - *Reason: Adds complexity, not in requirements*
5. **Order History/Audit Logging** - Basic status updates only
   - *Reason: Time constrained, but noted for future*

### What Would Be Improved With More Time
1. **Persistent Database** - Migrate to MongoDB or PostgreSQL for data persistence
2. **Authentication** - Add JWT-based user authentication
3. **Advanced Filtering** - Date range filters, price range filters
4. **Order Timeline** - Show detailed status change timestamps and history
5. **Email Notifications** - Send emails on order creation and status updates
6. **File Uploads** - Support order images or documents
7. **Search** - Full-text search across orders
8. **Pagination** - Handle large order lists with pagination
9. **Docker Deployment** - Containerize for easy deployment
10. **Unit Tests** - Add Jest tests for all functions
11. **API Rate Limiting** - Prevent abuse with rate limiting middleware
12. **Order Cancellation** - Allow customers to cancel orders
13. **Admin Dashboard** - Separate admin interface with advanced features
14. **Analytics** - Charts and graphs for order trends
15. **Mobile App** - React Native or Flutter mobile version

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
