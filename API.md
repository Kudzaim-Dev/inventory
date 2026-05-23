# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require JWT token in the Authorization header:

```
Authorization: Bearer {token}
```

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message here"
}
```

## Endpoints

### Authentication

#### Register
- **Endpoint**: `POST /auth/register`
- **Authentication**: No
- **Request Body**:
  ```json
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "role": "staff"
  }
  ```
- **Response** (201):
  ```json
  {
    "message": "User registered successfully",
    "token": "eyJhbGc...",
    "user": {
      "id": "uuid",
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "staff"
    }
  }
  ```

#### Login
- **Endpoint**: `POST /auth/login`
- **Authentication**: No
- **Request Body**:
  ```json
  {
    "email": "admin@inventory.com",
    "password": "Admin@123456"
  }
  ```
- **Response** (200):
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGc...",
    "user": {
      "id": "uuid",
      "email": "admin@inventory.com",
      "role": "admin"
    }
  }
  ```

#### Logout
- **Endpoint**: `POST /auth/logout`
- **Authentication**: Required
- **Response** (200):
  ```json
  {
    "message": "Logout successful"
  }
  ```

### Products

#### Get All Products
- **Endpoint**: `GET /products`
- **Authentication**: Required
- **Response** (200):
  ```json
  [
    {
      "id": "uuid",
      "name": "Product Name",
      "category": "Electronics",
      "barcode": "BC123456789",
      "quantity": 100,
      "costPrice": 50.00,
      "sellingPrice": 100.00,
      "supplier": "Supplier Name",
      "reorderLevel": 20,
      "expiryDate": "2024-12-31",
      "dateAdded": "2024-01-15T10:30:00Z",
      "lastUpdated": "2024-01-15T10:30:00Z"
    }
  ]
  ```

#### Get Product by ID
- **Endpoint**: `GET /products/:id`
- **Authentication**: Required
- **Response** (200): Single product object

#### Create Product
- **Endpoint**: `POST /products`
- **Authentication**: Required (Manager, Admin)
- **Request Body**:
  ```json
  {
    "name": "New Product",
    "category": "Electronics",
    "barcode": "BC987654321",
    "quantity": 50,
    "costPrice": 30.00,
    "sellingPrice": 75.00,
    "supplier": "Supplier Name",
    "reorderLevel": 10,
    "expiryDate": "2025-12-31"
  }
  ```
- **Response** (201): Created product object

#### Update Product
- **Endpoint**: `PUT /products/:id`
- **Authentication**: Required (Manager, Admin)
- **Request Body**: Any subset of product fields
- **Response** (200): Updated product object

#### Delete Product
- **Endpoint**: `DELETE /products/:id`
- **Authentication**: Required (Admin)
- **Response** (200):
  ```json
  {
    "message": "Product deleted successfully"
  }
  ```

#### Search Products
- **Endpoint**: `GET /products/search?query=name`
- **Authentication**: Required
- **Query Parameters**:
  - `query` (required): Search term
- **Response** (200): Array of matching products

#### Filter by Category
- **Endpoint**: `GET /products/category?category=Electronics`
- **Authentication**: Required
- **Query Parameters**:
  - `category` (required): Category name
- **Response** (200): Array of products in category

#### Get Low Stock Products
- **Endpoint**: `GET /products/low-stock`
- **Authentication**: Required
- **Response** (200): Array of low stock products

### Sales

#### Get All Sales
- **Endpoint**: `GET /sales`
- **Authentication**: Required
- **Response** (200): Array of sales

#### Create Sale
- **Endpoint**: `POST /sales`
- **Authentication**: Required (Staff, Manager, Admin)
- **Request Body**:
  ```json
  {
    "productId": "uuid",
    "quantitySold": 5,
    "totalPrice": 500.00,
    "soldBy": "John Doe",
    "date": "2024-01-15T10:30:00Z"
  }
  ```
- **Response** (201): Created sale object

#### Get Sales by Date Range
- **Endpoint**: `GET /sales/date-range?startDate=2024-01-01&endDate=2024-01-31`
- **Authentication**: Required
- **Query Parameters**:
  - `startDate` (required): Start date
  - `endDate` (required): End date
- **Response** (200): Array of sales in date range

#### Get Total Sales
- **Endpoint**: `GET /sales/total?startDate=2024-01-01&endDate=2024-01-31`
- **Authentication**: Required
- **Query Parameters**:
  - `startDate` (optional): Start date
  - `endDate` (optional): End date
- **Response** (200):
  ```json
  {
    "total": 5000.00
  }
  ```

### Purchases

#### Get All Purchases
- **Endpoint**: `GET /purchases`
- **Authentication**: Required
- **Response** (200): Array of purchases

#### Create Purchase
- **Endpoint**: `POST /purchases`
- **Authentication**: Required (Manager, Admin)
- **Request Body**:
  ```json
  {
    "productId": "uuid",
    "quantityPurchased": 100,
    "supplier": "Supplier Name",
    "cost": 3000.00,
    "date": "2024-01-15T10:30:00Z"
  }
  ```
- **Response** (201): Created purchase object

#### Get Purchases by Date Range
- **Endpoint**: `GET /purchases/date-range?startDate=2024-01-01&endDate=2024-01-31`
- **Authentication**: Required
- **Response** (200): Array of purchases in date range

#### Get Total Purchases
- **Endpoint**: `GET /purchases/total?startDate=2024-01-01&endDate=2024-01-31`
- **Authentication**: Required
- **Response** (200):
  ```json
  {
    "total": 10000.00
  }
  ```

### Suppliers

#### Get All Suppliers
- **Endpoint**: `GET /suppliers`
- **Authentication**: Required
- **Response** (200): Array of suppliers

#### Get Supplier by ID
- **Endpoint**: `GET /suppliers/:id`
- **Authentication**: Required
- **Response** (200): Single supplier object

#### Create Supplier
- **Endpoint**: `POST /suppliers`
- **Authentication**: Required (Manager, Admin)
- **Request Body**:
  ```json
  {
    "name": "Supplier Name",
    "phone": "+1-555-0100",
    "email": "supplier@example.com",
    "address": "123 Business Ave",
    "productsSupplied": ["Product 1", "Product 2"]
  }
  ```
- **Response** (201): Created supplier object

#### Update Supplier
- **Endpoint**: `PUT /suppliers/:id`
- **Authentication**: Required (Manager, Admin)
- **Request Body**: Any subset of supplier fields
- **Response** (200): Updated supplier object

#### Delete Supplier
- **Endpoint**: `DELETE /suppliers/:id`
- **Authentication**: Required (Admin)
- **Response** (200): Success message

#### Search Suppliers
- **Endpoint**: `GET /suppliers/search?query=name`
- **Authentication**: Required
- **Query Parameters**:
  - `query` (required): Search term
- **Response** (200): Array of matching suppliers

### Users

#### Get All Users
- **Endpoint**: `GET /users`
- **Authentication**: Required (Admin)
- **Response** (200): Array of users

#### Update User
- **Endpoint**: `PUT /users/:id`
- **Authentication**: Required (Admin)
- **Request Body**:
  ```json
  {
    "fullName": "Updated Name",
    "email": "newemail@example.com",
    "role": "manager"
  }
  ```
- **Response** (200): Updated user object

#### Delete User
- **Endpoint**: `DELETE /users/:id`
- **Authentication**: Required (Admin)
- **Response** (200): Success message

### Dashboard

#### Get Dashboard Data
- **Endpoint**: `GET /dashboard`
- **Authentication**: Required
- **Response** (200):
  ```json
  {
    "summary": {
      "totalProducts": 100,
      "lowStockCount": 5,
      "totalSalesAmount": 50000.00,
      "totalPurchasesAmount": 20000.00,
      "profit": 30000.00,
      "profitMargin": "60.00",
      "monthlyRevenue": 15000.00
    },
    "lowStockProducts": [...],
    "recentSales": [...],
    "topSellingProducts": [...]
  }
  ```

#### Get Sales Analytics
- **Endpoint**: `GET /dashboard/sales-analytics?startDate=2024-01-01&endDate=2024-01-31`
- **Authentication**: Required
- **Response** (200):
  ```json
  {
    "totalSales": 50000.00,
    "totalQuantity": 1000,
    "dailySales": [
      { "date": "2024-01-01", "total": 1000.00 }
    ]
  }
  ```

#### Get Inventory Valuation
- **Endpoint**: `GET /dashboard/inventory-valuation`
- **Authentication**: Required (Manager, Admin)
- **Response** (200):
  ```json
  {
    "products": [
      {
        "id": "uuid",
        "name": "Product Name",
        "quantity": 100,
        "costPrice": 50.00,
        "totalValue": 5000.00
      }
    ],
    "totalValue": 50000.00
  }
  ```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

Google Sheets API has a limit of approximately 300 requests per minute. The system handles rate limiting automatically with retries.

## Testing with cURL

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@inventory.com","password":"Admin@123456"}'

# Get Products (replace TOKEN with your token)
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/products

# Create Product
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{...product data...}'
```

## Response Examples

### Success Response
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Product Name",
  ...
}
```

### Error Response
```json
{
  "error": "Product not found"
}
```

---

For more information, see the main [README](./README.md) or [SETUP](./SETUP.md) guide.
