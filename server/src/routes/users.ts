import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as userController from '../controllers/userController.js';

export const userRoutes = Router();

userRoutes.get('/', authMiddleware, authorize('admin'), userController.getUsers);
userRoutes.put('/:id', authMiddleware, authorize('admin'), userController.updateUser);
userRoutes.delete('/:id', authMiddleware, authorize('admin'), userController.deleteUser);
