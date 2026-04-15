/**
 * Order Controller - Handles all order-related business logic
 */

const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');
const { calculateTotal, isValidItemType } = require('../utils/pricing');

// Valid order statuses
const VALID_STATUSES = ['RECEIVED', 'PROCESSING', 'READY', 'DELIVERED'];

/**
 * Calculate estimated delivery date (2 days from now)
 * @returns {string} ISO date string
 */
function getEstimatedDeliveryDate() {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split('T')[0];
}

/**
 * Create a new order
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function createOrder(req, res) {
  try {
    const { customerName, phone, items } = req.body;

    // Validation: Check required fields
    if (!customerName || !customerName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Error: customerName is required'
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Error: phone is required'
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Error: items array is required and must not be empty'
      });
    }

    // Validation: Check item types
    for (const item of items) {
      if (!item.type || !item.quantity) {
        return res.status(400).json({
          success: false,
          message: 'Error: Each item must have type and quantity'
        });
      }

      if (!isValidItemType(item.type)) {
        return res.status(400).json({
          success: false,
          message: `Error: Invalid item type "${item.type}". Valid types are: Shirt, Pants, Saree`
        });
      }

      if (item.quantity <= 0 || !Number.isInteger(item.quantity)) {
        return res.status(400).json({
          success: false,
          message: 'Error: Quantity must be a positive integer'
        });
      }
    }

    // Create the order object
    const newOrder = {
      id: uuidv4(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      items: items,
      totalPrice: calculateTotal(items),
      status: 'RECEIVED',
      createdAt: new Date().toISOString(),
      estimatedDeliveryDate: getEstimatedDeliveryDate()
    };

    // Store the order
    store.addOrder(newOrder);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: newOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
}

/**
 * Get all orders with optional filters
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function getOrders(req, res) {
  try {
    const { status, phone, customerName } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (phone) filters.phone = phone;
    if (customerName) filters.customerName = customerName;

    const orders = store.getOrders(filters);

    res.status(200).json({
      success: true,
      data: orders,
      count: orders.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving orders',
      error: error.message
    });
  }
}

/**
 * Update order status
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validation: Check if status is provided
    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Error: status is required'
      });
    }

    // Validation: Check if status is valid
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Error: Invalid status. Valid statuses are: ${VALID_STATUSES.join(', ')}`
      });
    }

    // Check if order exists
    const order = store.getOrderById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Error: Order with ID "${id}" not found`
      });
    }

    // Update the order status
    const updatedOrder = store.updateOrderStatus(id, status);

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message
    });
  }
}

/**
 * Get dashboard statistics
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function getDashboard(req, res) {
  try {
    const allOrders = store.getAllOrders();

    // Calculate statistics
    const totalOrders = allOrders.length;
    const totalRevenue = allOrders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Count orders by status
    const statusCounts = {};
    VALID_STATUSES.forEach(status => {
      statusCounts[status] = allOrders.filter(order => order.status === status).length;
    });

    const dashboard = {
      totalOrders,
      totalRevenue,
      statusCounts
    };

    res.status(200).json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving dashboard data',
      error: error.message
    });
  }
}

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
  getDashboard
};
