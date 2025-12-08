import express from 'express';
import { create, getAll, getDetail, update, remove } from '../controllers/projectController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Project
 *   description: API du an
 */

/**
 * @swagger
 * /projects:
 *   post:
 *     summary: Tao du an moi (Admin)
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       201:
 *         description: Tao du an thanh cong
 *       401:
 *         description: Chua dang nhap
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Khong phai admin
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/', authorize('admin'), create);

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Lay danh sach du an (Admin: tat ca, User: cua minh)
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lay danh sach thanh cong
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Project'
 *       401:
 *         description: Chua dang nhap
 *       500:
 *         description: Loi he thong
 */
router.get('/', getAll);

/**
 * @swagger
 * /projects/{id}:
 *   get:
 *     summary: Lay chi tiet du an
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lay chi tiet thanh cong
 *       403:
 *         description: Khong co quyen xem
 *       404:
 *         description: Khong tim thay du an
 */
router.get('/:id', getDetail);

/**
 * @swagger
 * /projects/{id}:
 *   put:
 *     summary: Cap nhat du an (Admin)
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       200:
 *         description: Cap nhat thanh cong
 *       403:
 *         description: Khong co quyen cap nhat
 *       404:
 *         description: Khong tim thay
 */
router.put('/:id', authorize('admin'), update);

/**
 * @swagger
 * /projects/{id}:
 *   delete:
 *     summary: Xoa du an (Admin)
 *     tags: [Project]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Xoa thanh cong
 *       403:
 *         description: Khong co quyen xoa
 *       404:
 *         description: Khong tim thay
 */
router.delete('/:id', authorize('admin'), remove);

export default router;
