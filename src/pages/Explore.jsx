import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { VegBadge, RatingBadge } from '../components/Badge';
import { formatCurrency } from '../utils/formatCurrency';
import { useApp } from '../context/AppContext';

export const Explore = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [products, setProducts] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const loadData = async () => {
      const productsRes = await mockFetch('/mock/products');
      const sellersRes = await mockFetch('/mock/sellers');
      const productsData = await productsRes.json();
      const sellersData = await sellersRes.json();
      setProducts(productsData);
      setSellers(sellersData);
    };
    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    
    const tier = searchParams.get('tier');
    const filter = searchParams.get('filter');
    const q = searchParams.get('q');

    if (tier) {
      filtered = filtered.filter(p => p.tier === parseInt(tier));
      setActiveTab(tier === '1' ? 'tier1' : 'tier2');
    }

    if (filter === 'vegetarian') {
      filtered = filtered.filter(p => p.isVegetarian);
    } else if (filter === 'under100') {
      filtered = filtered.filter(p => p.price < 100);
    } else if (filter === 'preorder') {
      filtered = filtered.filter(p => p.tier === 2);
    } else if (filter === 'available') {
      filtered = filtered.filter(p => p.quantityAvailable > 0);
    }

    if (q) {
      const query = q.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(filtered);
  }, [products, searchParams]);

  const paginatedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    if (product.tier === 2) {
      navigate(`/product/${product.id}`);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Explore Marketplace</h1>
        
        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 font-medium border-b-2 ${
              activeTab === 'all' ? 'border-primary text-primary' : 'border-transparent'
            }`}
          >
            All Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('tier1')}
            className={`px-4 py-2 font-medium border-b-2 ${
              activeTab === 'tier1' ? 'border-primary text-primary' : 'border-transparent'
            }`}
          >
            🍕 Tier 1 - Instant
          </button>
          <button
            onClick={() => setActiveTab('tier2')}
            className={`px-4 py-2 font-medium border-b-2 ${
              activeTab === 'tier2' ? 'border-primary text-primary' : 'border-transparent'
            }`}
          >
            👨‍🍳 Tier 2 - Pre-order
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-gray-600">Filter by:</span>
          <select className="input-field max-w-xs">
            <option>All Categories</option>
            <option>Meals</option>
            <option>Snacks</option>
            <option>Breakfast</option>
            <option>Desserts</option>
            <option>Beverages</option>
          </select>
          <select className="input-field max-w-xs">
            <option>Sort by: Popular</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your filters or search terms</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => {
              const seller = sellers.find(s => s.id === product.sellerId);
              return (
                <Card
                  key={product.id}
                  hover
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="flex flex-col"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <VegBadge isVeg={product.isVegetarian} />
                      {product.tier === 2 && (
                        <span className="badge-tier2 text-xs">Pre-order</span>
                      )}
                    </div>
                    <RatingBadge rating={product.rating} reviews={product.reviews} />
                    {seller && (
                      <p className="text-xs text-gray-500 mt-1">by {seller.name}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <span className="text-xl font-bold text-primary">
                      {formatCurrency(product.price)}
                    </span>
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="btn-primary text-sm"
                    >
                      {product.tier === 2 ? 'Pre-order' : 'Add to Cart'}
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
