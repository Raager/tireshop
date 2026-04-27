const { body } = require('express-validator');

const tireCreateValidation = [
  body('brand').trim().notEmpty().withMessage('Brand is required').isLength({ max: 100 }),
  body('model').trim().notEmpty().withMessage('Model is required').isLength({ max: 150 }),
  body('width').isInt({ min: 100, max: 400 }).withMessage('Width must be integer between 100-400'),
  body('height').isInt({ min: 20, max: 100 }).withMessage('Height must be integer between 20-100'),
  body('diameter').isInt({ min: 10, max: 30 }).withMessage('Diameter must be integer between 10-30'),
  body('season')
    .isIn(['summer', 'winter', 'all-season'])
    .withMessage('Season must be summer, winter, or all-season'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('imageUrl').optional().isURL().withMessage('Image URL must be a valid URL'),
  body('description').optional().isString(),
];

const tireUpdateValidation = [
  body('brand').optional().trim().notEmpty().isLength({ max: 100 }),
  body('model').optional().trim().notEmpty().isLength({ max: 150 }),
  body('width').optional().isInt({ min: 100, max: 400 }),
  body('height').optional().isInt({ min: 20, max: 100 }),
  body('diameter').optional().isInt({ min: 10, max: 30 }),
  body('season').optional().isIn(['summer', 'winter', 'all-season']),
  body('price').optional().isFloat({ min: 0 }),
  body('stock').optional().isInt({ min: 0 }),
  body('imageUrl').optional().isURL(),
  body('description').optional().isString(),
];

module.exports = { tireCreateValidation, tireUpdateValidation };
