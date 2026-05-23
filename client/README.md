# Frontend Setup Guide

## Environment Configuration

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Features

### Dashboard
- Real-time analytics and KPIs
- Sales overview
- Low stock alerts
- Profit summary
- Top-selling products

### Products
- View all products
- Add/Edit/Delete products
- Search by name or barcode
- Filter by category
- Low stock indicators

### Sales
- Record sales transactions
- Automatic inventory reduction
- Sales analytics
- Date range filtering
- Export sales data

### Purchases
- Record purchase orders
- Supplier linking
- Automatic inventory increase
- Purchase history
- Cost tracking

### Suppliers
- Manage supplier information
- Contact details
- Products supplied
- Supplier search

### User Management (Admin Only)
- View all users
- Create new users
- Update user roles
- Delete users

## Authentication

The app uses JWT tokens stored in localStorage. Sessions persist across page refreshes.

### Demo Credentials
```
Email: admin@inventory.com
Password: Admin@123456
```

## State Management

Uses Zustand for state management:

- **useAuthStore** - Authentication and user data
- **useUIStore** - UI state (sidebar, dark mode)

## Components

### UI Components
- `Button` - Customizable button with variants
- `Card` - Container component
- `Input` - Form input with label and validation
- `Select` - Dropdown select
- `Badge` - Status badges
- `Modal` - Dialog component
- `Toast` - Notification component
- `DataTable` - Reusable table component

### Layout Components
- `Sidebar` - Navigation sidebar with role-based menu
- `Navbar` - Top navigation bar
- `MainLayout` - Main layout wrapper

### Dashboard Components
- `DashboardCard` - KPI card with animations
- `DataTable` - Advanced table with pagination
- `SimpleChart` - Basic bar chart

## Styling

- **Tailwind CSS** for utility styles
- **Framer Motion** for animations
- Custom CSS in `src/index.css`

## Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

### Deployment Options

#### Vercel
```bash
vercel deploy dist
```

#### Netlify
```bash
netlify deploy --prod --dir=dist
```

#### Traditional Server
Copy the `dist` folder contents to your web server's public directory.

## Performance Tips

- Use lazy loading for routes
- Implement pagination for large datasets
- Debounce search inputs
- Use React.memo for expensive components
- Enable code splitting

## Troubleshooting

### API Connection Issues

**Error: "Failed to fetch"**
- Ensure the backend server is running on port 5000
- Check VITE_API_URL is correct
- Verify CORS is enabled on the backend

### Authentication Issues

**Error: "Not authenticated"**
- Clear localStorage and login again
- Check that the token hasn't expired
- Verify JWT_SECRET matches on backend

**Error: "Insufficient permissions"**
- Check your user role
- Ensure you have the required permissions for this action
- Contact an admin to upgrade your role

### Styling Issues

**Tailwind not loading**
- Run `npm install` to ensure all dependencies are installed
- Check that postcss.config.js and tailwind.config.js exist
- Restart the dev server

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- High contrast mode support

## Code Style

- TypeScript for type safety
- ESLint configuration included
- Follow the component structure in `src/components`
- Use custom hooks from `src/hooks`
