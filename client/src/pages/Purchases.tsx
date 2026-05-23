import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { Button, Input, Card, Modal } from '../components/ui/index.js';
import { DataTable } from '../components/dashboard/DashboardComponents.js';
import { purchaseService, productService, supplierService } from '../services/index.js';
import { Purchase, Product, Supplier } from '../types/index.js';
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { Plus, Download } from 'lucide-react';

export const Purchases: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    supplier: '',
    quantityPurchased: 0,
    cost: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [purchasesRes, productsRes, suppliersRes] = await Promise.all([
        purchaseService.getAll(),
        productService.getAll(),
        supplierService.getAll(),
      ]);
      setPurchases(purchasesRes.data);
      setProducts(productsRes.data);
      setSuppliers(suppliersRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      await purchaseService.create({
        ...formData,
        date: new Date().toISOString(),
      });
      fetchData();
      setModalOpen(false);
      setFormData({
        productId: '',
        supplier: '',
        quantityPurchased: 0,
        cost: 0,
      });
    } catch (error) {
      console.error('Failed to create purchase:', error);
    }
  };

  return (
    <MainLayout title="Purchases">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400">Total purchase cost</p>
          <p className="text-3xl font-bold">
            {formatCurrency(purchases.reduce((sum, p) => sum + p.cost, 0))}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Download size={20} /> Export
          </Button>
          <Button onClick={() => setModalOpen(true)} className="w-full sm:w-auto">
            <Plus size={20} /> New Purchase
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
            { key: 'quantityPurchased', label: 'Quantity' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'cost', label: 'Cost', render: (val) => formatCurrency(val) },
          ]}
          data={purchases}
        />
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Record Purchase">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Product</label>
            <select
              value={formData.productId}
              onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Supplier</label>
            <select
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="">Select Supplier</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Quantity Purchased"
            type="number"
            value={formData.quantityPurchased}
            onChange={(e) => setFormData({ ...formData, quantityPurchased: parseInt(e.target.value) || 0 })}
          />

          <Input
            label="Cost per Unit"
            type="number"
            value={formData.cost}
            onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) || 0 })}
          />

          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              Record Purchase
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};
