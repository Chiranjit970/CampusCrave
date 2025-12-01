import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { VegBadge, RatingBadge } from '../components/Badge';
import { QuantitySpinner } from '../components/QuantitySpinner';
import { TimeSlotSelector } from '../components/TimeSlotSelector';
import { Modal } from '../components/Modal';
import { formatCurrency } from '../utils/formatCurrency';
import { useApp } from '../context/AppContext';

export const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [product, setProduct] = useState(null);
  const [seller, setSeller] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const productRes = await mockFetch(`/mock/products/${productId}`);
      const productData = await productRes.json();
      setProduct(productData);

      if (productData) {
        const sellerRes = await mockFetch(`/mock/sellers/${productData.sellerId}`);
        const sellerData = await sellerRes.json();
        setSeller(sellerData);
      }
    };
    loadData();
  }, [productId]);

  if (!product || !seller) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;
  }

  const handleAddToCart = () => {
    if (product.tier === 2 && !selectedSlot) {
      setShowSlotModal(true);
    } else {
      addToCart(product, quantity, selectedSlot);
      navigate('/cart');
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setShowSlotModal(false);
    addToCart(product, quantity, slot);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-gray-600 hover:text-gray-900"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-3 mb-4">
            <VegBadge isVeg={product.isVegetarian} />
            {product.tier === 2 && (
              <span className="badge-tier2">Pre-order Required</span>
            )}
            <RatingBadge rating={product.rating} reviews={product.reviews} />
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="mb-6">
            <button
              onClick={() => navigate(`/seller/${seller.id}`)}
              className="text-primary hover:underline font-medium"
            >
              by {seller.name} →
            </button>
          </div>

          <Card className="mb-6">
            <h3 className="font-bold mb-3">Product Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Category</span>
                <p className="font-medium capitalize">{product.category}</p>
              </div>
              <div>
                <span className="text-gray-500">Prep Time</span>
                <p className="font-medium">{product.prepTime} mins</p>
              </div>
              <div>
                <span className="text-gray-500">Available</span>
                <p className="font-medium">{product.quantityAvailable} units</p>
              </div>
              {product.tier === 2 && (
                <>
                  <div>
                    <span className="text-gray-500">Batch Time</span>
                    <p className="font-medium">{product.batchTimeWindow}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Order Cutoff</span>
                    <p className="font-medium">{product.cutoffTime}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Batch Capacity</span>
                    <p className="font-medium">{product.batchCapacity} orders</p>
                  </div>
                </>
              )}
            </div>
          </Card>

          <Card className="mb-6">
            <h3 className="font-bold mb-3">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ingredient, index) => (
                <span key={index} className="badge bg-gray-100 text-gray-700">
                  {ingredient}
                </span>
              ))}
            </div>
            {product.allergens && product.allergens.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-medium text-red-600">
                  ⚠️ Allergens: {product.allergens.join(', ')}
                </p>
              </div>
            )}
          </Card>

          {product.nutrition && (
            <Card className="mb-6">
              <h3 className="font-bold mb-3">Nutrition (per serving)</h3>
              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div>
                  <p className="text-gray-500">Calories</p>
                  <p className="font-bold">{product.nutrition.calories}</p>
                </div>
                <div>
                  <p className="text-gray-500">Protein</p>
                  <p className="font-bold">{product.nutrition.protein}g</p>
                </div>
                <div>
                  <p className="text-gray-500">Carbs</p>
                  <p className="font-bold">{product.nutrition.carbs}g</p>
                </div>
                <div>
                  <p className="text-gray-500">Fat</p>
                  <p className="font-bold">{product.nutrition.fat}g</p>
                </div>
              </div>
            </Card>
          )}

          <div className="bg-white p-6 rounded-lg shadow-lg sticky bottom-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">Price</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(product.price)}
                </p>
              </div>
              <QuantitySpinner
                value={quantity}
                onChange={setQuantity}
                max={product.quantityAvailable}
              />
            </div>
            
            {selectedSlot && (
              <div className="mb-4 p-3 bg-purple-50 rounded-lg text-sm">
                <span className="font-medium">Selected Slot:</span> {selectedSlot.timeWindow} on {new Date(selectedSlot.date).toLocaleDateString()}
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={product.quantityAvailable === 0}
              className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {product.tier === 2 ? 'Select Slot & Pre-order' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showSlotModal}
        onClose={() => setShowSlotModal(false)}
        title="Select Delivery Slot"
        size="lg"
      >
        <TimeSlotSelector
          product={product}
          onSelect={handleSlotSelect}
          selectedSlot={selectedSlot}
        />
      </Modal>
    </div>
  );
};
