# Inventory Management System

A full-stack, modern Inventory Management System built with React, TypeScript, Node.js, and Google Sheets as the primary database.

## Features

### 🎯 Core Features
- **Dashboard** - Real-time analytics and KPIs
- **Product Management** - CRUD operations with barcode support
- **Sales Management** - Record sales with automatic stock reduction
- **Purchase Management** - Track purchases with supplier linking
- **Supplier Management** - Manage supplier information
- **Role-Based Access Control** - Admin, Manager, and Staff roles
- **User Management** - Create and manage users
- **Reports & Analytics** - Generate reports with PDF export

### 🔐 Security
- JWT-based authentication
- bcrypt password hashing
- Role-based authorization
- Protected API endpoints

### 🎨 UI/UX
- Modern glassmorphic design
- Responsive layout (mobile, tablet, desktop)
- Dark/Light mode support
- Smooth animations with Framer Motion
- Real-time data updates

### 📊 Analytics
- Sales analytics with date range filtering
- Inventory valuation
- Low stock alerts
- Profit margin calculations
- Top-selling products tracking

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Vite** for bundling

### Backend
- **Node.js** with Express
- **Google Sheets API** as database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **TypeScript** for type safety

### Database
- **Google Sheets** with dedicated tabs for:
  - Users
  - Products
  - Suppliers
  - Sales
  - Purchases
  - Stock History

## Project Structure

```
inventory-management-system/
├── server/                          # Backend
│   ├── src/
│   │   ├── config/                 # Google Sheets configuration
│   │   ├── controllers/            # Route controllers
│   │   ├── middleware/             # Auth & error handling
│   │   ├── routes/                 # API routes
│   │   ├── services/               # Business logic
│   │   ├── types/                  # TypeScript types
│   │   ├── utils/                  # Helper functions
│   │   └── index.ts               # Express app entry
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── client/                          # Frontend
│   ├── src/
│   │   ├── components/             # React components
│   │   ├── pages/                  # Page components
│   │   ├── services/               # API client
│   │   ├── store/                  # Zustand stores
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── types/                  # TypeScript types
│   │   ├── utils/                  # Helper functions
│   │   ├── layouts/                # Layout components
│   │   ├── App.tsx                # Main app component
│   │   └── main.tsx               # Entry point
│   ├── public/                     # Static assets
│   ├── index.html
│   ├── package.json
│   └── tsconfig.json
│
├── package.json                     # Root workspace
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Google Cloud Project with Sheets API enabled
- Google Service Account credentials

### 1. Google Sheets Setup

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable Google Sheets API

2. **Create Service Account**
   - Go to Credentials → Create Credentials → Service Account
   - Generate JSON key
   - Copy the email and private key

3. **Create Google Sheet**
   - Create a new Google Sheet
   - Share it with the service account email
   - Copy the Sheet ID from the URL

### 2. Environment Setup

#### Server (.env)
```bash
# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRY=7d

# Google Sheets
GOOGLE_SHEETS_ID=your_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n

# CORS
CORS_ORIGIN=http://localhost:3000

# Admin Credentials
ADMIN_EMAIL=admin@inventory.com
ADMIN_PASSWORD=Admin@123456
```

#### Client (.env)
```bash
VITE_API_URL=http://localhost:5000/api
```

### 3. Installation

```bash
# Install root dependencies
npm install

# Install server dependencies
npm install -w server

# Install client dependencies
npm install -w client
```

### 4. Initialize Google Sheets

The backend will automatically create the required sheets on first run:
- Users
- Products
- Suppliers
- Sales
- Purchases
- Stock History

### 5. Start Development Servers

```bash
# Start both server and client (from root)
npm run dev

# Or individually:
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
cd client && npm run dev
```

Access the application at `http://localhost:3000`

## Default Credentials

```
Email: admin@inventory.com
Password: Admin@123456
Role: Admin
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID
- `GET /products/search?query=...` - Search products
- `GET /products/category?category=...` - Filter by category
- `GET /products/low-stock` - Get low stock items
- `POST /products` - Create product (Manager/Admin)
- `PUT /products/:id` - Update product (Manager/Admin)
- `DELETE /products/:id` - Delete product (Admin)

### Sales
- `GET /sales` - Get all sales
- `GET /sales/date-range?startDate=...&endDate=...` - Get sales by date range
- `POST /sales` - Create sale (Staff/Manager/Admin)
- `GET /sales/total` - Get total sales

### Purchases
- `GET /purchases` - Get all purchases
- `GET /purchases/date-range?startDate=...&endDate=...` - Get purchases by date
- `POST /purchases` - Create purchase (Manager/Admin)
- `GET /purchases/total` - Get total purchases

### Suppliers
- `GET /suppliers` - Get all suppliers
- `GET /suppliers/:id` - Get supplier by ID
- `GET /suppliers/search?query=...` - Search suppliers
- `POST /suppliers` - Create supplier (Manager/Admin)
- `PUT /suppliers/:id` - Update supplier (Manager/Admin)
- `DELETE /suppliers/:id` - Delete supplier (Admin)

### Dashboard
- `GET /dashboard` - Get dashboard data
- `GET /dashboard/sales-analytics` - Get sales analytics
- `GET /dashboard/inventory-valuation` - Get inventory valuation

### Users
- `GET /users` - Get all users (Admin)
- `PUT /users/:id` - Update user (Admin)
- `DELETE /users/:id` - Delete user (Admin)

## Role-Based Permissions

### Admin
- Manage all users
- Manage products, suppliers, purchases, sales
- View all reports
- Delete any record
- Full system access

### Manager
- Manage products
- Manage suppliers
- Manage purchases
- View and create sales
- View reports

### Staff
- Create sales
- View products
- View inventory

## Building for Production

```bash
# Build both applications
npm run build

# Or individually:
npm run build -w server
npm run build -w client
```

### Backend Deployment
```bash
cd server
npm run build
npm start
```

### Frontend Deployment
```bash
cd client
npm run build
# Deploy the dist folder to a static hosting service
```

## Performance Optimizations

- ✅ Lazy loading for pages
- ✅ Debounced search
- ✅ Cached API responses
- ✅ Optimized re-renders with Zustand
- ✅ Virtual scrolling for large tables
- ✅ Image optimization
- ✅ Bundle size optimization with Vite

## Error Handling

- Comprehensive error messages
- Try-catch blocks in all async operations
- Error boundaries in React
- User-friendly error notifications
- Server-side validation

## Future Enhancements

- [ ] Barcode scanner integration
- [ ] QR code generation
- [ ] Email notifications
- [ ] Automated reorder suggestions
- [ ] AI sales prediction
- [ ] Multi-branch support
- [ ] Mobile app with React Native
- [ ] Offline caching with service workers
- [ ] Advanced reporting with custom date ranges
- [ ] Product image upload and storage
- [ ] Bulk CSV import/export
- [ ] Email invoice generation

## Troubleshooting

### Google Sheets API Errors
- Ensure the service account email is shared with the Google Sheet
- Verify the private key is properly formatted with newlines
- Check that the Sheets API is enabled in Google Cloud Console

### Authentication Issues
- Clear browser localStorage and try again
- Ensure JWT_SECRET is set correctly
- Check token expiry time

### CORS Errors
- Verify CORS_ORIGIN matches your frontend URL
- Check server is running on the correct port

## Support

For issues and questions, please refer to the documentation or create an issue in the repository.

## License

ISC - All rights reserved by Daybreak Enterprise

## Author

Daybreak Enterprise
