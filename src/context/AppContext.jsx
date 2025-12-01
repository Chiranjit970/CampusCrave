import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('currentRole') || 'buyer';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : { id: 'buyer-1', name: 'Demo User' };
  });

  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem('orders');
    return stored ? JSON.parse(stored) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });

  const [qaMode, setQaMode] = useState(false);
  const [timeMultiplier, setTimeMultiplier] = useState(1);

  useEffect(() => {
    localStorage.setItem('currentRole', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product, quantity = 1, selectedSlot = null) => {
    const existingIndex = cart.findIndex(
      (item) => item.productId === product.id && 
      JSON.stringify(item.selectedSlot) === JSON.stringify(selectedSlot)
    );

    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += quantity;
      setCart(newCart);
    } else {
      setCart([...cart, {
        productId: product.id,
        quantity,
        selectedSlot,
        addedAt: new Date().toISOString(),
      }]);
    }
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const updateCartItem = (index, updates) => {
    const newCart = [...cart];
    newCart[index] = { ...newCart[index], ...updates };
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: `order-${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      buyerId: currentUser.id,
    };
    setOrders([newOrder, ...orders]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
    ));
  };

  const toggleFavorite = (sellerId) => {
    if (favorites.includes(sellerId)) {
      setFavorites(favorites.filter(id => id !== sellerId));
    } else {
      setFavorites([...favorites, sellerId]);
    }
  };

  const isFavorite = (sellerId) => {
    return favorites.includes(sellerId);
  };

  const value = {
    currentRole,
    setCurrentRole,
    currentUser,
    setCurrentUser,
    cart,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    orders,
    placeOrder,
    updateOrderStatus,
    favorites,
    toggleFavorite,
    isFavorite,
    qaMode,
    setQaMode,
    timeMultiplier,
    setTimeMultiplier,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
