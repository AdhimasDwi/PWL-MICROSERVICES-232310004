const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Microservices API Gateway",
      version: "1.0.0",
      description:
        "API Gateway Documentation for Book Service and User Service",
    },

    servers: [
      {
        url: "http://localhost:8080",
        description: "API Gateway",
      },
    ],

    tags: [
      {
        name: "Health",
        description: "Health Check Endpoint",
      },
      {
        name: "Books",
        description: "Book Service API",
      },
      {
        name: "Users",
        description: "User Service API",
      },
    ],

    components: {
      schemas: {
        Book: {
          type: "object",
          properties: {
            title: {
              type: "string",
              example: "Node.js untuk Pemula",
            },
            author: {
              type: "string",
              example: "Adhimas",
            },
            published_year: {
              type: "integer",
              example: 2025,
            },
            genre: {
              type: "string",
              example: "Teknologi",
            },
            stock: {
              type: "integer",
              example: 10,
            },
          },
        },

        User: {
          type: "object",
          properties: {
            full_name: {
              type: "string",
              example: "Adhimas Dwi Putra",
            },
            email: {
              type: "string",
              example: "adhimas@gmail.com",
            },
            password: {
              type: "string",
              example: "123456",
            },
            phone: {
              type: "string",
              example: "08123456789",
            },
            address: {
              type: "string",
              example: "Bekasi",
            },
            role: {
              type: "string",
              example: "user",
            },
          },
        },

        SuccessResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Success",
            },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            message: {
              type: "string",
              example: "Error",
            },
          },
        },
      },
    },
  },

  apis: ["./swagger-docs.js"],
};

module.exports = swaggerJsdoc(options);