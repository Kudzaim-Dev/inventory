import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { DashboardCard, DataTable } from '../components/dashboard/DashboardComponents.js';
import { dashboardService } from '../services/index.js';
import { DashboardData, Sale } from '../types/index.js';
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { BarChart3, Package, TrendingUp, AlertTriangle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await dashboardService.getDashboard();
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading || !data) {
    return <MainLayout title="Dashboard"><div>Loading...</div></MainLayout>;
  }

  const { summary, lowStockProducts, recentSales, topSellingProducts } = data;

  return (
    <MainLayout title="Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <DashboardCard
          title="Total Products"
          value={summary.totalProducts}
          icon={<Package size={32} />}
          trend={{ value: 12, direction: 'up' }}
        />
        <DashboardCard
          title="Low Stock Items"
          value={summary.lowStockCount}
          icon={<AlertTriangle size={32} />}
          trend={{ value: 5, direction: 'down' }}
        />
        <DashboardCard
          title="Total Sales"
          value={formatCurrency(summary.totalSalesAmount)}
          icon={<TrendingUp size={32} />}
          trend={{ value: 18, direction: 'up' }}
        />
        <DashboardCard
          title="Monthly Revenue"
          value={formatCurrency(summary.monthlyRevenue)}
          icon={<BarChart3 size={32} />}
          trend={{ value: 25, direction: 'up' }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold mb-4">Recent Sales</h2>
          <div className="overflow-x-auto">
            <DataTable
              columns={[
                { key: 'date', label: 'Date', render: (val) => formatDate(val) },
                { key: 'quantitySold', label: 'Qty' },
                { key: 'totalPrice', label: 'Total', render: (val) => formatCurrency(val) },
                { key: 'soldBy', label: 'By' },
              ]}
              data={recentSales}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold mb-4">Profit Summary</h2>
          <div className="space-y-4">
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Total Profit</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(summary.profit)}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-500">Profit Margin</p>
              <p className="text-2xl font-bold">{summary.profitMargin}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold mb-4">Low Stock Items</h2>
          <div className="overflow-x-auto">
            <DataTable
              columns={[
                { key: 'name', label: 'Product' },
                { key: 'quantity', label: 'Qty' },
                { key: 'reorderLevel', label: 'Reorder' },
              ]}
              data={lowStockProducts}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold mb-4">Top Selling Products</h2>
          <div className="space-y-3">
            {topSellingProducts.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <div>
                  <p className="font-medium">{item.product?.name || 'Unknown'}</p>
                  <p className="text-sm text-gray-500">{item.quantity} units sold</p>
                </div>
                <span className="text-lg font-bold text-blue-600">#{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
