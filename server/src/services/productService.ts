import { v4 as uuidv4 } from 'uuid';
import { getRows, addRow, updateRow, deleteRow } from '../config/googleSheets.js';
import { Product } from '../types/index.js';
import { logger } from '../utils/logger.js';

const SHEET_NAME = 'Products';

export async function getAllProducts(): Promise<Product[]> {
  try {
    const rows = await getRows(SHEET_NAME);
    return rows.map(formatProduct);
  } catch (error) {
    logger.error('Error getting products:', error);
    throw error;
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const rows = await getRows(SHEET_NAME);
    const product = rows.find((row) => row['Product ID'] === id);
    return product ? formatProduct(product) : null;
  } catch (error) {
    logger.error('Error getting product:', error);
    throw error;
  }
}

export async function createProduct(data: Omit<Product, 'id' | 'dateAdded' | 'lastUpdated'>): Promise<Product> {
  try {
    const id = uuidv4();
    const now = new Date().toISOString();

    const newProduct = {
      'Product ID': id,
      'Product Name': data.name,
      'Category': data.category,
      'Barcode': data.barcode,
      'Quantity': data.quantity,
      'Cost Price': data.costPrice,
      'Selling Price': data.sellingPrice,
      'Supplier': data.supplier,
      'Reorder Level': data.reorderLevel,
      'Expiry Date': data.expiryDate || '',
      'Date Added': now,
      'Last Updated': now,
    };

    await addRow(SHEET_NAME, newProduct);
    return formatProduct(newProduct);
  } catch (error) {
    logger.error('Error creating product:', error);
    throw error;
  }
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['Product ID'] === id);

    if (index === -1) {
      throw new Error('Product not found');
    }

    const updatedRow = {
      ...rows[index],
      ...(updates.name && { 'Product Name': updates.name }),
      ...(updates.category && { 'Category': updates.category }),
      ...(updates.barcode && { 'Barcode': updates.barcode }),
      ...(updates.costPrice !== undefined && { 'Cost Price': updates.costPrice }),
      ...(updates.sellingPrice !== undefined && { 'Selling Price': updates.sellingPrice }),
      ...(updates.supplier && { 'Supplier': updates.supplier }),
      ...(updates.reorderLevel !== undefined && { 'Reorder Level': updates.reorderLevel }),
      ...(updates.expiryDate && { 'Expiry Date': updates.expiryDate }),
      'Last Updated': new Date().toISOString(),
    };

    await updateRow(SHEET_NAME, index, updatedRow);
    return formatProduct(updatedRow);
  } catch (error) {
    logger.error('Error updating product:', error);
    throw error;
  }
}

export async function updateProductQuantity(id: string, quantity: number): Promise<Product> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['Product ID'] === id);

    if (index === -1) {
      throw new Error('Product not found');
    }

    const updatedRow = {
      ...rows[index],
      'Quantity': quantity,
      'Last Updated': new Date().toISOString(),
    };

    await updateRow(SHEET_NAME, index, updatedRow);
    return formatProduct(updatedRow);
  } catch (error) {
    logger.error('Error updating product quantity:', error);
    throw error;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['Product ID'] === id);

    if (index === -1) {
      throw new Error('Product not found');
    }

    await deleteRow(SHEET_NAME, index);
  } catch (error) {
    logger.error('Error deleting product:', error);
    throw error;
  }
}

export async function searchProducts(query: string): Promise<Product[]> {
  try {
    const products = await getAllProducts();
    const lowerQuery = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.barcode.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    logger.error('Error searching products:', error);
    throw error;
  }
}

export async function filterByCategory(category: string): Promise<Product[]> {
  try {
    const products = await getAllProducts();
    return products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  } catch (error) {
    logger.error('Error filtering products:', error);
    throw error;
  }
}

export async function getLowStockProducts(): Promise<Product[]> {
  try {
    const products = await getAllProducts();
    return products.filter((p) => p.quantity <= p.reorderLevel);
  } catch (error) {
    logger.error('Error getting low stock products:', error);
    throw error;
  }
}

function formatProduct(row: any): Product {
  return {
    id: row['Product ID'],
    name: row['Product Name'],
    category: row['Category'],
    barcode: row['Barcode'],
    quantity: parseInt(row['Quantity']) || 0,
    costPrice: parseFloat(row['Cost Price']) || 0,
    sellingPrice: parseFloat(row['Selling Price']) || 0,
    supplier: row['Supplier'],
    reorderLevel: parseInt(row['Reorder Level']) || 0,
    expiryDate: row['Expiry Date'],
    dateAdded: row['Date Added'],
    lastUpdated: row['Last Updated'],
  };
}
