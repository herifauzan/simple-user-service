const express = require('express');
const bodyParser = require('body-parser');
const userRoutes = require('./controllers/UserController');
const sequelize = require('./config');
const setupSwagger = require('./swagger/swaggerSetUp'); //import swagger

const app = express();
app.use(bodyParser.json());
app.use('/api', userRoutes);

// setup swagger docs
setupSwagger(app);

app.get('/', (req, res) => res.send('User Service API running 🚀'));

sequelize
  .sync({ alter: true })
  .then(() => console.log('✅ Database connected and synced'))
  .catch((err) => console.error('❌ DB connection error:', err));

module.exports = app;
