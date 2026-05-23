import { Response } from 'express';
import * as purchaseService from '../services/purchaseService.js';
import { AuthRequest } from '../types/index.js';
import { logger } from '../utils/logger.js';

export async function getPurchases(req: AuthRequest, res: Response): Promise<void> {
  try {
    const purchases = await purchaseService.getAllPurchases();
    res.json(purchases);
  } catch (error) {
    logger.error('Error fetching purchases:', error);
    res.status(500).json({ error: 'Failed to fetch purchases' });
  }
}

export async function createPurchase(req: AuthRequest, res: Response): Promise<void> {
  try {
    const data = req.body;

    const purchase = await purchaseService.createPurchase(data);
    res.status(201).json(purchase);
  } catch (error) {
    logger.error('Error creating purchase:', error);
    res.status(500).json({ error: 'Failed to create purchase' });
  }
}

export async function getPurchasesByDate(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      res.status(400).json({ error: 'Start and end dates required' });
      return;
    }

    const purchases = await purchaseService.getPurchasesByDate(startDate as string, endDate as string);
    res.json(purchases);
  } catch (error) {
    logger.error('Error fetching purchases by date:', error);
    res.status(500).json({ error: 'Failed to fetch purchases' });
  }
}

export async function getTotalPurchases(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { startDate, endDate } = req.query;

    const total = await purchaseService.getTotalPurchases(startDate as string | undefined, endDate as string | undefined);
    res.json({ total });
  } catch (error) {
    logger.error('Error calculating total purchases:', error);
    res.status(500).json({ error: 'Failed to calculate total purchases' });
  }
}
