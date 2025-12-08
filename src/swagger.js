import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";

dotenv.config();

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Project Management & Auth API",
      version: "1.0.0",
      description: "Tai lieu API cho he thong dang nhap va quan ly du an",
    },

    servers: [
      {
        url: process.env.API_URL || "http://localhost:3001/api",
      },
    ],

    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas: {
        // ===== USER =====
        User: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            role: { type: "string", enum: ["user", "admin"] },
            createdAt: { type: "string" },
          },
        },

        // ===== PROJECT =====
        Project: {
          type: "object",
          required: ["name", "owner"],
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            status: {
              type: "string",
              enum: ["pending", "in-progress", "completed"],
            },
            progress: { type: "number" },
            startDate: { type: "string", format: "date-time" },
            owner: { type: "string" },
          },
        },

        // ===== AUTH REQUEST =====
        RegisterRequest: {
          type: "object",
          required: ["email", "password", "name"],
          properties: {
            name: { type: "string" },
            email: { type: "string" },
            password: { type: "string", minLength: 6 },
          },
        },

        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string" },
            password: { type: "string" },
          },
        },

        // ===== AUTH RESPONSE =====
        AuthResponse: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            message: { type: "string" },
            data: {
              type: "object",
              properties: {
                token: { type: "string" },
                user: { $ref: "#/components/schemas/User" },
              },
            },
          },
        },

        // ===== COMMON RESPONSE =====
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string" },
            errorCode: { type: "string" },
          },
        },

        DeleteResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Xoa thanh cong" },
          },
        },

        getAllUserResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: {
              type: "string",
              example: "Lay tat ca nguoi dung thanh cong",
            },
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/User" },
            },
          },
        },
      },
    },

    security: [{ BearerAuth: [] }],
  },

  apis: ["./src/routes/*.js"], // Quet swagger tren tat ca route
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

export const swaggerDocs = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("Swagger running at: http://localhost:3001/api-docs");
};
