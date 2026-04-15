/**
 * In-memory data store for orders
 * This is a simple array-based storage solution
 */

let orders = [];

const store = {
  /**
   * Add a new order to the store
   * @param {Object} order - The order object to store
   */
  addOrder(order) {
    orders.push(order);
  },

  /**
   * Get all orders or filtered orders
   * @param {Object} filters - Filter criteria (optional)
   * @returns {Array} Array of orders
   */
  getOrders(filters = {}) {
    let result = [...orders];

    if (filters.status) {
      result = result.filter(order => order.status === filters.status);
    }

    if (filters.phone) {
      result = result.filter(order => order.phone === filters.phone);
    }

    if (filters.customerName) {
      result = result.filter(order =>
        order.customerName.toLowerCase().includes(filters.customerName.toLowerCase())
      );
    }

    return result;
  },

  /**
   * Get a single order by ID
   * @param {string} orderId - The order ID
   * @returns {Object|null} The order object or null
   */
  getOrderById(orderId) {
    return orders.find(order => order.id === orderId) || null;
  },

  /**
   * Update order status
   * @param {string} orderId - The order ID
   * @param {string} status - The new status
   * @returns {Object|null} The updated order or null
   */
  updateOrderStatus(orderId, status) {
    const order = orders.find(order => order.id === orderId);
    if (order) {
      order.status = status;
      return order;
    }
    return null;
  },

  /**
   * Get all orders (for dashboard)
   * @returns {Array} All orders
   */
  getAllOrders() {
    return orders;
  }
};

module.exports = store;
