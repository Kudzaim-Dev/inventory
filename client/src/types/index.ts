export interface User {
  id: string;
  fullName: string;
  email: string;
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

export interface DashboardData {
  summary: {
    totalProducts: number;
    lowStockCount: number;
    totalSalesAmount: number;
    totalPurchasesAmount: number;
    profit: number;
    profitMargin: string;
    monthlyRevenue: number;
  };
  lowStockProducts: Product[];
  recentSales: Sale[];
  topSellingProducts: Array<{ productId: string; quantity: number; product?: Product }>;
}
