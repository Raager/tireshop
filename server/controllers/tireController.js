const { validationResult } = require('express-validator');
const tireService = require('../services/tireService');

class TireController {
  async getAll(req, res, next) {
    try {
      const filters = {
        brand: req.query.brand,
        width: req.query.width,
        height: req.query.height,
        diameter: req.query.diameter,
        season: req.query.season,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        sortBy: req.query.sortBy,
        sortDir: req.query.sortDir,
        page: req.query.page,
        limit: req.query.limit,
      };

      const result = await tireService.getAllTires(filters);
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const tire = await tireService.getTireById(req.params.id);
      res.json({ success: true, data: tire });
    } catch (err) {
      next(err);
    }
  }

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

      const tire = await tireService.createTire(req.body);
      res.status(201).json({ success: true, data: tire, message: 'Tire created successfully' });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array(),
        });
      }

      const tire = await tireService.updateTire(req.params.id, req.body);
      res.json({ success: true, data: tire, message: 'Tire updated successfully' });
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      const result = await tireService.deleteTire(req.params.id);
      res.json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }

  async updateStock(req, res, next) {
    try {
      const { stock } = req.body;
      if (stock === undefined || stock < 0 || !Number.isInteger(stock)) {
        return res.status(400).json({ success: false, message: 'Valid stock value required' });
      }
      const tire = await tireService.updateStock(req.params.id, stock);
      res.json({ success: true, data: tire, message: 'Stock updated successfully' });
    } catch (err) {
      next(err);
    }
  }

  async getFilterOptions(req, res, next) {
    try {
      const options = await tireService.getFilterOptions();
      res.json({ success: true, data: options });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TireController();
