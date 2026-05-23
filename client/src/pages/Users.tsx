import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout.js';
import { Button, Input, Card, Modal, Select, Badge } from '../components/ui/index.js';
import { DataTable } from '../components/dashboard/DashboardComponents.js';
import { userService } from '../services/index.js';
import { User } from '../types/index.js';
import { formatDate } from '../utils/helpers.js';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'staff' as 'admin' | 'manager' | 'staff',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAll();
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        fullName: user.fullName,
        email: user.email,
        password: '',
        role: user.role,
      });
    } else {
      setEditingUser(null);
      setFormData({
        fullName: '',
        email: '',
        password: '',
        role: 'staff',
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingUser) {
        const updateData: any = {
          fullName: formData.fullName,
          email: formData.email,
          role: formData.role,
        };
        if (formData.password) {
          updateData.passwordHash = formData.password;
        }
        await userService.update(editingUser.id, updateData);
      } else {
        // Create new user - this would be done through auth service in real app
        console.log('Creating new user would call auth/register');
      }
      fetchUsers();
      setModalOpen(false);
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      try {
        await userService.delete(id);
        fetchUsers();
      } catch (error) {
        console.error('Failed to delete user:', error);
      }
    }
  };

  const roleColors = {
    admin: 'bg-red-100 text-red-800',
    manager: 'bg-blue-100 text-blue-800',
    staff: 'bg-green-100 text-green-800',
  };

  return (
    <MainLayout title="Users">
      <div className="mb-6 flex flex-col sm:flex-row sm:justify-end gap-2">
        <Button className="w-full sm:w-auto" onClick={() => handleOpenModal()}>
          <Plus size={20} /> Add User
        </Button>
      </div>

      <Card>
        <DataTable
          loading={loading}
          columns={[
            { key: 'fullName', label: 'Name' },
            { key: 'email', label: 'Email' },
            {
              key: 'role',
              label: 'Role',
              render: (val) => (
                <Badge variant="info" className="capitalize">
                  {val}
                </Badge>
              ),
            },
            {
              key: 'lastLogin',
              label: 'Last Login',
              render: (val) => (val ? formatDate(val) : 'Never'),
            },
          ]}
          data={users}
          actions={(row) => (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handleOpenModal(row)}>
                <Edit2 size={16} />
              </Button>
              <Button size="sm" variant="danger" onClick={() => handleDelete(row.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
          )}
        />
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingUser ? 'Edit User' : 'Add User'}>
        <div className="space-y-4">
          <Input
            label="Full Name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {!editingUser && (
            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          )}
          {editingUser && (
            <Input
              label="New Password (leave blank to keep current)"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          )}
          <Select
            label="Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'manager' | 'staff' })}
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'manager', label: 'Manager' },
              { value: 'staff', label: 'Staff' },
            ]}
          />

          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              {editingUser ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};
