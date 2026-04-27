const sequelize = require('../config/database');
const User = require('./User');
const Tire = require('./Tire');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// User -> Orders (one to many)
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order -> OrderItems (one to many)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Tire -> OrderItems (one to many)
Tire.hasMany(OrderItem, { foreignKey: 'tireId', as: 'orderItems' });
OrderItem.belongsTo(Tire, { foreignKey: 'tireId', as: 'tire' });

module.exports = {
  sequelize,
  User,
  Tire,
  Order,
  OrderItem,
};
