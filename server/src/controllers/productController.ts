import { Response } from 'express';
import * as productService from '../services/productService.js';
import { AuthRequest } from '../types/index.js';
import { logger } from '../utils/logger.js';

export async function getProducts(req: AuthRequest, res: Response): Promise<void> {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}

export async function getProduct(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);

    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    res.json(product);
  } catch (error) {
    logger.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
}

export async function createProduct(req: AuthRequest, res: Response): Promise<void> {
  try {
    const data = req.body;

    const product = await productService.createProduct(data);
    res.status(201).json(product);
  } catch (error) {
    logger.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
}

export async function updateProduct(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await productService.updateProduct(id, updates);
    res.json(product);
  } catch (error) {
    logger.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
}

export async function deleteProduct(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    await productService.deleteProduct(id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    logger.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
}

export async function searchProducts(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { query } = req.query;

    if (!query) {
      res.status(400).json({ error: 'Search query required' });
      return;
    }

    const products = await productService.searchProducts(query as string);
    res.json(products);
  } catch (error) {
    logger.error('Error searching products:', error);
    res.status(500).json({ error: 'Failed to search products' });
  }
}

export async function filterByCategory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { category } = req.query;

    if (!category) {
      res.status(400).json({ error: 'Category required' });
      return;
    }

    const products = await productService.filterByCategory(category as string);
    res.json(products);
  } catch (error) {
    logger.error('Error filtering products:', error);
    res.status(500).json({ error: 'Failed to filter products' });
  }
}

export async function getLowStockProducts(req: AuthRequest, res: Response): Promise<void> {
  try {
    const products = await productService.getLowStockProducts();
    res.json(products);
  } catch (error) {
    logger.error('Error getting low stock products:', error);
    res.status(500).json({ error: 'Failed to get low stock products' });
  }
}
