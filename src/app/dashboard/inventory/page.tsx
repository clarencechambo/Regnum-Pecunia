'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Interface definitions
interface InventoryItem {
  id: number;
  drugName: string;
  genericName: string;
  category: string;
  supplier: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  lastUpdated: string;
  stockStatus: 'Normal' | 'Low' | 'Critical' | 'Expired';
  expiryDate: string;
  rfidTag?: string;
}

interface User {
  role: string;
}

export default function InventoryPage() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailView, setShowDetailView] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Sample inventory data - in production this would come from API
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: 1,
      drugName: 'Acetaminophen 500mg',
      genericName: 'Paracetamol',
      category: 'Analgesics',
      supplier: 'PharmaCorp Ltd',
      quantity: 450,
      reorderLevel: 100,
      unitPrice: 2.50,
      lastUpdated: '2024-01-15',
      stockStatus: 'Normal',
      expiryDate: '2025-06-30',
      rfidTag: 'RF001234'
    },
    {
      id: 2,
      drugName: 'Insulin (Humalog)',
      genericName: 'Insulin Lispro',
      category: 'Diabetes',
      supplier: 'MediSupply Co',
      quantity: 25,
      reorderLevel: 50,
      unitPrice: 45.00,
      lastUpdated: '2024-01-14',
      stockStatus: 'Critical',
      expiryDate: '2025-03-15',
      rfidTag: 'RF002567'
    },
    {
      id: 3,
      drugName: 'Amoxicillin 250mg',
      genericName: 'Amoxicillin',
      category: 'Antibiotics',
      supplier: 'Global Pharma',
      quantity: 80,
      reorderLevel: 75,
      unitPrice: 8.75,
      lastUpdated: '2024-01-13',
      stockStatus: 'Low',
      expiryDate: '2025-12-01',
      rfidTag: 'RF003891'
    },
    {
      id: 4,
      drugName: 'Lisinopril 10mg',
      genericName: 'Lisinopril',
      category: 'Cardiovascular',
      supplier: 'HeartMeds Inc',
      quantity: 200,
      reorderLevel: 75,
      unitPrice: 12.25,
      lastUpdated: '2024-01-12',
      stockStatus: 'Normal',
      expiryDate: '2025-08-20',
      rfidTag: 'RF004123'
    },
    {
      id: 5,
      drugName: 'Aspirin 81mg',
      genericName: 'Acetylsalicylic Acid',
      category: 'Cardiovascular',
      supplier: 'CardioSupply',
      quantity: 15,
      reorderLevel: 100,
      unitPrice: 1.50,
      lastUpdated: '2024-01-11',
      stockStatus: 'Critical',
      expiryDate: '2024-02-28',
      rfidTag: 'RF005678'
    }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Filter inventory based on search and status
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.drugName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || item.stockStatus.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal': return 'bg-green-100 text-green-800';
      case 'Low': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRemoveItem = (itemId: number) => {
    setInventory(prev => prev.filter(item => item.id !== itemId));
  };

  const handleRFIDScan = () => {
    // Simulate RFID scanning
    const mockRFID = `RF${Date.now().toString().slice(-6)}`;
    alert(`RFID Scanner activated. Scanned tag: ${mockRFID}`);
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'detailed', name: 'Detailed View', icon: '📋' },
    { id: 'ai-refill', name: 'AI Refill', icon: '🤖' },
    { id: 'rfid-scan', name: 'RFID Scan', icon: '📱' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your pharmaceutical inventory with AI-powered insights
          </p>
        </div>
        
        <div className="mt-4 flex space-x-3 sm:mt-0">
          <button
            onClick={handleRFIDScan}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            📱 RFID Scan
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            📦 Add Item
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">📦</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Items</p>
                  <p className="text-2xl font-bold text-gray-900">{inventory.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">⚠️</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Low Stock</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {inventory.filter(item => item.stockStatus === 'Low').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">🚨</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Critical Stock</p>
                  <p className="text-2xl font-bold text-red-600">
                    {inventory.filter(item => item.stockStatus === 'Critical').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">💰</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${inventory.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by drug name, category, or supplier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="block rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="normal">Normal</option>
                <option value="low">Low Stock</option>
                <option value="critical">Critical</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>

          {/* Inventory Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Drug
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Supplier
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredInventory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{item.drugName}</div>
                          <div className="text-sm text-gray-500">{item.genericName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user?.role === 'Supplier' ? 'Various Clinics' : item.supplier}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.stockStatus)}`}>
                          {item.stockStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setShowDetailView(true);
                          }}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          👁️ View
                        </button>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          🗑️ Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* AI Refill Tab */}
      {activeTab === 'ai-refill' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🤖</span>
              <div>
                <h3 className="text-lg font-medium text-blue-900">AI-Powered Refill Recommendations</h3>
                <p className="text-blue-700">
                  Based on expiry dates, stock levels, and usage patterns
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {inventory.filter(item => item.stockStatus === 'Critical' || item.stockStatus === 'Low').map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-gray-900">{item.drugName}</h4>
                    <p className="text-sm text-gray-500 mb-2">{item.genericName}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Current Stock</p>
                        <p className="text-lg font-bold text-gray-900">{item.quantity}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Recommended Order</p>
                        <p className="text-lg font-bold text-blue-600">
                          {Math.max(item.reorderLevel * 2 - item.quantity, 0)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.stockStatus)}`}>
                        {item.stockStatus}
                      </span>
                      <span className="text-sm text-gray-500">
                        Expires: {item.expiryDate}
                      </span>
                    </div>
                  </div>
                  
                  <div className="ml-4 flex space-x-2">
                    <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                      📦 Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RFID Scan Tab */}
      {activeTab === 'rfid-scan' && (
        <div className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <div className="text-center">
              <span className="text-6xl mb-4 block">📱</span>
              <h3 className="text-lg font-medium text-purple-900 mb-2">RFID Scanner</h3>
              <p className="text-purple-700 mb-6">
                Scan RFID tags to quickly add or update inventory items
              </p>
              <button
                onClick={handleRFIDScan}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
              >
                🔍 Start Scanning
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Recent RFID Scans</h4>
            <div className="space-y-4">
              {inventory.filter(item => item.rfidTag).slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{item.drugName}</p>
                    <p className="text-sm text-gray-500">RFID: {item.rfidTag}</p>
                  </div>
                  <span className="text-sm text-gray-500">{item.lastUpdated}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}