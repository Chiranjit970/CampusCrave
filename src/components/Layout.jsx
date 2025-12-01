import { Link, useLocation } from 'react-router-dom';
import { RoleSwitcher } from './RoleSwitcher';
import { useApp } from '../context/AppContext';
import { resetMockData } from '../services/mockFetch';

export const Layout = ({ children }) => {
  const location = useLocation();
  const { currentRole, setCurrentRole, cart, qaMode, setQaMode } = useApp();

  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
  };

  const handleReset = () => {
    if (window.confirm('Reset all demo data? This will clear your cart and orders.')) {
      resetMockData();
      localStorage.clear();
      window.location.reload();
    }
  };

  const getRoleBasedNav = () => {
    if (currentRole === 'admin') {
      return [
        { to: '/admin', label: 'Dashboard' },
        { to: '/explore', label: 'Browse' },
      ];
    }
    
    if (currentRole === 'delivery') {
      return [
        { to: '/delivery/dashboard', label: 'Dashboard' },
        { to: '/explore', label: 'Browse' },
      ];
    }
    
    if (currentRole.startsWith('seller')) {
      return [
        { to: '/seller/dashboard', label: 'Dashboard' },
        { to: '/explore', label: 'Browse' },
        { to: '/orders', label: 'Orders' },
      ];
    }

    return [
      { to: '/', label: 'Home' },
      { to: '/explore', label: 'Explore' },
      { to: '/services', label: 'Services' },
      { to: '/orders', label: 'Orders' },
      { to: '/cart', label: `Cart ${cart.length > 0 ? `(${cart.length})` : ''}` },
    ];
  };

  const navItems = getRoleBasedNav();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              <span className="font-bold text-xl text-secondary">Campus Market</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-medium hover:text-primary ${
                    location.pathname === item.to ? 'text-primary' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {qaMode && (
                <button
                  onClick={handleReset}
                  className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                  title="Reset demo data"
                >
                  🔄 Reset
                </button>
              )}
              <Link to="/profile" className="hover:opacity-80">
                <img
                  src="https://i.pravatar.cc/150?img=61"
                  alt="Profile"
                  className="w-10 h-10 rounded-full"
                />
              </Link>
              <RoleSwitcher currentRole={currentRole} onRoleChange={handleRoleChange} />
            </div>
          </div>

          <div className="md:hidden flex gap-4 pb-3 overflow-x-auto">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium whitespace-nowrap ${
                  location.pathname === item.to ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <main className="pb-8">
        {children}
      </main>

      <footer className="bg-secondary text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Campus Market</h3>
              <p className="text-sm text-gray-300">
                Hyperlocal marketplace connecting student creators with buyers
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3">For Buyers</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/explore" className="hover:text-white">Browse Products</Link></li>
                <li><Link to="/services" className="hover:text-white">Services</Link></li>
                <li><Link to="/orders" className="hover:text-white">My Orders</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">For Sellers</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/onboarding/seller" className="hover:text-white">Start Selling</Link></li>
                <li><Link to="/seller/dashboard" className="hover:text-white">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">QA Mode</h4>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={qaMode}
                  onChange={(e) => setQaMode(e.target.checked)}
                  className="rounded"
                />
                <span>Enable Testing Features</span>
              </label>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
            <p>© 2024 Campus Creator Marketplace. Frontend Prototype Demo.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
