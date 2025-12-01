import { useState } from 'react';

const roles = [
  { id: 'guest', label: 'Guest', icon: '👤' },
  { id: 'buyer', label: 'Buyer', icon: '🛒' },
  { id: 'seller-tier1', label: 'Seller (Tier 1)', icon: '🍕' },
  { id: 'seller-tier2', label: 'Seller (Tier 2)', icon: '👨‍🍳' },
  { id: 'delivery', label: 'Delivery Partner', icon: '🚴' },
  { id: 'admin', label: 'Admin', icon: '⚙️' },
];

export const RoleSwitcher = ({ currentRole, onRoleChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentRoleObj = roles.find((r) => r.id === currentRole) || roles[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus-visible"
        aria-label="Switch role"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-xl">{currentRoleObj.icon}</span>
        <span className="font-medium text-sm">{currentRoleObj.label}</span>
        <span className="text-gray-400">▼</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
            <div className="p-2">
              <div className="text-xs text-gray-500 px-3 py-2 font-medium uppercase">
                Switch Role
              </div>
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => {
                    onRoleChange(role.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 focus-visible ${
                    currentRole === role.id ? 'bg-primary bg-opacity-10 text-primary' : ''
                  }`}
                >
                  <span className="text-xl">{role.icon}</span>
                  <span className="font-medium text-sm">{role.label}</span>
                  {currentRole === role.id && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
