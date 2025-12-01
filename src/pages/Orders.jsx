import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { formatCurrency } from '../utils/formatCurrency';
import { useApp } from '../context/AppContext';

const statusSteps = ['pending', 'preparing', 'out-for-delivery', 'delivered'];
const statusLabels = {
  'pending': 'Order Placed',
  'preparing': 'Preparing',
  'out-for-delivery': 'Out for Delivery',
  'delivered': 'Delivered'
};

export const Orders = () => {
  const [searchParams] = useSearchParams();
  const { orders } = useApp();
  const isNew = searchParams.get('new');

  useEffect(() => {
    if (isNew) {
      window.scrollTo(0, 0);
    }
  }, [isNew]);

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
        <p className="text-gray-600">Your orders will appear here</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {isNew && (
        <Card className="mb-6 bg-green-50 border-green-200">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✓</span>
            <div>
              <h3 className="font-bold text-green-800">Order Placed Successfully!</h3>
              <p className="text-sm text-green-700">You'll receive updates as your order progresses</p>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-6">
        {orders.map((order) => {
          const currentStepIndex = statusSteps.indexOf(order.status);
          
          return (
            <Card key={order.id}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold">Order #{order.id.slice(-8)}</h3>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className="badge bg-primary text-white">
                  {statusLabels[order.status]}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between">
                  {statusSteps.map((step, index) => (
                    <div key={step} className="flex flex-1 items-center">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            index <= currentStepIndex
                              ? 'bg-primary text-white'
                              : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {index < currentStepIndex ? '✓' : index + 1}
                        </div>
                        <span className="text-xs mt-1 text-center max-w-[60px]">
                          {statusLabels[step]}
                        </span>
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`flex-1 h-1 mx-1 ${
                            index < currentStepIndex ? 'bg-primary' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="space-y-2 mb-4">
                  {order.items?.slice(0, 3).map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{item.product?.name} × {item.quantity}</span>
                      <span>{formatCurrency((item.product?.price || 0) * item.quantity)}</span>
                    </div>
                  ))}
                  {order.items?.length > 3 && (
                    <p className="text-sm text-gray-500">
                      +{order.items.length - 3} more items
                    </p>
                  )}
                </div>
                
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
