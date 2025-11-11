const User = require('../models/User');

class UserRepository {
  async create(data) {
    return await User.create(data);
  }

  async findByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async existsByEmail(email) {
    const user = await this.findByEmail(email);
    return !!user;
  }

  async findAll() {
    return await User.findAll();
  }
}

module.exports = UserRepository;
