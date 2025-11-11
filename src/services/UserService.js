const bcrypt = require('bcryptjs');
const UserRepository = require('../repositories/UserRepository');
const EmailService = require('./EmailService');

class UserService {
  constructor() {
    this.userRepo = new UserRepository();
    this.emailService = new EmailService();
  }

  async createUser(userData) {
    if (await this.userRepo.existsByEmail(userData.email)) {
      throw new Error('Email already exists');
    }
    userData.password = await bcrypt.hash(userData.password, 10);
    const user = await this.userRepo.create(userData);
    await this.emailService.sendWelcome(user.email);
    return user;
  }

  async getAllUsers() {
    return await this.userRepo.findAll();
  }
}

module.exports = UserService;
