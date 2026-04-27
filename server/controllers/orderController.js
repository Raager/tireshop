const { validationResult } = require('express-validator');
const orderService = require('../services/orderService');

class OrderController {
  async create(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array(),
        });
      }

      const order = await orderService.createOrder(req.body);
      res.status(201).json({
        success: true,
        data: order,
        message: 'Order placed successfully',
      });
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);
      res.json({ success: true, data: order });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const filters = {
        status: req.query.status,
      };
      const orders = await orderService.getAllOrders(filters);
      res.json({ success: true, data: orders });
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status } = req.body;
      const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
      if (!status || !validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Status must be one of: ${validStatuses.join(', ')}`,
        });
      }

      const order = await orderService.updateOrderStatus(req.params.id, status);
      res.json({ success: true, data: order, message: 'Order status updated' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new OrderController();
