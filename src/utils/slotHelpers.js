export const isSlotAvailable = (product, selectedDate) => {
  if (product.tier !== 2 || !product.batchTimeWindow) return true;
  
  const now = new Date();
  const cutoffParts = product.cutoffTime.split(':');
  const cutoffDate = new Date(selectedDate);
  cutoffDate.setHours(parseInt(cutoffParts[0]), parseInt(cutoffParts[1]), 0);
  
  return now < cutoffDate;
};

export const getNextAvailableSlot = (product) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
};

export const formatTimeSlot = (timeWindow) => {
  if (!timeWindow) return '';
  return timeWindow;
};

export const groupCartByBatch = (cartItems, products, sellers) => {
  const grouped = {};
  
  cartItems.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return;
    
    const seller = sellers.find(s => s.id === product.sellerId);
    if (!seller) return;
    
    const key = product.tier === 2 
      ? `${product.sellerId}-${item.selectedSlot || 'default'}`
      : `${product.sellerId}-instant`;
    
    if (!grouped[key]) {
      grouped[key] = {
        seller,
        items: [],
        slot: item.selectedSlot,
        tier: product.tier,
        deliveryFee: calculateDeliveryFee(product.tier),
      };
    }
    
    grouped[key].items.push({ ...item, product });
  });
  
  return Object.values(grouped);
};

export const calculateDeliveryFee = (tier) => {
  return tier === 2 ? 30 : 20;
};

export const isPastCutoff = (product, selectedDate) => {
  if (product.tier !== 2 || !product.cutoffTime) return false;
  
  const now = new Date();
  const cutoffParts = product.cutoffTime.split(':');
  const cutoffDate = new Date(selectedDate);
  cutoffDate.setHours(parseInt(cutoffParts[0]), parseInt(cutoffParts[1]), 0);
  
  return now >= cutoffDate;
};

export const generateTimeSlots = (startHour, endHour) => {
  const slots = [];
  for (let hour = startHour; hour < endHour; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00-${(hour + 1).toString().padStart(2, '0')}:00`);
  }
  return slots;
};
