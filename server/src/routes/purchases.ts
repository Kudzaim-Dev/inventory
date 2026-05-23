import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as purchaseController from '../controllers/purchaseController.js';

export const purchaseRoutes = Router();

purchaseRoutes.get('/', authMiddleware, purchaseController.getPurchases);
purchaseRoutes.get('/date-range', authMiddleware, purchaseController.getPurchasesByDate);
purchaseRoutes.get('/total', authMiddleware, purchaseController.getTotalPurchases);
purchaseRoutes.post('/', authMiddleware, authorize('manager', 'admin'), purchaseController.createPurchase);
