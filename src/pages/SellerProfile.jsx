import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { SellerBadge, HygieneBadge, RatingBadge, VegBadge } from '../components/Badge';
import { Avatar } from '../components/Avatar';
import { MapStub } from '../components/MapStub';
import { formatCurrency } from '../utils/formatCurrency';
import { useApp } from '../context/AppContext';

export const SellerProfile = () => {
  const { sellerId } = useParams();
  const navigate = useNavigate();
  const { currentRole, addToCart } = useApp();
  const [seller, setSeller] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const sellerRes = await mockFetch(`/mock/sellers/${sellerId}`);
      const productsRes = await mockFetch(`/mock/sellers/${sellerId}/products`);
      const sellerData = await sellerRes.json();
      const productsData = await productsRes.json();
      setSeller(sellerData);
      setProducts(productsData);
    };
    loadData();
  }, [sellerId]);

  if (!seller) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;
  }

  const handleAddToCart = (product) => {
    if (product.tier === 2) {
      navigate(`/product/${product.id}`);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Card className="mb-8">
        <div className="flex flex-col md:flex-row gap-6">
          <Avatar src={seller.photo} alt={seller.name} size="xl" />
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{seller.name}</h1>
                <p className="text-gray-600">{seller.email}</p>
                <p className="text-gray-600">{seller.college} • {seller.hostel}</p>
              </div>
              {currentRole.startsWith('seller') && seller.id === 'seller-1' && (
                <button
                  onClick={() => navigate('/seller/dashboard')}
                  className="btn-secondary text-sm"
                >
                  ⚙️ Settings
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <SellerBadge tier={seller.tier} />
              <HygieneBadge status={seller.hygieneBadge} />
              <RatingBadge rating={seller.rating} reviews={seller.totalReviews} />
              <span className={`badge ${seller.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {seller.isActive ? '🟢 Active' : '🔴 Offline'}
              </span>
            </div>

            <p className="text-gray-700 mb-4">{seller.bio}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Member Since</span>
                <p className="font-medium">{new Date(seller.joined).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-gray-500">Total Earnings</span>
                <p className="font-medium">{formatCurrency(seller.earnings)}</p>
              </div>
              <div>
                <span className="text-gray-500">Delivery Radius</span>
                <p className="font-medium">{seller.deliveryRadius} km</p>
              </div>
              <div>
                <span className="text-gray-500">Products</span>
                <p className="font-medium">{products.length}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Menu</h2>
          <div className="grid gap-4">
            {products.map((product) => (
              <Card key={product.id} hover onClick={() => navigate(`/product/${product.id}`)}>
                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                        <div className="flex items-center gap-2">
                          <VegBadge isVeg={product.isVegetarian} />
                          {product.tier === 2 && (
                            <span className="badge-tier2 text-xs">Pre-order</span>
                          )}
                          <RatingBadge rating={product.rating} reviews={product.reviews} />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary mb-2">
                          {formatCurrency(product.price)}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                          className="btn-primary text-sm"
                        >
                          {product.tier === 2 ? 'Pre-order' : 'Add'}
                        </button>
                      </div>
                    </div>
                    {product.tier === 2 && product.batchTimeWindow && (
                      <div className="mt-2 text-sm text-purple-600">
                        📅 Available: {product.batchTimeWindow} • Cutoff: {product.cutoffTime}
                      </div>
                    )}
                    {product.quantityAvailable <= 5 && product.quantityAvailable > 0 && (
                      <div className="mt-2 text-sm text-orange-600">
                        ⚠️ Only {product.quantityAvailable} left!
                      </div>
                    )}
                    {product.quantityAvailable === 0 && (
                      <div className="mt-2 text-sm text-red-600">
                        ❌ Out of stock
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Delivery Area</h2>
          <MapStub radius={seller.deliveryRadius} />
          
          {seller.tier === 2 && (
            <Card className="mt-4">
              <h3 className="font-bold mb-2">Batch Schedule</h3>
              <p className="text-sm text-gray-600 mb-3">
                Pre-order meals are prepared in batches for freshness
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Breakfast</span>
                  <span className="font-medium">08:00-09:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Lunch</span>
                  <span className="font-medium">12:00-13:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dinner</span>
                  <span className="font-medium">19:00-20:00</span>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
