import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as salesController from '../controllers/salesController.js';

export const salesRoutes = Router();

salesRoutes.get('/', authMiddleware, salesController.getSales);
salesRoutes.get('/date-range', authMiddleware, salesController.getSalesByDate);
salesRoutes.get('/total', authMiddleware, salesController.getTotalSales);
salesRoutes.post('/', authMiddleware, authorize('staff', 'manager', 'admin'), salesController.createSale);
