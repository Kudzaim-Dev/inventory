import { Response } from 'express';
import * as supplierService from '../services/supplierService.js';
import { AuthRequest } from '../types/index.js';
import { logger } from '../utils/logger.js';

export async function getSuppliers(req: AuthRequest, res: Response): Promise<void> {
  try {
    const suppliers = await supplierService.getAllSuppliers();
    res.json(suppliers);
  } catch (error) {
    logger.error('Error fetching suppliers:', error);
    res.status(500).json({ error: 'Failed to fetch suppliers' });
  }
}

export async function getSupplier(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const supplier = await supplierService.getSupplierById(id);

    if (!supplier) {
      res.status(404).json({ error: 'Supplier not found' });
      return;
    }

    res.json(supplier);
  } catch (error) {
    logger.error('Error fetching supplier:', error);
    res.status(500).json({ error: 'Failed to fetch supplier' });
  }
}

export async function createSupplier(req: AuthRequest, res: Response): Promise<void> {
  try {
    const data = req.body;

    const supplier = await supplierService.createSupplier(data);
    res.status(201).json(supplier);
  } catch (error) {
    logger.error('Error creating supplier:', error);
    res.status(500).json({ error: 'Failed to create supplier' });
  }
}

export async function updateSupplier(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updates = req.body;

    const supplier = await supplierService.updateSupplier(id, updates);
    res.json(supplier);
  } catch (error) {
    logger.error('Error updating supplier:', error);
    res.status(500).json({ error: 'Failed to update supplier' });
  }
}

export async function deleteSupplier(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    await supplierService.deleteSupplier(id);
    res.json({ message: 'Supplier deleted successfully' });
  } catch (error) {
    logger.error('Error deleting supplier:', error);
    res.status(500).json({ error: 'Failed to delete supplier' });
  }
}

export async function searchSuppliers(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { query } = req.query;

    if (!query) {
      res.status(400).json({ error: 'Search query required' });
      return;
    }

    const suppliers = await supplierService.searchSuppliers(query as string);
    res.json(suppliers);
  } catch (error) {
    logger.error('Error searching suppliers:', error);
    res.status(500).json({ error: 'Failed to search suppliers' });
  }
}
