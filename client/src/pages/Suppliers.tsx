import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { Button, Input, Card, Modal, Badge } from '../components/ui/index.js';
import { supplierService } from '../services/index.js';
import { Supplier } from '../types/index.js';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const Suppliers: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    productsSupplied: [] as string[],
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const response = await supplierService.getAll();
      setSuppliers(response.data);
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (supplier?: Supplier) => {
    if (supplier) {
      setEditingSupplier(supplier);
      setFormData({
        name: supplier.name,
        phone: supplier.phone,
        email: supplier.email,
        address: supplier.address,
        productsSupplied: supplier.productsSupplied || [],
      });
    } else {
      setEditingSupplier(null);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        productsSupplied: [],
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingSupplier) {
        await supplierService.update(editingSupplier.id, formData);
      } else {
        await supplierService.create(formData);
      }
      fetchSuppliers();
      setModalOpen(false);
    } catch (error) {
      console.error('Failed to save supplier:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      try {
        await supplierService.delete(id);
        fetchSuppliers();
      } catch (error) {
        console.error('Failed to delete supplier:', error);
      }
    }
  };

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout title="Suppliers">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            placeholder="Search suppliers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button className="w-full md:w-auto" onClick={() => handleOpenModal()}>
          <Plus size={20} /> Add Supplier
        </Button>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <p>Loading...</p>
        ) : filteredSuppliers.length === 0 ? (
          <p className="text-gray-500">No suppliers found</p>
        ) : (
          filteredSuppliers.map((supplier) => (
            <Card key={supplier.id}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-4">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold truncate">{supplier.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{supplier.email}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{supplier.phone}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 truncate">{supplier.address}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleOpenModal(supplier)} className="w-full sm:w-auto">
                    <Edit2 size={16} />
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(supplier.id)} className="w-full sm:w-auto">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>

              {supplier.productsSupplied && supplier.productsSupplied.length > 0 && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium mb-2">Products Supplied:</p>
                  <div className="flex flex-wrap gap-2">
                    {supplier.productsSupplied.map((product, idx) => (
                      <Badge key={idx} variant="info">
                        {product}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingSupplier ? 'Edit Supplier' : 'Add Supplier'}>
        <div className="space-y-4">
          <Input
            label="Supplier Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Input
            label="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <Input
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              {editingSupplier ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};
