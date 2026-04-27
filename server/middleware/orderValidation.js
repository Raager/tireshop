const { body } = require('express-validator');

const orderCreateValidation = [
  body('customerName').trim().notEmpty().withMessage('Customer name is required').isLength({ max: 100 }),
  body('customerEmail').isEmail().withMessage('Valid customer email is required').normalizeEmail(),
  body('customerPhone').optional().isString().isLength({ max: 20 }),
  body('notes').optional().isString(),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.tireId').isInt({ min: 1 }).withMessage('Each item must have a valid tireId'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Each item must have a quantity of at least 1'),
];

module.exports = { orderCreateValidation };
