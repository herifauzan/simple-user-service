const express = require('express');
const router = express.Router();
const UserService = require('../services/UserService');
const createUserSchema = require('../dto/CreateUserDto');

const userService = new UserService();

router.post('/users', async (req, res) => {
  try {
    const { error, value } = createUserSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, error: error.message });
    const user = await userService.createUser(value);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

router.get('/users', async (_, res) => {
  const users = await userService.getAllUsers();
  res.json({ success: true, data: users });
});

module.exports = router;
