import { useState, useEffect } from 'react';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { SellerBadge, HygieneBadge } from '../components/Badge';
import { formatCurrency, formatNumber } from '../utils/formatCurrency';

export const Admin = () => {
  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    totalSellers: 0,
    totalProducts: 0,
    totalRevenue: 0,
    activeSellers: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      const sellersRes = await mockFetch('/mock/sellers');
      const productsRes = await mockFetch('/mock/products');
      const sellersData = await sellersRes.json();
      const productsData = await productsRes.json();
      
      setSellers(sellersData);
      setProducts(productsData);
      
      setStats({
        totalSellers: sellersData.length,
        totalProducts: productsData.length,
        totalRevenue: sellersData.reduce((sum, s) => sum + s.earnings, 0),
        activeSellers: sellersData.filter(s => s.isActive).length,
      });
    };
    loadData();
  }, []);

  const handleToggleSeller = async (seller) => {
    const updated = await mockFetch(`/mock/sellers/${seller.id}`, {
      method: 'PUT',
      body: JSON.stringify({ isActive: !seller.isActive }),
    });
    const updatedSeller = await updated.json();
    setSellers(sellers.map(s => s.id === seller.id ? updatedSeller : s));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <h3 className="text-gray-600 mb-2">Total Sellers</h3>
          <p className="text-2xl font-bold">{stats.totalSellers}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Active Sellers</h3>
          <p className="text-2xl font-bold text-green-600">{stats.activeSellers}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Total Products</h3>
          <p className="text-2xl font-bold">{stats.totalProducts}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Platform Revenue</h3>
          <p className="text-2xl font-bold text-primary">{formatCurrency(stats.totalRevenue * 0.05)}</p>
        </Card>
      </div>

      <Card className="mb-8">
        <h2 className="text-xl font-bold mb-4">Seller Management</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Seller</th>
                <th className="text-left py-3 px-4">College</th>
                <th className="text-left py-3 px-4">Tier</th>
                <th className="text-left py-3 px-4">Rating</th>
                <th className="text-left py-3 px-4">Earnings</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sellers.map((seller) => (
                <tr key={seller.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={seller.photo} alt={seller.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="font-medium">{seller.name}</p>
                        <p className="text-xs text-gray-500">{seller.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">{seller.college}</td>
                  <td className="py-3 px-4">
                    <SellerBadge tier={seller.tier} />
                    {seller.hygieneBadge && <HygieneBadge status={seller.hygieneBadge} />}
                  </td>
                  <td className="py-3 px-4">⭐ {seller.rating}</td>
                  <td className="py-3 px-4">{formatCurrency(seller.earnings)}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${seller.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {seller.isActive ? 'Active' : 'Suspended'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleToggleSeller(seller)}
                      className={`text-sm px-3 py-1 rounded ${
                        seller.isActive
                          ? 'bg-red-100 text-red-700 hover:bg-red-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {seller.isActive ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-xl font-bold mb-4">Platform Analytics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Commission Rate</span>
              <span className="font-bold">5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Order Value</span>
              <span className="font-bold">{formatCurrency(250)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Orders (Mock)</span>
              <span className="font-bold">{formatNumber(1234)}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="text-sm">
              <p className="font-medium">New seller registration</p>
              <p className="text-gray-500">Manish Yadav - 2 hours ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">Hygiene verification completed</p>
              <p className="text-gray-500">Priya Sharma - 5 hours ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">Product flagged for review</p>
              <p className="text-gray-500">Product #234 - 1 day ago</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
