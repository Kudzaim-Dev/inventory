import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { Button, Input, Card, Modal } from '../components/ui/index.js';
import { DataTable } from '../components/dashboard/DashboardComponents.js';
import { salesService, productService } from '../services/index.js';
import { Sale, Product } from '../types/index.js';
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { Plus, Download } from 'lucide-react';

export const Sales: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    quantitySold: 0,
    totalPrice: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [salesRes, productsRes] = await Promise.all([
        salesService.getAll(),
        productService.getAll(),
      ]);
      setSales(salesRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      await salesService.create({
        ...formData,
        soldBy: 'Staff', // Should come from auth context
        date: new Date().toISOString(),
      });
      fetchData();
      setModalOpen(false);
      setFormData({ productId: '', quantitySold: 0, totalPrice: 0 });
    } catch (error) {
      console.error('Failed to create sale:', error);
    }
  };

  const handleProductChange = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setFormData({
      ...formData,
      productId,
      totalPrice: product ? product.sellingPrice * formData.quantitySold : 0,
    });
  };

  const handleQuantityChange = (quantity: number) => {
    const product = products.find((p) => p.id === formData.productId);
    setFormData({
      ...formData,
      quantitySold: quantity,
      totalPrice: product ? product.sellingPrice * quantity : 0,
    });
  };

  return (
    <MainLayout title="Sales">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400">Total sales this period</p>
          <p className="text-3xl font-bold">
            {formatCurrency(sales.reduce((sum, s) => sum + s.totalPrice, 0))}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Download size={20} /> Export
          </Button>
          <Button onClick={() => setModalOpen(true)} className="w-full sm:w-auto">
            <Plus size={20} /> New Sale
          </Button>
        </div>
      </div>

      <Card>
        <DataTable
          loading={loading}
          columns={[
            { key: 'date', label: 'Date', render: (val) => formatDate(val) },
            {
              key: 'productId',
              label: 'Product',
              render: (id) => products.find((p) => p.id === id)?.name || 'Unknown',
            },
            { key: 'quantitySold', label: 'Quantity' },
            { key: 'totalPrice', label: 'Amount', render: (val) => formatCurrency(val) },
            { key: 'soldBy', label: 'Sold By' },
          ]}
          data={sales}
        />
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Record Sale">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Product</label>
            <select
              value={formData.productId}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Available: {p.quantity})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Quantity Sold"
            type="number"
            value={formData.quantitySold}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 0)}
          />

          <Input label="Total Price" type="number" value={formData.totalPrice} disabled />

          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              Record Sale
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};
