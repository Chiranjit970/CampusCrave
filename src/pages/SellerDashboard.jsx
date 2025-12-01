import { useState, useEffect } from 'react';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { formatCurrency } from '../utils/formatCurrency';

export const SellerDashboard = () => {
  const [seller, setSeller] = useState(null);
  const [products, setProducts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const sellerRes = await mockFetch('/mock/sellers/seller-1');
      const productsRes = await mockFetch('/mock/sellers/seller-1/products');
      setSeller(await sellerRes.json());
      setProducts(await productsRes.json());
    };
    loadData();
  }, []);

  const handleToggleAvailability = async () => {
    const updated = await mockFetch(`/mock/sellers/${seller.id}`, {
      method: 'PUT',
      body: JSON.stringify({ isActive: !seller.isActive }),
    });
    setSeller(await updated.json());
  };

  const handleSaveProduct = async (productData) => {
    if (editingProduct) {
      await mockFetch(`/mock/products/${editingProduct.id}`, {
        method: 'PUT',
        body: JSON.stringify(productData),
      });
    } else {
      await mockFetch('/mock/products', {
        method: 'POST',
        body: JSON.stringify({ ...productData, sellerId: seller.id }),
      });
    }
    const productsRes = await mockFetch('/mock/sellers/seller-1/products');
    setProducts(await productsRes.json());
    setShowProductModal(false);
    setEditingProduct(null);
  };

  if (!seller) return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Seller Dashboard</h1>
        <button
          onClick={handleToggleAvailability}
          className={`px-4 py-2 rounded-lg font-medium ${
            seller.isActive
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {seller.isActive ? '🔴 Go Offline' : '🟢 Go Online'}
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <h3 className="text-gray-600 mb-2">Total Earnings</h3>
          <p className="text-2xl font-bold text-primary">{formatCurrency(seller.earnings)}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Products</h3>
          <p className="text-2xl font-bold">{products.length}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Rating</h3>
          <p className="text-2xl font-bold">⭐ {seller.rating}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Reviews</h3>
          <p className="text-2xl font-bold">{seller.totalReviews}</p>
        </Card>
      </div>

      <Card className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">My Products</h2>
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowProductModal(true);
            }}
            className="btn-primary"
          >
            + Add Product
          </button>
        </div>

        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="flex gap-4 border-b pb-4">
              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-gray-600">{product.description}</p>
                <p className="text-primary font-bold mt-1">{formatCurrency(product.price)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Stock: {product.quantityAvailable}</p>
                <button
                  onClick={() => {
                    setEditingProduct(product);
                    setShowProductModal(true);
                  }}
                  className="text-sm text-primary hover:underline mt-2"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        isOpen={showProductModal}
        onClose={() => {
          setShowProductModal(false);
          setEditingProduct(null);
        }}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      >
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowProductModal(false);
            setEditingProduct(null);
          }}
        />
      </Modal>
    </div>
  );
};

const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState(
    product || {
      name: '',
      description: '',
      price: 0,
      category: 'snacks',
      quantityAvailable: 10,
      isVegetarian: true,
      prepTime: 15,
      tier: 1,
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Product Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="input-field"
          rows="3"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Price (₹)</label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Quantity</label>
          <input
            type="number"
            value={formData.quantityAvailable}
            onChange={(e) => setFormData({ ...formData, quantityAvailable: parseInt(e.target.value) })}
            className="input-field"
            required
          />
        </div>
      </div>
      <div className="flex gap-4">
        <button type="submit" className="btn-primary flex-1">
          Save Product
        </button>
        <button type="button" onClick={onCancel} className="btn-outline flex-1">
          Cancel
        </button>
      </div>
    </form>
  );
};
