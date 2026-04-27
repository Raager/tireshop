const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { orderCreateValidation } = require('../middleware/orderValidation');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// Admin: list all orders
router.get('/', requireAuth, requireAdmin, orderController.getAll);

// Public: get a specific order by ID (customer can check their own order)
router.get('/:id', orderController.getById);

// Public: create an order (any visitor can place an order)
router.post('/', orderCreateValidation, orderController.create);

// Admin: update order status
router.patch('/:id/status', requireAuth, requireAdmin, orderController.updateStatus);

module.exports = router;
