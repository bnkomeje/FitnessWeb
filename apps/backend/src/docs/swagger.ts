import swaggerJsdoc from "swagger-jsdoc";
import path from "path";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "FitnessWeb API",
      version: "1.0.0",
      description: "API documentation for FitnessWeb"
    },

    components: {
      securitySchemes: {
        clerkSession: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },

    servers: [
      {
        url: "/api/v1",
        description: "FitnessWeb Backend"
      }
    ]
  },

  apis: [
    path.join(
      __dirname,
      "../api/v1/routes/*.{ts,js}"
    ).replace(/\\/g, "/")
  ]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;