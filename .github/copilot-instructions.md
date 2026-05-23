# Inventory Management System - GitHub Copilot Instructions

This file contains custom instructions for working with the Inventory Management System project.

## Project Overview

This is a full-stack inventory management application built with:
- **Backend**: Node.js + Express + TypeScript + Google Sheets API
- **Frontend**: React + TypeScript + Tailwind CSS + Zustand
- **Database**: Google Sheets (no traditional database needed)

## Project Structure Rules

### Backend (`server/`)
- All routes in `src/routes/`
- All controllers in `src/controllers/`
- All services in `src/services/`
- Business logic MUST be in services, not controllers
- Google Sheets operations in `src/config/googleSheets.ts`
- Middleware in `src/middleware/`

### Frontend (`client/`)
- Page components in `src/pages/`
- Reusable components in `src/components/`
- API calls in `src/services/` using Zustand store
- State management with Zustand in `src/store/`
- Custom hooks in `src/hooks/`
- Styling with Tailwind CSS only

## Code Conventions

### TypeScript
- All files must have proper TypeScript types
- Use interfaces for data models
- Export types from `types/index.ts`

### Backend Services
```typescript
// Services should have async CRUD operations
export async function create(data: T): Promise<T>
export async function getById(id: string): Promise<T | null>
export async function getAll(): Promise<T[]>
export async function update(id: string, data: Partial<T>): Promise<T>
export async function delete(id: string): Promise<void>
```

### React Components
- Use functional components with hooks
- Props should be typed
- Extract complex logic to custom hooks
- Use Zustand for global state

### API Calls
- Always use the service layer in `src/services/`
- Handle errors with try-catch
- Never hardcode URLs (use VITE_API_URL)

## Google Sheets Integration

- Never delete sheets, only clear rows
- All row operations go through `config/googleSheets.ts`
- Functions: `getRows()`, `addRow()`, `updateRow()`, `deleteRow()`
- Sheet names are the source of truth (case-sensitive)

## Role-Based Access Control

Three roles implemented:
- **admin** - Full access to everything
- **manager** - Can manage products, suppliers, purchases
- **staff** - Can only create sales

Apply role checks with `authorize()` middleware:
```typescript
router.post('/', authMiddleware, authorize('manager', 'admin'), controller)
```

## Testing Workflow

1. Backend: Run with `npm run dev` from `server/`
2. Frontend: Run with `npm run dev` from `client/`
3. Test API with curl or Postman
4. Test frontend in browser at `http://localhost:3000`

## Environment Variables

### Server (.env)
- `PORT` - Server port (default 5000)
- `JWT_SECRET` - JWT signing key
- `GOOGLE_SHEETS_ID` - Google Sheet ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` - Service account email
- `GOOGLE_PRIVATE_KEY` - Service account private key
- `CORS_ORIGIN` - Frontend URL for CORS

### Client (.env)
- `VITE_API_URL` - Backend API URL

## Common Tasks

### Add a New Endpoint

1. Create service function in `src/services/`
2. Create controller function in `src/controllers/`
3. Add route to `src/routes/`
4. Add API call to `client/src/services/index.ts`
5. Create or update page component to use it

### Add a New Page

1. Create component in `client/src/pages/`
2. Add route to `client/src/App.tsx`
3. Add sidebar menu item in `client/src/components/layout/index.tsx`
4. Create API service calls if needed

### Modify Google Sheets Schema

1. Update sheet headers in `config/googleSheets.ts` setupInitialSheets()
2. Update service formatters
3. Update TypeScript types in `types/index.ts`

## Styling Guidelines

- Use Tailwind CSS utility classes
- Dark mode with `dark:` prefix
- Custom colors in `client/tailwind.config.js`
- Animations with Framer Motion
- Keep components responsive

## Performance Notes

- Google Sheets can have rate limits (~300 requests/minute)
- Consider caching for frequently accessed data
- Use pagination for large result sets
- Debounce search inputs

## Error Handling

- Always return meaningful error messages
- Log errors to console in development
- Show user-friendly toasts for errors
- Implement try-catch in all async operations

## When Adding Features

1. ✅ Add TypeScript types first
2. ✅ Add backend service function
3. ✅ Add API endpoint and route
4. ✅ Add frontend API call
5. ✅ Add React component/page
6. ✅ Add Zustand state if needed
7. ✅ Test end-to-end
8. ✅ Update documentation

## Debugging

- Backend logs go to console
- Frontend DevTools > Network to see API calls
- Check localStorage for auth token
- Verify Google Sheets have the right data

## Deployment Checklist

- [ ] Update JWT_SECRET for production
- [ ] Set NODE_ENV=production
- [ ] Update CORS_ORIGIN to production domain
- [ ] Update VITE_API_URL in frontend .env
- [ ] Test all CRUD operations
- [ ] Run `npm run build` for both
- [ ] Test with production build
- [ ] Deploy backend first, then frontend
- [ ] Verify Google Sheets access from production server

## Key Files to Know

- `server/src/index.ts` - Express app entry point
- `server/src/config/googleSheets.ts` - Google Sheets wrapper
- `server/src/middleware/auth.ts` - JWT verification
- `client/src/App.tsx` - React routing
- `client/src/store/index.ts` - Zustand stores
- `client/src/services/index.ts` - API client
- `client/src/layouts/MainLayout.tsx` - Main layout

---

**Last Updated**: January 2024
**Project**: Inventory Management System
**By**: Daybreak Enterprise
