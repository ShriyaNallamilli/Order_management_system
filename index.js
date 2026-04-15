/**
 * Main server file - Order Management System
 * Simple Express.js server with in-memory storage
 */

const express = require('express');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public')); // Serve static files (HTML, CSS, JS)

// Error handling middleware for JSON parse errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON in request body'
    });
  }
  next();
});

// Routes
app.use('/orders', ordersRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ Order Management System running on http://localhost:${PORT}`);
  console.log(`✓ Health check: http://localhost:${PORT}/health`);
  console.log(`✓ API endpoints:`);
  console.log(`  - POST   /orders                 (Create order)`);
  console.log(`  - GET    /orders                 (Get orders with filters)`);
  console.log(`  - PUT    /orders/:id/status      (Update order status)`);
  console.log(`  - GET    /orders/dashboard       (Get dashboard stats)\n`);
});
