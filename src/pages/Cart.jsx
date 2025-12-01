import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { QuantitySpinner } from '../components/QuantitySpinner';
import { formatCurrency } from '../utils/formatCurrency';
import { groupCartByBatch } from '../utils/slotHelpers';
import { useApp } from '../context/AppContext';

export const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartItem, clearCart, placeOrder } = useApp();
  const [products, setProducts] = useState([]);
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const productsRes = await mockFetch('/mock/products');
      const sellersRes = await mockFetch('/mock/sellers');
      setProducts(await productsRes.json());
      setSellers(await sellersRes.json());
    };
    loadData();
  }, []);

  const cartWithDetails = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.productId),
  })).filter(item => item.product);

  const groupedCart = groupCartByBatch(cart, products, sellers);

  const subtotal = cartWithDetails.reduce((sum, item) => 
    sum + (item.product?.price || 0) * item.quantity, 0
  );

  const deliveryFee = groupedCart.reduce((sum, group) => sum + group.deliveryFee, 0);
  const platformFee = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + platformFee;

  const handleCheckout = () => {
    const order = {
      items: cartWithDetails,
      subtotal,
      deliveryFee,
      platformFee,
      total,
      groupedItems: groupedCart,
    };
    placeOrder(order);
    navigate('/orders?new=true');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
        <button onClick={() => navigate('/explore')} className="btn-primary">
          Browse Marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {groupedCart.map((group, groupIndex) => (
            <Card key={groupIndex}>
              <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                <img
                  src={group.seller.photo}
                  alt={group.seller.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-bold">{group.seller.name}</h3>
                  <p className="text-sm text-gray-600">
                    {group.tier === 2 ? `Pre-order • ${group.slot?.timeWindow || 'Slot TBD'}` : 'Instant Delivery'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {group.items.map((item, itemIndex) => {
                  const cartIndex = cart.findIndex(c => c.productId === item.productId);
                  return (
                    <div key={itemIndex} className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium">{item.product.name}</h4>
                        <p className="text-sm text-gray-600">{formatCurrency(item.product.price)}</p>
                        {item.selectedSlot && (
                          <p className="text-xs text-purple-600 mt-1">
                            📅 {item.selectedSlot.timeWindow}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <QuantitySpinner
                          value={item.quantity}
                          onChange={(newQty) => updateCartItem(cartIndex, { quantity: newQty })}
                        />
                        <button
                          onClick={() => removeFromCart(cartIndex)}
                          className="text-sm text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}

          <button
            onClick={clearCart}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Clear Cart
          </button>
        </div>

        <div>
          <Card className="sticky top-4">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-4 pb-4 border-b">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Delivery Fee</span>
                <span>{formatCurrency(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Platform Fee</span>
                <span>{formatCurrency(platformFee)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full btn-primary py-3"
            >
              Proceed to Checkout
            </button>

            <div className="mt-4 text-xs text-gray-500 text-center">
              Payment options available at checkout
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
