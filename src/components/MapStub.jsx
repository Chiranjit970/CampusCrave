export const MapStub = ({ radius, center = 'Campus Center' }) => {
  return (
    <div className="bg-gray-100 rounded-lg p-6 text-center border-2 border-dashed border-gray-300">
      <div className="text-4xl mb-2">🗺️</div>
      <div className="text-gray-700 font-medium">Delivery Area Map</div>
      <div className="text-sm text-gray-500 mt-2">
        Delivery radius: {radius} km from {center}
      </div>
      <div className="text-xs text-gray-400 mt-4">
        (Map visualization placeholder)
      </div>
    </div>
  );
};

export const RouteMapStub = ({ deliveries }) => {
  return (
    <div className="bg-gray-100 rounded-lg p-6 text-center border-2 border-dashed border-gray-300">
      <div className="text-4xl mb-2">🚴📍</div>
      <div className="text-gray-700 font-medium">Delivery Route</div>
      <div className="text-sm text-gray-500 mt-2">
        {deliveries} stops on this route
      </div>
      <div className="mt-4 space-y-2">
        {Array.from({ length: deliveries }, (_, i) => (
          <div key={i} className="bg-white rounded p-2 text-left text-sm">
            <span className="font-medium">Stop {i + 1}:</span> Mock Address {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};
