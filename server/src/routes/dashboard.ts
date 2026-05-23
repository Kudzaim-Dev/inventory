import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as dashboardController from '../controllers/dashboardController.js';

export const dashboardRoutes = Router();

dashboardRoutes.get('/', authMiddleware, dashboardController.getDashboardData);
dashboardRoutes.get('/sales-analytics', authMiddleware, dashboardController.getSalesAnalytics);
dashboardRoutes.get('/inventory-valuation', authMiddleware, authorize('manager', 'admin'), dashboardController.getInventoryValuation);
