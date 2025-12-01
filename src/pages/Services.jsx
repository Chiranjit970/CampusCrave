import { useState, useEffect } from 'react';
import { mockFetch } from '../services/mockFetch';
import { Card } from '../components/Card';
import { RatingBadge } from '../components/Badge';
import { formatCurrency } from '../utils/formatCurrency';

export const Services = () => {
  const [services, setServices] = useState([]);
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const servicesRes = await mockFetch('/mock/services');
      const sellersRes = await mockFetch('/mock/sellers');
      setServices(await servicesRes.json());
      setSellers(await sellersRes.json());
    };
    loadData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Campus Services</h1>
        <p className="text-xl text-gray-600">
          Get help from fellow students - tutoring, assignments, and more!
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8 justify-center">
        <button className="px-4 py-2 bg-primary text-white rounded-full">All Services</button>
        <button className="px-4 py-2 border rounded-full hover:border-primary">📚 Tutoring</button>
        <button className="px-4 py-2 border rounded-full hover:border-primary">💼 Career Help</button>
        <button className="px-4 py-2 border rounded-full hover:border-primary">📝 Academic</button>
        <button className="px-4 py-2 border rounded-full hover:border-primary">🌐 Language</button>
        <button className="px-4 py-2 border rounded-full hover:border-primary">💻 Tech</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const provider = sellers.find(s => s.id === service.providerId);
          
          return (
            <Card key={service.id} hover>
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-2">{service.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge bg-blue-100 text-blue-800 capitalize">
                    {service.category}
                  </span>
                  <RatingBadge rating={service.rating} reviews={service.reviews} />
                </div>
              </div>

              {provider && (
                <div className="flex items-center gap-3 mb-4 pb-4 border-t pt-4">
                  <img src={provider.photo} alt={provider.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-medium text-sm">{provider.name}</p>
                    <p className="text-xs text-gray-500">{provider.college}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(service.price)}</p>
                  <p className="text-xs text-gray-500">{service.duration} minutes</p>
                </div>
                <button className="btn-primary text-sm">
                  Book Now
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
