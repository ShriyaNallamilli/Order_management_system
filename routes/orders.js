/**
 * Orders Routes - Defines all order-related API endpoints
 */

const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  getDashboard
} = require('../controllers/orderController');

/**
 * POST /orders
 * Create a new order
 */
router.post('/', createOrder);

/**
 * GET /orders
 * Get all orders with optional filters
 * Query params: status, phone, customerName
 */
router.get('/', getOrders);

/**
 * PUT /orders/:id/status
 * Update order status
 */
router.put('/:id/status', updateOrderStatus);

/**
 * GET /dashboard
 * Get dashboard statistics
 */
router.get('/dashboard', getDashboard);

module.exports = router;
