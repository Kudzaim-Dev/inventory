# Backend Setup Guide

## Environment Configuration

### Required Environment Variables

Create a `.env` file in the server directory with the following:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-key-change-in-production-12345
JWT_EXPIRY=7d

# Google Sheets Configuration
GOOGLE_SHEETS_ID=your_google_sheet_id_here
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Admin Credentials (for initial setup)
ADMIN_EMAIL=admin@inventory.com
ADMIN_PASSWORD=Admin@123456
```

## Google Sheets Setup

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the Google Sheets API
4. Enable the Google Drive API

### Step 2: Create Service Account

1. In Google Cloud Console, go to **Credentials**
2. Click **Create Credentials** > **Service Account**
3. Fill in the service account details
4. Click **Create and Continue**
5. Grant **Editor** role
6. Continue and finish

### Step 3: Generate Service Account Key

1. Go to the Service Account you just created
2. Click the **Keys** tab
3. Click **Add Key** > **Create new key**
4. Choose **JSON** format
5. Download the JSON file

### Step 4: Extract Credentials

From the downloaded JSON file, extract:
- `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `private_key` → `GOOGLE_PRIVATE_KEY` (keep the newlines as `\n`)

### Step 5: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Copy the sheet ID from the URL: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`
4. Set `GOOGLE_SHEETS_ID` to this value
5. Share the sheet with your service account email

## Database Schema

The system automatically creates the following sheets:

### Users Sheet
```
User ID | Full Name | Email | Password Hash | Role | Last Login | Created At
```

### Products Sheet
```
Product ID | Product Name | Category | Barcode | Quantity | Cost Price | Selling Price | 
Supplier | Reorder Level | Expiry Date | Date Added | Last Updated
```

### Suppliers Sheet
```
Supplier ID | Supplier Name | Phone | Email | Address | Products Supplied | Created At
```

### Sales Sheet
```
Sale ID | Product ID | Quantity Sold | Total Price | Sold By | Date
```

### Purchases Sheet
```
Purchase ID | Product ID | Quantity Purchased | Supplier | Cost | Date
```

### Stock History Sheet
```
History ID | Product ID | Type | Quantity | Reason | Date | Created By
```

## Starting the Server

### Development

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Production Build

```bash
npm run build
npm start
```

## API Documentation

See [API Endpoints](./API.md) for detailed endpoint documentation.

## Troubleshooting

### Google Sheets Connection Issues

**Error: "Failed to initialize Google Sheets"**
- Check that the service account JSON key is valid
- Ensure the private key has proper newline characters (`\n`)
- Verify the Google Sheets API is enabled in Google Cloud Console
- Confirm the sheet is shared with the service account email

**Error: "Sheet not found"**
- Ensure the sheet ID is correct
- Verify the sheet exists and is accessible
- Check that the service account has editor access

### Authentication Issues

**Error: "Invalid credentials"**
- Ensure the user exists in the Users sheet
- Verify the password is correct
- Check that the user's role is set

**Error: "Invalid token"**
- Token may have expired
- Check that JWT_SECRET matches between requests
- Ensure Bearer token format in Authorization header

## Health Check

Test the server health:

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```
