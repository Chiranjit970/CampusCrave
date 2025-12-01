import { useState, useEffect } from 'react';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { RouteMapStub } from '../components/MapStub';
import { formatCurrency } from '../utils/formatCurrency';
import { useApp } from '../context/AppContext';

export const DeliveryDashboard = () => {
  const [partner, setPartner] = useState(null);
  const { orders, updateOrderStatus } = useApp();
  const [activeDeliveries, setActiveDeliveries] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const partnersRes = await mockFetch('/mock/delivery-partners');
      const partners = await partnersRes.json();
      setPartner(partners[0]);
    };
    loadData();

    const active = orders.filter(o => ['preparing', 'out-for-delivery'].includes(o.status));
    setActiveDeliveries(active);
  }, [orders]);

  const handlePickup = (orderId) => {
    updateOrderStatus(orderId, 'out-for-delivery');
  };

  const handleDelivered = (orderId) => {
    updateOrderStatus(orderId, 'delivered');
  };

  if (!partner) return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Delivery Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <h3 className="text-gray-600 mb-2">Total Deliveries</h3>
          <p className="text-2xl font-bold">{partner.totalDeliveries}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Total Earnings</h3>
          <p className="text-2xl font-bold text-primary">{formatCurrency(partner.earnings)}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Rating</h3>
          <p className="text-2xl font-bold">⭐ {partner.rating}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Status</h3>
          <p className="text-2xl font-bold">{partner.isActive ? '🟢 Active' : '🔴 Offline'}</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Active Deliveries</h2>
          <div className="space-y-4">
            {activeDeliveries.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500 py-8">No active deliveries</p>
              </Card>
            ) : (
              activeDeliveries.map((order) => (
                <Card key={order.id}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold">Order #{order.id.slice(-8)}</h3>
                      <p className="text-sm text-gray-600">
                        {order.items?.length || 0} items • {formatCurrency(order.total)}
                      </p>
                    </div>
                    <span className="badge bg-primary text-white">
                      {order.status === 'preparing' ? 'Ready for Pickup' : 'In Transit'}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">Delivery Address:</p>
                    <p className="font-medium">Mock Campus Hostel Block A, Room 123</p>
                  </div>

                  {order.status === 'preparing' ? (
                    <button
                      onClick={() => handlePickup(order.id)}
                      className="w-full btn-primary"
                    >
                      Mark as Picked Up
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDelivered(order.id)}
                      className="w-full btn-accent"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Delivery Route</h2>
          <RouteMapStub deliveries={activeDeliveries.length} />
        </div>
      </div>
    </div>
  );
};
