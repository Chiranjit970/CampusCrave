# Campus Creator Marketplace - Frontend Prototype

A fully interactive React + Tailwind CSS prototype demonstrating a hyperlocal campus marketplace for student sellers, buyers, delivery partners, and administrators.

## 🚀 Features

### Core Functionality
- **Role-Based Interface**: Switch between Buyer, Seller (Tier 1 & 2), Delivery Partner, Admin, and Guest roles
- **Two-Tier Marketplace**:
  - **Tier 1**: Instant orders for snacks, packaged goods
  - **Tier 2**: Pre-order system with batch scheduling for home-cooked meals
- **Complete User Flows**: Browse → Add to Cart → Checkout → Order Tracking
- **Seller Dashboard**: Manage products, inventory, availability, and earnings
- **Delivery Dashboard**: Accept orders, track routes, mark deliveries
- **Admin Panel**: Manage sellers, view analytics, moderate platform

### Technical Features
- React 18 with Vite
- React Router for navigation
- Tailwind CSS for styling
- localStorage for state persistence
- Mock API with JSON data
- Responsive design (mobile, tablet, desktop)
- Accessibility features (ARIA labels, keyboard navigation)
- Smooth animations with reduced-motion support

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Demo Flows

### As a Buyer
1. Browse products on Home or Explore pages
2. Filter by Tier, category, price, etc.
3. View product details with ingredients, nutrition, and ratings
4. Add items to cart (instant or pre-order with slot selection)
5. Proceed to checkout and place order
6. Track order status in real-time

### As a Tier 1 Seller
1. Switch role to "Seller (Tier 1)"
2. Go to Seller Dashboard
3. Toggle availability on/off
4. Add/edit products (snacks, quick items)
5. View earnings and reviews

### As a Tier 2 Seller
1. Complete onboarding with hygiene verification
2. Set up batch schedules and cutoff times
3. Add pre-order products with batch capacity
4. Manage incoming pre-orders
5. Update batch availability

### As a Delivery Partner
1. Switch to "Delivery Partner" role
2. View active deliveries
3. Accept batches and mark picked up
4. View delivery route
5. Mark orders as delivered

### As an Admin
1. Switch to "Admin" role
2. View platform analytics
3. Approve/suspend sellers
4. Adjust commission rates
5. Monitor hygiene compliance

## 🗂️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Avatar.jsx
│   ├── Badge.jsx
│   ├── Calendar.jsx
│   ├── Card.jsx
│   ├── Layout.jsx
│   ├── MapStub.jsx
│   ├── Modal.jsx
│   ├── QuantitySpinner.jsx
│   ├── RoleSwitcher.jsx
│   ├── Stepper.jsx
│   ├── TimeSlotSelector.jsx
│   └── Toast.jsx
├── context/            # React Context for state management
│   └── AppContext.jsx
├── data/              # Mock data
│   └── demoData.json
├── pages/             # Page components
│   ├── Admin.jsx
│   ├── Cart.jsx
│   ├── DeliveryDashboard.jsx
│   ├── Explore.jsx
│   ├── Home.jsx
│   ├── Onboarding.jsx
│   ├── Orders.jsx
│   ├── ProductDetail.jsx
│   ├── Profile.jsx
│   ├── SellerDashboard.jsx
│   ├── SellerProfile.jsx
│   └── Services.jsx
├── services/          # Mock API service
│   └── mockFetch.js
├── styles/            # Global styles
│   └── index.css
├── utils/             # Utility functions
│   ├── formatCurrency.js
│   ├── groupBy.js
│   └── slotHelpers.js
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

## 🎨 Design System

### Colors
- Primary: `#FF6B35` (Warm Orange)
- Secondary: `#0F172A` (Dark Slate)
- Accent: `#06B6D4` (Teal)

### Typography
- Font: Inter (Google Fonts)
- Headlines: 700 weight, 22-36px
- Body: 400 weight, 14-16px

### Components
All components follow consistent patterns:
- Hover states with 120ms transitions
- Focus indicators for accessibility
- Responsive breakpoints (mobile ≤640px, tablet 641-1024px, desktop ≥1025px)
- 4.5:1 contrast ratio minimum

## 🔧 QA & Testing Mode

Enable QA mode in the footer to access:
- Data reset functionality
- Time fast-forward for cutoff testing
- State inspection tools
- Simulate order state transitions

## 📊 Mock Data

The prototype includes:
- 30+ sellers with diverse profiles
- 60+ products across categories
- 10 delivery partners
- 5 skill-based services
- Realistic pricing and ratings

## 🎭 Role Switching

Use the role switcher in the top-right to experience different user journeys:
- **Guest**: Browse-only mode
- **Buyer**: Full shopping experience
- **Seller (Tier 1)**: Quick items marketplace
- **Seller (Tier 2)**: Pre-order batch system
- **Delivery Partner**: Logistics dashboard
- **Admin**: Platform management

## 🚦 Key User Flows

### Pre-Order (Tier 2) Flow
1. Buyer browses Tier 2 products
2. Selects product and clicks "Pre-order"
3. Chooses date and time slot
4. Confirms before cutoff time
5. Seller prepares in scheduled batch
6. Delivery partner picks up and delivers
7. Buyer receives order in selected slot

### Batch Management
- Sellers set batch capacity (e.g., 20 orders)
- Define time windows (e.g., 18:00-19:00)
- Set cutoff times (e.g., order by 16:00)
- System auto-groups orders by batch
- Prevents overbooking with real-time capacity tracking

## 🔐 Data Persistence

All data is stored in localStorage:
- Cart items
- Order history
- User preferences
- Seller inventory updates
- Product modifications

Use the "Reset" button in QA mode to clear all data and restore defaults.

## 📱 Responsive Design

The prototype is fully responsive:
- **Mobile** (≤640px): Single column, touch-optimized
- **Tablet** (641-1024px): 2-column grids, adaptive navigation
- **Desktop** (≥1025px): Full multi-column layouts, hover states

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support (Tab, Enter, Escape)
- ARIA labels and roles
- Focus indicators
- Screen reader friendly
- Reduced motion support

## 🎯 Future Enhancements

This prototype demonstrates the core flows. Potential additions:
- Real-time notifications
- Chat with sellers
- Advanced search and filters
- Review and rating system (fully interactive)
- Payment integration
- Map integration for delivery tracking
- Push notifications for order updates

## 📄 License

This is a prototype/demo project for educational purposes.

## 🤝 Contributing

This is a frontend-only prototype. No backend or database required!

---

**Note**: All data is mocked. No real transactions, payments, or deliveries occur. This is purely a UI/UX demonstration prototype.
