const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swaggerConfig');

function setupSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));
  console.log('📘 Swagger docs available at: http://localhost:3000/api-docs');
}

module.exports = setupSwagger;
