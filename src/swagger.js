import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi, { serve } from "swagger-ui-express";
import dotenv from "dotenv";

dotenv.config();
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "User API Documentation",
      version: "1.0.0",
      description: "REST API for managing users",
    },
    servers: [
      {
        url: process.env.API_URL,
      },
    ],

    components: {
      schemas: {
        Student: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            age: { type: "number" },
            phone: { type: "string" },
            skills: {
              type: "array",
              items: { type: "string" },
            },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        CreateStudentInput: {
          type: "object",
          required: ["name", "email", "age", "phone", "skills"],
          properties: {
            name: { type: "string" },
            email: { type: "string" },
            age: { type: "number" },
            phone: { type: "string" },
            skills: { type: "array", items: { type: "string" } },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"], // đường dẫn đến file routes có JSDoc Swagger
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerDocs = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("📌 Swagger Docs available at: http://localhost:3001/api-docs");
};

export default swaggerDocs;
