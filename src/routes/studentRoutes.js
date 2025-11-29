import express from "express";
import * as studentController from "../controllers/studentController.js";

const router = express.Router();

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/Student"
 *       500:
 *         description: Internal server error
 */
router.get("/", studentController.getAllStudents);

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create new student
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateStudentInput"
 *     responses:
 *       201:
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Student"
 *       500:
 *         description: Internal server error
 */
router.post("/", studentController.createStudent);

/**
 * @swagger
 * /students/{studentId}:
 *   get:
 *     summary: Get student detail by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Student retrieved successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */
router.get("/:studentId", studentController.getDetailStudent);

/**
 * @swagger
 * /students/{studentId}:
 *   put:
 *     summary: Update student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         schema:
 *           type: string
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateStudentInput"
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       500:
 *         description: Internal server error
 */
router.put("/:studentId", studentController.updateStudent);

/**
 * @swagger
 * /students/{studentId}:
 *   delete:
 *     summary: Delete student by ID
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       204:
 *         description: Student deleted successfully (No Content)
 *       500:
 *         description: Internal server error
 */
router.delete("/:studentId", studentController.deleteStudent);

export default router;
