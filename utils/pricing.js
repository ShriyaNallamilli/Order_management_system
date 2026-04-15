/**
 * Pricing utility for calculating order totals
 */

const PRICES = {
  'Shirt': 10,
  'Pants': 15,
  'Saree': 20
};

/**
 * Validate if item type is valid
 * @param {string} type - Item type
 * @returns {boolean} True if valid
 */
function isValidItemType(type) {
  return Object.keys(PRICES).includes(type);
}

/**
 * Get price for an item type
 * @param {string} type - Item type
 * @returns {number} Price of the item
 */
function getPrice(type) {
  return PRICES[type] || 0;
}

/**
 * Calculate total price for items
 * @param {Array} items - Array of items with type and quantity
 * @returns {number} Total price
 */
function calculateTotal(items) {
  return items.reduce((total, item) => {
    return total + (getPrice(item.type) * item.quantity);
  }, 0);
}

module.exports = {
  PRICES,
  isValidItemType,
  getPrice,
  calculateTotal
};
