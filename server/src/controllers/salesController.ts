import { Response } from 'express';
import * as salesService from '../services/salesService.js';
import { AuthRequest } from '../types/index.js';
import { logger } from '../utils/logger.js';

export async function getSales(req: AuthRequest, res: Response): Promise<void> {
  try {
    const sales = await salesService.getAllSales();
    res.json(sales);
  } catch (error) {
    logger.error('Error fetching sales:', error);
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
}

export async function createSale(req: AuthRequest, res: Response): Promise<void> {
  try {
    const data = req.body;

    const sale = await salesService.createSale(data);
    res.status(201).json(sale);
  } catch (error) {
    logger.error('Error creating sale:', error);
    res.status(500).json({ error: 'Failed to create sale' });
  }
}

export async function getSalesByDate(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      res.status(400).json({ error: 'Start and end dates required' });
      return;
    }

    const sales = await salesService.getSalesByDate(startDate as string, endDate as string);
    res.json(sales);
  } catch (error) {
    logger.error('Error fetching sales by date:', error);
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
}

export async function getTotalSales(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { startDate, endDate } = req.query;

    const total = await salesService.getTotalSales(startDate as string | undefined, endDate as string | undefined);
    res.json({ total });
  } catch (error) {
    logger.error('Error calculating total sales:', error);
    res.status(500).json({ error: 'Failed to calculate total sales' });
  }
}
