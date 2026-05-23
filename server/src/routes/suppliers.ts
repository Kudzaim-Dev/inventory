import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as supplierController from '../controllers/supplierController.js';

export const supplierRoutes = Router();

supplierRoutes.get('/', authMiddleware, supplierController.getSuppliers);
supplierRoutes.get('/search', authMiddleware, supplierController.searchSuppliers);
supplierRoutes.get('/:id', authMiddleware, supplierController.getSupplier);
supplierRoutes.post('/', authMiddleware, authorize('manager', 'admin'), supplierController.createSupplier);
supplierRoutes.put('/:id', authMiddleware, authorize('manager', 'admin'), supplierController.updateSupplier);
supplierRoutes.delete('/:id', authMiddleware, authorize('admin'), supplierController.deleteSupplier);
