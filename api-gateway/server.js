const path = require("path");
const gateway = require("express-gateway");

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const swaggerApp = express();

// ======================
// HEALTH CHECK
// ======================
swaggerApp.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Gateway is running successfully",
    gateway: "OK",
    timestamp: new Date(),
  });
});

// ======================
// SWAGGER
// ======================
swaggerApp.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customSiteTitle: "Microservices API Gateway",
  })
);

// ======================
// START SWAGGER SERVER
// ======================
swaggerApp.listen(8081, () => {
  console.log("=======================================");
  console.log("      MICROSERVICES API GATEWAY");
  console.log("=======================================");
  console.log("Swagger URL : http://localhost:8081/api-docs");
  console.log("Health URL  : http://localhost:8081/health");
  console.log("=======================================");
});

// ======================
// START EXPRESS GATEWAY
// ======================
gateway()
  .load(path.join(__dirname, "config"))
  .run();