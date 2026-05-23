import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as productController from '../controllers/productController.js';

export const productRoutes = Router();

productRoutes.get('/', authMiddleware, productController.getProducts);
productRoutes.get('/low-stock', authMiddleware, productController.getLowStockProducts);
productRoutes.get('/search', authMiddleware, productController.searchProducts);
productRoutes.get('/category', authMiddleware, productController.filterByCategory);
productRoutes.get('/:id', authMiddleware, productController.getProduct);
productRoutes.post('/', authMiddleware, authorize('manager', 'admin'), productController.createProduct);
productRoutes.put('/:id', authMiddleware, authorize('manager', 'admin'), productController.updateProduct);
productRoutes.delete('/:id', authMiddleware, authorize('admin'), productController.deleteProduct);
