const { Tire } = require('../models');
const { Op } = require('sequelize');

class TireService {
  async getAllTires(filters = {}) {
    const where = {};

    if (filters.brand) {
      where.brand = { [Op.iLike]: `%${filters.brand}%` };
    }
    if (filters.width) {
      where.width = parseInt(filters.width);
    }
    if (filters.height) {
      where.height = parseInt(filters.height);
    }
    if (filters.diameter) {
      where.diameter = parseInt(filters.diameter);
    }
    if (filters.season) {
      where.season = filters.season;
    }
    if (filters.minPrice || filters.maxPrice) {
      where.price = {};
      if (filters.minPrice) where.price[Op.gte] = parseFloat(filters.minPrice);
      if (filters.maxPrice) where.price[Op.lte] = parseFloat(filters.maxPrice);
    }

    const order = [];
    if (filters.sortBy) {
      const direction = filters.sortDir === 'desc' ? 'DESC' : 'ASC';
      const allowedSortFields = ['price', 'brand', 'createdAt', 'stock'];
      if (allowedSortFields.includes(filters.sortBy)) {
        order.push([filters.sortBy, direction]);
      }
    } else {
      order.push(['createdAt', 'DESC']);
    }

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const offset = (page - 1) * limit;

    const { count, rows } = await Tire.findAndCountAll({
      where,
      order,
      limit,
      offset,
    });

    return {
      tires: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
      limit,
    };
  }

  async getTireById(id) {
    const tire = await Tire.findByPk(id);
    if (!tire) {
      throw { status: 404, message: `Tire with id ${id} not found` };
    }
    return tire;
  }

  async createTire(data) {
    const tire = await Tire.create({
      brand: data.brand,
      model: data.model,
      width: data.width,
      height: data.height,
      diameter: data.diameter,
      season: data.season,
      price: data.price,
      stock: data.stock || 0,
      imageUrl: data.imageUrl || null,
      description: data.description || null,
    });
    return tire;
  }

  async updateTire(id, data) {
    const tire = await this.getTireById(id);

    const updateFields = {};
    const allowedFields = ['brand', 'model', 'width', 'height', 'diameter', 'season', 'price', 'stock', 'imageUrl', 'description'];

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        updateFields[field] = data[field];
      }
    }

    await tire.update(updateFields);
    return tire;
  }

  async deleteTire(id) {
    const tire = await this.getTireById(id);
    await tire.destroy();
    return { message: `Tire ${id} deleted successfully` };
  }

  async updateStock(id, stock) {
    const tire = await this.getTireById(id);
    await tire.update({ stock });
    return tire;
  }

  async getFilterOptions() {
    const [brands, widths, heights, diameters] = await Promise.all([
      Tire.findAll({ attributes: ['brand'], group: ['brand'], order: [['brand', 'ASC']] }),
      Tire.findAll({ attributes: ['width'], group: ['width'], order: [['width', 'ASC']] }),
      Tire.findAll({ attributes: ['height'], group: ['height'], order: [['height', 'ASC']] }),
      Tire.findAll({ attributes: ['diameter'], group: ['diameter'], order: [['diameter', 'ASC']] }),
    ]);

    return {
      brands: brands.map(t => t.brand),
      widths: widths.map(t => t.width),
      heights: heights.map(t => t.height),
      diameters: diameters.map(t => t.diameter),
      seasons: ['summer', 'winter', 'all-season'],
    };
  }
}

module.exports = new TireService();
