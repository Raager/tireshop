const express = require('express');
const router = express.Router();
const tireController = require('../controllers/tireController');
const { tireCreateValidation, tireUpdateValidation } = require('../middleware/tireValidation');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// Public routes
router.get('/filters', tireController.getFilterOptions);
router.get('/', tireController.getAll);
router.get('/:id', tireController.getById);

// Admin-only routes
router.post('/', requireAuth, requireAdmin, tireCreateValidation, tireController.create);
router.put('/:id', requireAuth, requireAdmin, tireUpdateValidation, tireController.update);
router.patch('/:id/stock', requireAuth, requireAdmin, tireController.updateStock);
router.delete('/:id', requireAuth, requireAdmin, tireController.remove);

module.exports = router;
