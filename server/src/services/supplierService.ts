import { v4 as uuidv4 } from 'uuid';
import { getRows, addRow, updateRow, deleteRow } from '../config/googleSheets.js';
import { Supplier } from '../types/index.js';
import { logger } from '../utils/logger.js';

const SHEET_NAME = 'Suppliers';

export async function getAllSuppliers(): Promise<Supplier[]> {
  try {
    const rows = await getRows(SHEET_NAME);
    return rows.map(formatSupplier);
  } catch (error) {
    logger.error('Error getting suppliers:', error);
    throw error;
  }
}

export async function getSupplierById(id: string): Promise<Supplier | null> {
  try {
    const rows = await getRows(SHEET_NAME);
    const supplier = rows.find((row) => row['Supplier ID'] === id);
    return supplier ? formatSupplier(supplier) : null;
  } catch (error) {
    logger.error('Error getting supplier:', error);
    throw error;
  }
}

export async function createSupplier(data: Omit<Supplier, 'id' | 'createdAt'>): Promise<Supplier> {
  try {
    const id = uuidv4();

    const newSupplier = {
      'Supplier ID': id,
      'Supplier Name': data.name,
      'Phone': data.phone,
      'Email': data.email,
      'Address': data.address,
      'Products Supplied': data.productsSupplied?.join(',') || '',
      'Created At': new Date().toISOString(),
    };

    await addRow(SHEET_NAME, newSupplier);
    return formatSupplier(newSupplier);
  } catch (error) {
    logger.error('Error creating supplier:', error);
    throw error;
  }
}

export async function updateSupplier(id: string, updates: Partial<Supplier>): Promise<Supplier> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['Supplier ID'] === id);

    if (index === -1) {
      throw new Error('Supplier not found');
    }

    const updatedRow = {
      ...rows[index],
      ...(updates.name && { 'Supplier Name': updates.name }),
      ...(updates.phone && { 'Phone': updates.phone }),
      ...(updates.email && { 'Email': updates.email }),
      ...(updates.address && { 'Address': updates.address }),
      ...(updates.productsSupplied && { 'Products Supplied': updates.productsSupplied.join(',') }),
    };

    await updateRow(SHEET_NAME, index, updatedRow);
    return formatSupplier(updatedRow);
  } catch (error) {
    logger.error('Error updating supplier:', error);
    throw error;
  }
}

export async function deleteSupplier(id: string): Promise<void> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['Supplier ID'] === id);

    if (index === -1) {
      throw new Error('Supplier not found');
    }

    await deleteRow(SHEET_NAME, index);
  } catch (error) {
    logger.error('Error deleting supplier:', error);
    throw error;
  }
}

export async function searchSuppliers(query: string): Promise<Supplier[]> {
  try {
    const suppliers = await getAllSuppliers();
    const lowerQuery = query.toLowerCase();
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(lowerQuery) ||
        s.email.toLowerCase().includes(lowerQuery) ||
        s.phone.includes(query)
    );
  } catch (error) {
    logger.error('Error searching suppliers:', error);
    throw error;
  }
}

function formatSupplier(row: any): Supplier {
  return {
    id: row['Supplier ID'],
    name: row['Supplier Name'],
    phone: row['Phone'],
    email: row['Email'],
    address: row['Address'],
    productsSupplied: row['Products Supplied'] ? row['Products Supplied'].split(',') : [],
    createdAt: row['Created At'],
  };
}
