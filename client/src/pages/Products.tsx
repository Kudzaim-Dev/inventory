import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { Button, Input, Card, Modal, Badge, Select } from '../components/ui/index.js';
import { productService } from '../services/index.js';
import { Product } from '../types/index.js';
import { formatCurrency, generateBarcode, isLowStock } from '../utils/helpers.js';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    barcode: '',
    quantity: 0,
    costPrice: 0,
    sellingPrice: 0,
    supplier: '',
    reorderLevel: 0,
    expiryDate: '',
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        barcode: product.barcode,
        quantity: product.quantity,
        costPrice: product.costPrice,
        sellingPrice: product.sellingPrice,
        supplier: product.supplier,
        reorderLevel: product.reorderLevel,
        expiryDate: product.expiryDate || '',
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: '',
        barcode: generateBarcode(),
        quantity: 0,
        costPrice: 0,
        sellingPrice: 0,
        supplier: '',
        reorderLevel: 0,
        expiryDate: '',
      });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingProduct) {
        await productService.update(editingProduct.id, formData);
      } else {
        await productService.create(formData);
      }
      fetchProducts();
      handleCloseModal();
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      try {
        await productService.delete(id);
        fetchProducts();
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    const matchesCategory = !selectedCategory || p.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <MainLayout title="Products">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-4 w-full lg:flex-row lg:items-center lg:gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="w-full lg:w-56">
            <Select
              options={[{ value: '', label: 'All Categories' }, ...categories.map((c) => ({ value: c, label: c }))]}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            />
          </div>
        </div>
        <Button className="w-full sm:w-auto flex items-center gap-2 justify-center">
          <Plus size={20} /> Add Product
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} hover className="flex flex-col gap-4">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg">{product.name}</h3>
                {isLowStock(product.quantity, product.reorderLevel) && <Badge variant="warning">Low Stock</Badge>}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">SKU: {product.barcode}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Category: {product.category}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 py-2 border-y border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-xs text-gray-500">Quantity</p>
                <p className="font-bold">{product.quantity}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Price</p>
                <p className="font-bold">{formatCurrency(product.sellingPrice)}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handleOpenModal(product)} className="flex-1">
                <Edit2 size={16} /> Edit
              </Button>
              <Button size="sm" variant="danger" onClick={() => handleDelete(product.id)} className="flex-1">
                <Trash2 size={16} /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={handleCloseModal} title={editingProduct ? 'Edit Product' : 'Add Product'}>
        <div className="space-y-4">
          <Input
            label="Product Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <Input
            label="Barcode"
            value={formData.barcode}
            onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
            />
            <Input
              label="Reorder Level"
              type="number"
              value={formData.reorderLevel}
              onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Cost Price"
              type="number"
              value={formData.costPrice}
              onChange={(e) => setFormData({ ...formData, costPrice: parseFloat(e.target.value) || 0 })}
            />
            <Input
              label="Selling Price"
              type="number"
              value={formData.sellingPrice}
              onChange={(e) => setFormData({ ...formData, sellingPrice: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <Input
            label="Supplier"
            value={formData.supplier}
            onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
          />
          <Input
            label="Expiry Date"
            type="date"
            value={formData.expiryDate}
            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
          />
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCloseModal} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};
