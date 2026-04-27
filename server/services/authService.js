const jwt = require('jsonwebtoken');
const { User } = require('../models');

class AuthService {
  generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }

  async login(email, password) {
    if (!email || !password) {
      throw { status: 400, message: 'Email and password are required' };
    }

    // Find user including password field (excluded by default in other queries)
    const user = await User.findOne({ where: { email: email.toLowerCase().trim() } });

    if (!user) {
      // Same message for wrong email or wrong password — prevents user enumeration
      throw { status: 401, message: 'Invalid email or password' };
    }

    const passwordMatch = await user.checkPassword(password);
    if (!passwordMatch) {
      throw { status: 401, message: 'Invalid email or password' };
    }

    const token = this.generateToken(user);

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async getMe(userId) {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'name', 'email', 'role', 'phone', 'createdAt'],
    });

    if (!user) {
      throw { status: 404, message: 'User not found' };
    }

    return user;
  }
}

module.exports = new AuthService();
