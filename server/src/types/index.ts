export interface User {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'manager' | 'staff';
  lastLogin?: string;
  createdAt?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  barcode: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  supplier: string;
  reorderLevel: number;
  expiryDate?: string;
  dateAdded: string;
  lastUpdated: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  productsSupplied?: string[];
  createdAt?: string;
}

export interface Sale {
  id: string;
  productId: string;
  quantitySold: number;
  totalPrice: number;
  soldBy: string;
  date: string;
}

export interface Purchase {
  id: string;
  productId: string;
  quantityPurchased: number;
  supplier: string;
  cost: number;
  date: string;
}

export interface JWTPayload {
  id: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
}

export interface AuthRequest extends Express.Request {
  user?: JWTPayload;
}
