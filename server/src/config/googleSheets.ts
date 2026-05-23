import { GoogleSpreadsheet, GoogleSpreadsheetWorksheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import dotenv from 'dotenv';

dotenv.config();

// Standard self-contained logger block to guarantee an error-free build
const logger = {
  info: (message: string, ...args: any[]) => console.log(`\x1b[32m[INFO]\x1b[0m ${message}`, ...args),
  error: (message: string, ...args: any[]) => console.error(`\x1b[31m[ERROR]\x1b[0m ${message}`, ...args)
};

let doc: GoogleSpreadsheet | null = null;
let worksheets: { [key: string]: GoogleSpreadsheetWorksheet } = {};

const defaultHeaders: Record<string, string[]> = {
  Users: ['User ID', 'Full Name', 'Email', 'Password Hash', 'Role', 'Last Login', 'Created At'],
  Products: ['Product ID', 'Product Name', 'Category', 'Barcode', 'Quantity', 'Cost Price', 'Selling Price', 'Supplier', 'Reorder Level', 'Expiry Date', 'Date Added', 'Last Updated'],
  Suppliers: ['Supplier ID', 'Supplier Name', 'Phone', 'Email', 'Address', 'Products Supplied', 'Created At'],
  Sales: ['Sale ID', 'Product ID', 'Quantity Sold', 'Total Price', 'Sold By', 'Date'],
  Purchases: ['Purchase ID', 'Product ID', 'Quantity Purchased', 'Supplier', 'Cost', 'Date'],
  'Stock History': ['History ID', 'Product ID', 'Type', 'Quantity', 'Reason', 'Date', 'Created By'],
};

async function ensureSheetHeaders(sheet: GoogleSpreadsheetWorksheet, title: string) {
  await sheet.loadHeaderRow();

  if (!sheet.headerValues || sheet.headerValues.every((value) => !value || value.toString().trim() === '')) {
    const headers = defaultHeaders[title];
    if (headers && headers.length) {
      await sheet.setHeaderRow(headers);
      await sheet.loadHeaderRow();
    }
  }
}

// Initialize Google Sheets
export async function initializeGoogleSheets() {
  try {
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const sheetId = process.env.GOOGLE_SHEETS_ID;

    if (!serviceAccountEmail || !privateKey || !sheetId) {
      throw new Error('Missing Google Sheets configuration');
    }

    const jwt = new JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const currentDoc = new GoogleSpreadsheet(sheetId, jwt);
    await currentDoc.loadInfo();

    logger.info('Google Sheets initialized successfully');
    doc = currentDoc;
    return currentDoc;
  } catch (error) {
    logger.error('Failed to initialize Google Sheets:', error);
    throw error;
  }
}

// Get document instance
export async function getGoogleDoc(): Promise<GoogleSpreadsheet> {
  if (!doc) {
    doc = await initializeGoogleSheets();
  }
  return doc;
}

// Get or create worksheet
export async function getWorksheet(title: string): Promise<GoogleSpreadsheetWorksheet> {
  if (worksheets[title]) {
    return worksheets[title];
  }

  const document = await getGoogleDoc();
  let sheet = document.sheetsByTitle[title];

  if (!sheet) {
    const headers = defaultHeaders[title] || [];
    sheet = await document.addSheet({ title, headerValues: headers });
  }

  worksheets[title] = sheet;
  return sheet;
}

// Get all rows from a worksheet
export async function getRows(sheetTitle: string): Promise<any[]> {
  try {
    const sheet = await getWorksheet(sheetTitle);
    await ensureSheetHeaders(sheet, sheetTitle);
    const rows = await sheet.getRows();
    return rows.map((row) => row.toObject());
  } catch (error) {
    logger.error(`Failed to get rows from ${sheetTitle}:`, error);
    throw error;
  }
}

// Add a row to a worksheet
export async function addRow(sheetTitle: string, data: any): Promise<any> {
  try {
    const sheet = await getWorksheet(sheetTitle);
    await sheet.loadHeaderRow();

    if (!sheet.headerValues || sheet.headerValues.length === 0) {
      await sheet.setHeaderRow(Object.keys(data));
    }

    const newRow = await sheet.addRows([data]);
    return newRow[0].toObject();
  } catch (error) {
    logger.error(`Failed to add row to ${sheetTitle}:`, error);
    throw error;
  }
}

// Update a row in a worksheet
export async function updateRow(sheetTitle: string, rowIndex: number, data: any): Promise<any> {
  try {
    const sheet = await getWorksheet(sheetTitle);
    await sheet.loadHeaderRow();
    const rows = await sheet.getRows();

    if (rowIndex < 0 || rowIndex >= rows.length) {
      throw new Error('Row index out of bounds');
    }

    const row = rows[rowIndex];
    Object.assign(row, data);
    await row.save();

    return row.toObject();
  } catch (error) {
    logger.error(`Failed to update row in ${sheetTitle}:`, error);
    throw error;
  }
}

// Delete a row from a worksheet
export async function deleteRow(sheetTitle: string, rowIndex: number): Promise<void> {
  try {
    const sheet = await getWorksheet(sheetTitle);
    await sheet.loadHeaderRow();
    const rows = await sheet.getRows();

    if (rowIndex < 0 || rowIndex >= rows.length) {
      throw new Error('Row index out of bounds');
    }

    await rows[rowIndex].delete();
  } catch (error) {
    logger.error(`Failed to delete row from ${sheetTitle}:`, error);
    throw error;
  }
}

// Setup initial sheets if they don't exist
export async function setupInitialSheets() {
  try {
    const documentInstance = await getGoogleDoc();

    const sheetConfigs = [
      {
        title: 'Users',
        headers: ['User ID', 'Full Name', 'Email', 'Password Hash', 'Role', 'Last Login', 'Created At'],
      },
      {
        title: 'Products',
        headers: ['Product ID', 'Product Name', 'Category', 'Barcode', 'Quantity', 'Cost Price', 'Selling Price', 'Supplier', 'Reorder Level', 'Expiry Date', 'Date Added', 'Last Updated'],
      },
      {
        title: 'Suppliers',
        headers: ['Supplier ID', 'Supplier Name', 'Phone', 'Email', 'Address', 'Products Supplied', 'Created At'],
      },
      {
        title: 'Sales',
        headers: ['Sale ID', 'Product ID', 'Quantity Sold', 'Total Price', 'Sold By', 'Date'],
      },
      {
        title: 'Purchases',
        headers: ['Purchase ID', 'Product ID', 'Quantity Purchased', 'Supplier', 'Cost', 'Date'],
      },
      {
        title: 'Stock History',
        headers: ['History ID', 'Product ID', 'Type', 'Quantity', 'Reason', 'Date', 'Created By'],
      },
    ];

    for (const config of sheetConfigs) {
      if (!documentInstance.sheetsByTitle[config.title]) {
        const sheet = await documentInstance.addSheet({ title: config.title, headerValues: config.headers });
        worksheets[config.title] = sheet;
        logger.info(`Created sheet: ${config.title}`);
      }
    }
  } catch (error) {
    logger.error('Failed to setup initial sheets:', error);
    throw error;
  }
}