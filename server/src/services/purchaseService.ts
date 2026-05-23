import { v4 as uuidv4 } from 'uuid';
import { getRows, addRow } from '../config/googleSheets.js';
import { Purchase } from '../types/index.js';
import { updateProductQuantity, getProductById } from './productService.js';
import { logger } from '../utils/logger.js';

const SHEET_NAME = 'Purchases';

export async function getAllPurchases(): Promise<Purchase[]> {
  try {
    const rows = await getRows(SHEET_NAME);
    return rows.map(formatPurchase);
  } catch (error) {
    logger.error('Error getting purchases:', error);
    throw error;
  }
}

export async function createPurchase(data: Omit<Purchase, 'id'>): Promise<Purchase> {
  try {
    const id = uuidv4();

    // Verify product exists
    const product = await getProductById(data.productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // Create purchase record
    const newPurchase = {
      'Purchase ID': id,
      'Product ID': data.productId,
      'Quantity Purchased': data.quantityPurchased,
      'Supplier': data.supplier,
      'Cost': data.cost,
      'Date': data.date,
    };

    await addRow(SHEET_NAME, newPurchase);

    // Update product quantity
    await updateProductQuantity(data.productId, product.quantity + data.quantityPurchased);

    return formatPurchase(newPurchase);
  } catch (error) {
    logger.error('Error creating purchase:', error);
    throw error;
  }
}

export async function getPurchasesByDate(startDate: string, endDate: string): Promise<Purchase[]> {
  try {
    const purchases = await getAllPurchases();
    return purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.date);
      return purchaseDate >= new Date(startDate) && purchaseDate <= new Date(endDate);
    });
  } catch (error) {
    logger.error('Error getting purchases by date:', error);
    throw error;
  }
}

export async function getTotalPurchases(startDate?: string, endDate?: string): Promise<number> {
  try {
    let purchases = await getAllPurchases();

    if (startDate && endDate) {
      purchases = purchases.filter((purchase) => {
        const purchaseDate = new Date(purchase.date);
        return purchaseDate >= new Date(startDate) && purchaseDate <= new Date(endDate);
      });
    }

    return purchases.reduce((total, purchase) => total + purchase.cost, 0);
  } catch (error) {
    logger.error('Error calculating total purchases:', error);
    throw error;
  }
}

function formatPurchase(row: any): Purchase {
  return {
    id: row['Purchase ID'],
    productId: row['Product ID'],
    quantityPurchased: parseInt(row['Quantity Purchased']) || 0,
    supplier: row['Supplier'],
    cost: parseFloat(row['Cost']) || 0,
    date: row['Date'],
  };
}
