const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config');

class User extends Model {
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  isAdmin() {
    return this.role === 'admin';
  }
}

User.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('user', 'admin'), defaultValue: 'user' }
  },
  { sequelize, modelName: 'User', timestamps: true }
);

module.exports = User;
