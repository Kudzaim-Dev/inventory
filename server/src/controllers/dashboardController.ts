import { Response } from 'express';
import * as productService from '../services/productService.js';
import * as salesService from '../services/salesService.js';
import * as purchaseService from '../services/purchaseService.js';
import { AuthRequest } from '../types/index.js';
import { logger } from '../utils/logger.js';

export async function getDashboardData(req: AuthRequest, res: Response): Promise<void> {
  try {
    const products = await productService.getAllProducts();
    const sales = await salesService.getAllSales();
    const purchases = await purchaseService.getAllPurchases();
    const lowStockProducts = await productService.getLowStockProducts();

    // Calculate metrics
    const totalProducts = products.length;
    const totalSalesAmount = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);
    const totalPurchasesAmount = purchases.reduce((sum, purchase) => sum + purchase.cost, 0);
    const profit = totalSalesAmount - totalPurchasesAmount;
    const profitMargin = totalSalesAmount > 0 ? (profit / totalSalesAmount) * 100 : 0;

    // Recent transactions (last 10)
    const recentSales = sales.slice(-10);

    // Top selling products
    const productSalesMap = new Map<string, number>();
    sales.forEach((sale) => {
      const current = productSalesMap.get(sale.productId) || 0;
      productSalesMap.set(sale.productId, current + sale.quantitySold);
    });

    const topSellingProducts = Array.from(productSalesMap.entries())
      .map(([productId, quantity]) => {
        const product = products.find((p) => p.id === productId);
        return { productId, quantity, product };
      })
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // Monthly revenue
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthlyRevenue = sales
      .filter((sale) => new Date(sale.date) >= startOfMonth)
      .reduce((sum, sale) => sum + sale.totalPrice, 0);

    res.json({
      summary: {
        totalProducts,
        lowStockCount: lowStockProducts.length,
        totalSalesAmount,
        totalPurchasesAmount,
        profit,
        profitMargin: profitMargin.toFixed(2),
        monthlyRevenue,
      },
      lowStockProducts,
      recentSales,
      topSellingProducts,
    });
  } catch (error) {
    logger.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
}

export async function getSalesAnalytics(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { startDate, endDate } = req.query;

    const sales = await (startDate && endDate
      ? salesService.getSalesByDate(startDate as string, endDate as string)
      : salesService.getAllSales());

    // Daily sales
    const dailySalesMap = new Map<string, number>();
    sales.forEach((sale) => {
      const date = sale.date.split('T')[0];
      const current = dailySalesMap.get(date) || 0;
      dailySalesMap.set(date, current + sale.totalPrice);
    });

    const dailySales = Array.from(dailySalesMap.entries()).map(([date, total]) => ({
      date,
      total,
    }));

    res.json({
      totalSales: sales.reduce((sum, sale) => sum + sale.totalPrice, 0),
      totalQuantity: sales.reduce((sum, sale) => sum + sale.quantitySold, 0),
      dailySales,
    });
  } catch (error) {
    logger.error('Error fetching sales analytics:', error);
    res.status(500).json({ error: 'Failed to fetch sales analytics' });
  }
}

export async function getInventoryValuation(req: AuthRequest, res: Response): Promise<void> {
  try {
    const products = await productService.getAllProducts();

    const valuation = products.map((product) => ({
      id: product.id,
      name: product.name,
      quantity: product.quantity,
      costPrice: product.costPrice,
      totalValue: product.quantity * product.costPrice,
    }));

    const totalInventoryValue = valuation.reduce((sum, item) => sum + item.totalValue, 0);

    res.json({
      products: valuation,
      totalValue: totalInventoryValue,
    });
  } catch (error) {
    logger.error('Error fetching inventory valuation:', error);
    res.status(500).json({ error: 'Failed to fetch inventory valuation' });
  }
}
