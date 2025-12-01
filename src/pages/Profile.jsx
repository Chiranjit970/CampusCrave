import { useState } from 'react';
import { Card } from '../components/Card';
import { Avatar } from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatCurrency';

export const Profile = () => {
  const { currentUser, orders } = useApp();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <Card className="mb-8">
        <div className="flex items-start gap-6">
          <Avatar 
            src="https://i.pravatar.cc/150?img=61" 
            alt={currentUser.name} 
            size="xl" 
          />
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">{currentUser.name}</h2>
                <p className="text-gray-600">Demo User • IIT Delhi</p>
                <p className="text-sm text-gray-500">Member since Jan 2024</p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-outline text-sm"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input type="text" className="input-field" defaultValue={currentUser.name} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" className="input-field" defaultValue="demo@university.edu" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input type="tel" className="input-field" defaultValue="+91 9876543210" />
                </div>
                <button className="btn-primary">Save Changes</button>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">demo@university.edu</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">+91 9876543210</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Wallet Balance</p>
                  <p className="font-medium text-primary">{formatCurrency(1500)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <h3 className="text-gray-600 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">{orders.length}</p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Total Spent</h3>
          <p className="text-3xl font-bold text-primary">
            {formatCurrency(orders.reduce((sum, o) => sum + (o.total || 0), 0))}
          </p>
        </Card>
        <Card>
          <h3 className="text-gray-600 mb-2">Favorite Sellers</h3>
          <p className="text-3xl font-bold">3</p>
        </Card>
      </div>

      <Card className="mb-8">
        <h3 className="font-bold text-lg mb-4">Delivery Addresses</h3>
        <div className="space-y-3">
          <div className="p-4 border rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">Home</p>
                <p className="text-sm text-gray-600">
                  Kumaon Hostel, Room 234<br />
                  IIT Delhi, Hauz Khas, New Delhi - 110016
                </p>
              </div>
              <span className="badge bg-primary text-white">Default</span>
            </div>
          </div>
          <button className="text-primary hover:underline text-sm">+ Add New Address</button>
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-lg mb-4">Payment Methods</h3>
        <div className="space-y-3">
          <div className="p-4 border rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">💳</div>
              <div>
                <p className="font-medium">Credit Card</p>
                <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
              </div>
            </div>
            <span className="badge bg-primary text-white">Default</span>
          </div>
          <div className="p-4 border rounded-lg flex items-center gap-3">
            <div className="text-2xl">👛</div>
            <div>
              <p className="font-medium">Campus Wallet</p>
              <p className="text-sm text-gray-600">Balance: {formatCurrency(1500)}</p>
            </div>
          </div>
          <button className="text-primary hover:underline text-sm">+ Add Payment Method</button>
        </div>
      </Card>
    </div>
  );
};
