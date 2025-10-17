'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface Category {
  id: string;
  name: string;
  type: 'INCOME' | 'EXPENSE';
  icon: string;
  color: string;
}

export default function SettingsPage() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState({
    name: '',
    type: 'INCOME' as 'INCOME' | 'EXPENSE',
    icon: '',
    color: '#4f46e5',
  });
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newCategory),
      });

      if (res.ok) {
        const category = await res.json();
        setCategories([...categories, category]);
        setNewCategory({
          name: '',
          type: 'INCOME',
          icon: '',
          color: '#4f46e5',
        });
      } else {
        const error = await res.json();
        alert('Kategori oluşturulurken hata oluştu: ' + error.error);
      }
    } catch (error) {
      console.error('Error creating category:', error);
      alert('Kategori oluşturulurken hata oluştu');
    }
  };

  const handleUpdateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    
    try {
      const res = await fetch(`/api/categories?id=${editingCategory.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingCategory),
      });

      if (res.ok) {
        const updatedCategory = await res.json();
        setCategories(categories.map(cat => cat.id === updatedCategory.id ? updatedCategory : cat));
        setEditingCategory(null);
      } else {
        const error = await res.json();
        alert('Kategori güncellenirken hata oluştu: ' + error.error);
      }
    } catch (error) {
      console.error('Error updating category:', error);
      alert('Kategori güncellenirken hata oluştu');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) {
      try {
        const res = await fetch(`/api/categories?id=${id}`, {
          method: 'DELETE',
        });

        if (res.ok) {
          setCategories(categories.filter(category => category.id !== id));
        } else {
          const error = await res.json();
          alert('Kategori silinirken hata oluştu: ' + error.error);
        }
      } catch (error) {
        console.error('Error deleting category:', error);
        alert('Kategori silinirken hata oluştu');
      }
    }
  };

  const incomeCategories = categories.filter(cat => cat.type === 'INCOME');
  const expenseCategories = categories.filter(cat => cat.type === 'EXPENSE');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Ayarlar</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Kategori Yönetimi */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Kategoriler</h2>
            
            {/* Yeni Kategori Formu */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Yeni Kategori Ekle</h3>
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Kategori Adı
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tür
                  </label>
                  <select
                    id="type"
                    value={newCategory.type}
                    onChange={(e) => setNewCategory({...newCategory, type: e.target.value as 'INCOME' | 'EXPENSE'})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="INCOME">Gelir</option>
                    <option value="EXPENSE">Gider</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="icon" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    İkon (Emoji)
                  </label>
                  <input
                    type="text"
                    id="icon"
                    value={newCategory.icon}
                    onChange={(e) => setNewCategory({...newCategory, icon: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="örn: 💼"
                  />
                </div>
                
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Renk
                  </label>
                  <input
                    type="color"
                    id="color"
                    value={newCategory.color}
                    onChange={(e) => setNewCategory({...newCategory, color: e.target.value})}
                    className="mt-1 block w-full h-10 rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>
                
                <button
                  type="submit"
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Kategori Ekle
                </button>
              </form>
            </div>
            
            {/* Kategori Listesi */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Mevcut Kategoriler</h3>
              
              {loading ? (
                <p className="text-gray-500 dark:text-gray-400">Yükleniyor...</p>
              ) : (
                <div className="space-y-4">
                  {/* Gelir Kategorileri */}
                  <div>
                    <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-2">Gelir Kategorileri</h4>
                    <div className="space-y-2">
                      {incomeCategories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                          <div className="flex items-center">
                            <span className="text-lg mr-2">{category.icon}</span>
                            <span className="text-gray-900 dark:text-white">{category.name}</span>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setEditingCategory(category)}
                              className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                              Düzenle
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(category.id)}
                              className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            >
                              Sil
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Gider Kategorileri */}
                  <div>
                    <h4 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-2">Gider Kategorileri</h4>
                    <div className="space-y-2">
                      {expenseCategories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                          <div className="flex items-center">
                            <span className="text-lg mr-2">{category.icon}</span>
                            <span className="text-gray-900 dark:text-white">{category.name}</span>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setEditingCategory(category)}
                              className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                              Düzenle
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(category.id)}
                              className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            >
                              Sil
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Düzenleme Formu */}
          {editingCategory && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Kategori Düzenle</h2>
              <form onSubmit={handleUpdateCategory} className="space-y-4">
                <div>
                  <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Kategori Adı
                  </label>
                  <input
                    type="text"
                    id="edit-name"
                    required
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="edit-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tür
                  </label>
                  <select
                    id="edit-type"
                    value={editingCategory.type}
                    onChange={(e) => setEditingCategory({...editingCategory, type: e.target.value as 'INCOME' | 'EXPENSE'})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  >
                    <option value="INCOME">Gelir</option>
                    <option value="EXPENSE">Gider</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="edit-icon" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    İkon (Emoji)
                  </label>
                  <input
                    type="text"
                    id="edit-icon"
                    value={editingCategory.icon}
                    onChange={(e) => setEditingCategory({...editingCategory, icon: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="edit-color" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Renk
                  </label>
                  <input
                    type="color"
                    id="edit-color"
                    value={editingCategory.color}
                    onChange={(e) => setEditingCategory({...editingCategory, color: e.target.value})}
                    className="mt-1 block w-full h-10 rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setEditingCategory(null)}
                    className="inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Güncelle
                  </button>
                </div>
              </form>
            </div>
          )}
          
          {/* Diğer Ayarlar */}
          {!editingCategory && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Diğer Ayarlar</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-md font-medium text-gray-900 dark:text-white">Koyu Tema</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Uygulamada koyu tema kullan</p>
                  </div>
                  <button 
                    onClick={toggleDarkMode}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${darkMode ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${darkMode ? 'translate-x-6' : 'translate-x-1'}`}></span>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-md font-medium text-gray-900 dark:text-white">Bildirimler</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Yaklaşan ödemeler için bildirim al</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6"></span>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-md font-medium text-gray-900 dark:text-white">Veri Yedekleme</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Verileri otomatik olarak yedekle</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 dark:bg-gray-700">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1 dark:translate-x-6"></span>
                  </button>
                </div>
                
                <div className="pt-4">
                  <button className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                    Tüm Verileri Sıfırla
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}