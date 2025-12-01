import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { SellerBadge, RatingBadge } from '../components/Badge';
import { Avatar } from '../components/Avatar';

export const Home = () => {
  const [sellers, setSellers] = useState([]);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const sellersRes = await mockFetch('/mock/sellers');
      const productsRes = await mockFetch('/mock/products');
      const sellersData = await sellersRes.json();
      const productsData = await productsRes.json();
      setSellers(sellersData.filter(s => s.isActive).slice(0, 10));
      setProducts(productsData);
    };
    loadData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-primary to-orange-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Campus Creator Marketplace
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Discover homemade meals, snacks, and services from fellow students
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for food, sellers, or services..."
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Search"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-secondary text-white rounded-lg hover:bg-opacity-90 font-medium"
              >
                Search
              </button>
            </div>
          </form>

          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <Link
              to="/explore?tier=1"
              className="bg-white text-gray-900 rounded-lg p-6 hover:shadow-xl transition-shadow focus-visible"
            >
              <div className="text-4xl mb-2">🍕</div>
              <h3 className="text-xl font-bold mb-2">Snacks & Gifts</h3>
              <p className="text-gray-600">Quick bites, beverages, and instant orders</p>
              <span className="inline-block mt-4 text-primary font-medium">
                Browse Tier 1 →
              </span>
            </Link>

            <Link
              to="/explore?tier=2"
              className="bg-white text-gray-900 rounded-lg p-6 hover:shadow-xl transition-shadow focus-visible"
            >
              <div className="text-4xl mb-2">👨‍🍳</div>
              <h3 className="text-xl font-bold mb-2">Home-Cooked Meals</h3>
              <p className="text-gray-600">Pre-order fresh, hygiene-certified meals</p>
              <span className="inline-block mt-4 text-primary font-medium">
                Browse Tier 2 →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Quick Filters</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/explore?filter=vegetarian"
              className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-primary focus-visible"
            >
              🟢 Vegetarian
            </Link>
            <Link
              to="/explore?filter=under100"
              className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-primary focus-visible"
            >
              💰 Under ₹100
            </Link>
            <Link
              to="/explore?filter=preorder"
              className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-primary focus-visible"
            >
              📅 Pre-order Only
            </Link>
            <Link
              to="/explore?filter=available"
              className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-primary focus-visible"
            >
              ⚡ Available Now
            </Link>
            <Link
              to="/services"
              className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-primary focus-visible"
            >
              💼 Skill Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Trending Sellers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sellers.map((seller) => (
              <Card
                key={seller.id}
                hover
                onClick={() => navigate(`/seller/${seller.id}`)}
              >
                <div className="flex items-start gap-4">
                  <Avatar src={seller.photo} alt={seller.name} size="lg" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{seller.name}</h3>
                    <p className="text-sm text-gray-600">{seller.college}</p>
                    <p className="text-xs text-gray-500">{seller.hostel}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <SellerBadge tier={seller.tier} />
                      {seller.hygieneBadge && (
                        <span className="badge-hygiene text-xs">✓ Hygiene</span>
                      )}
                    </div>
                    <RatingBadge rating={seller.rating} reviews={seller.totalReviews} />
                    <p className="text-sm text-gray-700 mt-2 line-clamp-2">{seller.bio}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/explore" className="btn-primary">
              View All Sellers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
