const { Order, OrderItem, Tire, User } = require('../models');
const sequelize = require('../config/database');

class OrderService {
  async createOrder(data) {
    const transaction = await sequelize.transaction();

    try {
      const { customerName, customerEmail, customerPhone, notes, items } = data;

      if (!items || items.length === 0) {
        throw { status: 400, message: 'Order must contain at least one item' };
      }

      // Validate all tires exist and have enough stock
      const tireIds = items.map(item => item.tireId);
      const tires = await Tire.findAll({
        where: { id: tireIds },
        transaction,
      });

      if (tires.length !== tireIds.length) {
        throw { status: 400, message: 'One or more tires not found' };
      }

      const tireMap = {};
      for (const tire of tires) {
        tireMap[tire.id] = tire;
      }

      // Check stock availability
      for (const item of items) {
        const tire = tireMap[item.tireId];
        if (tire.stock < item.quantity) {
          throw {
            status: 400,
            message: `Insufficient stock for ${tire.brand} ${tire.model}. Available: ${tire.stock}`,
          };
        }
      }

      // Calculate total
      let totalAmount = 0;
      const orderItemsData = [];

      for (const item of items) {
        const tire = tireMap[item.tireId];
        const unitPrice = parseFloat(tire.price);
        const subtotal = unitPrice * item.quantity;
        totalAmount += subtotal;

        orderItemsData.push({
          tireId: item.tireId,
          quantity: item.quantity,
          unitPrice,
          subtotal,
        });
      }

      // Create the order
      const order = await Order.create({
        customerName,
        customerEmail,
        customerPhone: customerPhone || null,
        notes: notes || null,
        totalAmount,
        status: 'pending',
      }, { transaction });

      // Create order items
      const orderItems = await OrderItem.bulkCreate(
        orderItemsData.map(item => ({ ...item, orderId: order.id })),
        { transaction }
      );

      // Decrement stock for each tire
      for (const item of items) {
        const tire = tireMap[item.tireId];
        await tire.update(
          { stock: tire.stock - item.quantity },
          { transaction }
        );
      }

      await transaction.commit();

      // Return full order with items
      const fullOrder = await this.getOrderById(order.id);
      return fullOrder;
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  async getOrderById(id) {
    const order = await Order.findByPk(id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            {
              model: Tire,
              as: 'tire',
              attributes: ['id', 'brand', 'model', 'width', 'height', 'diameter', 'imageUrl'],
            },
          ],
        },
      ],
    });

    if (!order) {
      throw { status: 404, message: `Order with id ${id} not found` };
    }

    return order;
  }

  async getAllOrders(filters = {}) {
    const where = {};
    if (filters.status) {
      where.status = filters.status;
    }

    const orders = await Order.findAll({
      where,
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            {
              model: Tire,
              as: 'tire',
              attributes: ['id', 'brand', 'model'],
            },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return orders;
  }

  async updateOrderStatus(id, status) {
    const order = await this.getOrderById(id);
    await order.update({ status });
    return order;
  }
}

module.exports = new OrderService();
