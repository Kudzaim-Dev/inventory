# Inventory Management System - Implementation Guide

This document provides a comprehensive guide to implementing and deploying the Inventory Management System.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Google Sheets Setup](#google-sheets-setup)
3. [Backend Configuration](#backend-configuration)
4. [Frontend Configuration](#frontend-configuration)
5. [Running the Application](#running-the-application)
6. [API Integration](#api-integration)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

## Quick Start

### Prerequisites
- Node.js 18+ (Download from [nodejs.org](https://nodejs.org/))
- npm or yarn package manager
- Google Cloud Account
- Google Sheets (create a free account if needed)

### Initial Setup (5 minutes)

1. **Install Dependencies**
   ```bash
   cd Inventory
   npm install
   npm install -w server
   npm install -w client
   ```

2. **Configure Google Sheets** (See [Google Sheets Setup](#google-sheets-setup))

3. **Set Environment Variables**
   - Copy `server/.env.example` to `server/.env`
   - Fill in your Google credentials
   - Update CORS_ORIGIN if needed

4. **Start Development Servers**
   ```bash
   npm run dev
   ```

   This opens:
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000

5. **Login**
   - Email: `admin@inventory.com`
   - Password: `Admin@123456`

## Google Sheets Setup

### Step 1: Create Google Cloud Project

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Click the project selector at the top
3. Click "NEW PROJECT"
4. Name it "Inventory Management System"
5. Click "CREATE"
6. Wait for the project to be created

### Step 2: Enable Google Sheets API

1. In the Google Cloud Console, search for "Google Sheets API"
2. Click on it and select "ENABLE"
3. Search for "Google Drive API"
4. Click on it and select "ENABLE"

### Step 3: Create Service Account

1. Go to **APIs & Services** > **Credentials**
2. Click **+ CREATE CREDENTIALS** > **Service Account**
3. Fill in:
   - Service account name: `inventory-system`
   - Service account ID: (auto-filled)
   - Description: "Service account for Inventory Management System"
4. Click **CREATE AND CONTINUE**
5. Grant these roles:
   - Editor
6. Click **CONTINUE** then **DONE**

### Step 4: Create Service Account Key

1. Click the service account you just created
2. Go to the **KEYS** tab
3. Click **ADD KEY** > **Create new key**
4. Choose **JSON**
5. Click **CREATE**
6. The JSON file downloads automatically

### Step 5: Extract Credentials

Open the downloaded JSON file and copy:

```json
{
  "type": "service_account",
  "project_id": "...",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "inventory-system@your-project.iam.gserviceaccount.com",
  ...
}
```

You need:
- `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL` in `.env`
- `private_key` → `GOOGLE_PRIVATE_KEY` in `.env` (keep as-is with \n)

### Step 6: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Click **+ Blank** to create a new sheet
3. Name it "Inventory Database"
4. Share the sheet:
   - Click **Share** button
   - Paste your `client_email` from the JSON
   - Give it **Editor** access
   - Click **Share**
5. Copy the Sheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit
   ```

## Backend Configuration

### 1. Create Environment File

Create `server/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=change_this_to_a_random_string_12345
JWT_EXPIRY=7d

# Google Sheets
GOOGLE_SHEETS_ID=your_sheet_id_from_step_6
GOOGLE_SERVICE_ACCOUNT_EMAIL=inventory-system@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nCopy_the_entire_private_key_here\n-----END PRIVATE KEY-----\n

# CORS
CORS_ORIGIN=http://localhost:3000

# Admin
ADMIN_EMAIL=admin@inventory.com
ADMIN_PASSWORD=Admin@123456
```

### 2. Important: Format Private Key

If your private key looks like this:
```
"private_key": "-----BEGIN PRIVATE KEY-----\nMII...\n-----END PRIVATE KEY-----\n"
```

In `.env`, paste it exactly as shown (the `\n` are already part of the string).

### 3. Verify Setup

```bash
cd server
npm run build
```

This will check for TypeScript errors.

## Frontend Configuration

### 1. Create Environment File

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Verify Installation

```bash
cd client
npm run build
```

This will create an optimized build in `dist/`.

## Running the Application

### Development Mode (Recommended)

From the root directory:

```bash
npm run dev
```

This starts both servers:
- **Backend**: http://localhost:5000 (Express API)
- **Frontend**: http://localhost:3000 (React App)

### Check Backend Health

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

### Testing Login

1. Open http://localhost:3000
2. Login with:
   - Email: `admin@inventory.com`
   - Password: `Admin@123456`

If successful, you'll see the Dashboard.

## API Integration

### Authentication Flow

1. **Register/Login**
   ```bash
   POST /api/auth/login
   {
     "email": "admin@inventory.com",
     "password": "Admin@123456"
   }
   ```

2. **Response**
   ```json
   {
     "token": "eyJhbGciOiJIUzI1NiIs...",
     "user": {
       "id": "uuid",
       "email": "admin@inventory.com",
       "role": "admin"
     }
   }
   ```

3. **Use Token**
   Add to all subsequent requests:
   ```
   Authorization: Bearer {token}
   ```

### Example API Calls

**Get All Products**
```bash
curl -H "Authorization: Bearer {token}" \
  http://localhost:5000/api/products
```

**Create Product**
```bash
curl -X POST \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Name",
    "category": "Electronics",
    "barcode": "BC123456789",
    "quantity": 100,
    "costPrice": 50,
    "sellingPrice": 100,
    "supplier": "Supplier Name",
    "reorderLevel": 20
  }' \
  http://localhost:5000/api/products
```

## Deployment

### Backend Deployment (Heroku Example)

1. **Prepare for Deployment**
   ```bash
   npm run build -w server
   ```

2. **Create Procfile** in `server/` directory:
   ```
   web: npm start
   ```

3. **Deploy to Heroku**
   ```bash
   heroku create your-app-name
   heroku config:set GOOGLE_SHEETS_ID=...
   heroku config:set GOOGLE_SERVICE_ACCOUNT_EMAIL=...
   heroku config:set GOOGLE_PRIVATE_KEY=...
   git push heroku main
   ```

### Frontend Deployment (Vercel/Netlify Example)

1. **Build Frontend**
   ```bash
   npm run build -w client
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel --prod --cwd=client
   ```

3. **Update Frontend .env**
   ```env
   VITE_API_URL=https://your-backend-url.com/api
   ```

## Troubleshooting

### Issue: "Failed to initialize Google Sheets"

**Solution:**
1. Check the private key in `.env` has `\n` characters
2. Verify the sheet is shared with the service account email
3. Ensure Google Sheets API is enabled
4. Check GOOGLE_SHEETS_ID is correct

### Issue: "CORS error"

**Solution:**
- Update `CORS_ORIGIN` in `.env` to match your frontend URL
- Restart the backend server

### Issue: "Cannot find module 'google-spreadsheet'"

**Solution:**
```bash
cd server
npm install
npm run dev
```

### Issue: Login fails with "Invalid credentials"

**Solution:**
1. Check if backend is running (`http://localhost:5000/health`)
2. Verify ADMIN_EMAIL and ADMIN_PASSWORD in `.env`
3. Check that Users sheet exists in Google Sheets
4. Clear browser localStorage and try again

### Issue: Products not showing up

**Solution:**
1. Check that Google Sheets is accessible
2. Verify Products sheet exists
3. Check network tab in DevTools for API errors
4. Restart backend server

## Database Schema

Your Google Sheet will have these tabs:

1. **Users** - User accounts and roles
2. **Products** - Inventory items
3. **Suppliers** - Supplier information
4. **Sales** - Transaction records
5. **Purchases** - Purchase orders
6. **Stock History** - Inventory changes

All sheets are created automatically on first run.

## Next Steps

1. ✅ Complete initial setup
2. ✅ Add your first product
3. ✅ Add suppliers
4. ✅ Record a purchase
5. ✅ Record a sale
6. ✅ Check analytics dashboard
7. ✅ Configure for production
8. ✅ Deploy to your server

## Support Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Tailwind CSS](https://tailwindcss.com/)

## Success Indicators

✅ Backend running on port 5000
✅ Frontend running on port 3000
✅ Can login with default credentials
✅ Dashboard loads with sample data
✅ Can create products
✅ Can record sales/purchases
✅ Google Sheets updates in real-time

Congratulations! Your Inventory Management System is ready to use! 🎉
