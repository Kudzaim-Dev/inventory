import { v4 as uuidv4 } from 'uuid';
import { getRows, addRow } from '../config/googleSheets.js';
import { Sale } from '../types/index.js';
import { updateProductQuantity, getProductById } from './productService.js';
import { logger } from '../utils/logger.js';

const SHEET_NAME = 'Sales';

export async function getAllSales(): Promise<Sale[]> {
  try {
    const rows = await getRows(SHEET_NAME);
    return rows.map(formatSale);
  } catch (error) {
    logger.error('Error getting sales:', error);
    throw error;
  }
}

export async function createSale(data: Omit<Sale, 'id'>): Promise<Sale> {
  try {
    const id = uuidv4();

    // Verify product exists
    const product = await getProductById(data.productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // Check if sufficient quantity
    if (product.quantity < data.quantitySold) {
      throw new Error('Insufficient stock');
    }

    // Create sale record
    const newSale = {
      'Sale ID': id,
      'Product ID': data.productId,
      'Quantity Sold': data.quantitySold,
      'Total Price': data.totalPrice,
      'Sold By': data.soldBy,
      'Date': data.date,
    };

    await addRow(SHEET_NAME, newSale);

    // Update product quantity
    await updateProductQuantity(data.productId, product.quantity - data.quantitySold);

    return formatSale(newSale);
  } catch (error) {
    logger.error('Error creating sale:', error);
    throw error;
  }
}

export async function getSalesByDate(startDate: string, endDate: string): Promise<Sale[]> {
  try {
    const sales = await getAllSales();
    return sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
    });
  } catch (error) {
    logger.error('Error getting sales by date:', error);
    throw error;
  }
}

export async function getTotalSales(startDate?: string, endDate?: string): Promise<number> {
  try {
    let sales = await getAllSales();

    if (startDate && endDate) {
      sales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
      });
    }

    return sales.reduce((total, sale) => total + sale.totalPrice, 0);
  } catch (error) {
    logger.error('Error calculating total sales:', error);
    throw error;
  }
}

function formatSale(row: any): Sale {
  return {
    id: row['Sale ID'],
    productId: row['Product ID'],
    quantitySold: parseInt(row['Quantity Sold']) || 0,
    totalPrice: parseFloat(row['Total Price']) || 0,
    soldBy: row['Sold By'],
    date: row['Date'],
  };
}
