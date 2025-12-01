import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stepper } from '../components/Stepper';
import { Card } from '../components/Card';

const steps = [
  { title: 'Profile' },
  { title: 'Verification' },
  { title: 'Hygiene Quiz' },
  { title: 'Select Tier' },
  { title: 'First Product' },
  { title: 'Go Live' },
];

export const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/seller/dashboard');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2 text-center">Become a Seller</h1>
      <p className="text-gray-600 mb-8 text-center">
        Complete these steps to start selling on Campus Marketplace
      </p>

      <Stepper steps={steps} currentStep={currentStep} />

      <Card className="mt-8">
        {currentStep === 0 && <StepProfile />}
        {currentStep === 1 && <StepVerification />}
        {currentStep === 2 && <StepHygieneQuiz />}
        {currentStep === 3 && <StepSelectTier />}
        {currentStep === 4 && <StepFirstProduct />}
        {currentStep === 5 && <StepGoLive />}

        <div className="flex gap-4 mt-8">
          {currentStep > 0 && (
            <button onClick={handlePrevious} className="btn-outline flex-1">
              Previous
            </button>
          )}
          <button onClick={handleNext} className="btn-primary flex-1">
            {currentStep === steps.length - 1 ? 'Complete & Go Live' : 'Next'}
          </button>
        </div>
      </Card>
    </div>
  );
};

const StepProfile = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold mb-4">Create Your Profile</h2>
    <div>
      <label className="block text-sm font-medium mb-1">Full Name</label>
      <input type="text" className="input-field" placeholder="Enter your name" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">College/University</label>
      <input type="text" className="input-field" placeholder="Your college name" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Hostel/PG</label>
      <input type="text" className="input-field" placeholder="Your hostel or PG name" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Bio</label>
      <textarea className="input-field" rows="3" placeholder="Tell buyers about yourself" />
    </div>
  </div>
);

const StepVerification = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold mb-4">Upload Verification Documents</h2>
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
      <div className="text-4xl mb-4">📄</div>
      <p className="font-medium mb-2">Upload Student ID</p>
      <p className="text-sm text-gray-600 mb-4">PDF, JPG, or PNG (max 5MB)</p>
      <button className="btn-primary">Choose File</button>
    </div>
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
      <div className="text-4xl mb-4">📹</div>
      <p className="font-medium mb-2">Kitchen/Workspace Video (Tier 2 only)</p>
      <p className="text-sm text-gray-600 mb-4">Show your cooking space for hygiene verification</p>
      <button className="btn-primary">Upload Video</button>
    </div>
  </div>
);

const StepHygieneQuiz = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold mb-4">Hygiene & Safety Quiz</h2>
    <p className="text-gray-600 mb-4">Score 80% to qualify for Tier 2 selling</p>
    
    <Card className="bg-blue-50 border-blue-200">
      <p className="font-medium mb-2">Question 1 of 5</p>
      <p className="mb-4">What is the safe temperature for storing cooked food?</p>
      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input type="radio" name="q1" />
          <span>Above 60°C or below 5°C</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="q1" />
          <span>Room temperature</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="q1" />
          <span>Any temperature is fine</span>
        </label>
      </div>
    </Card>
  </div>
);

const StepSelectTier = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold mb-4">Choose Your Selling Tier</h2>
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="border-2 border-primary cursor-pointer hover:shadow-lg">
        <div className="text-4xl mb-2">🍕</div>
        <h3 className="font-bold text-lg mb-2">Tier 1 - Instant</h3>
        <p className="text-sm text-gray-600 mb-3">
          Snacks, packaged goods, quick items
        </p>
        <ul className="text-sm space-y-1">
          <li>✓ No hygiene verification needed</li>
          <li>✓ Instant orders</li>
          <li>✓ Quick setup</li>
        </ul>
      </Card>
      
      <Card className="border-2 border-purple-500 cursor-pointer hover:shadow-lg">
        <div className="text-4xl mb-2">👨‍🍳</div>
        <h3 className="font-bold text-lg mb-2">Tier 2 - Pre-order</h3>
        <p className="text-sm text-gray-600 mb-3">
          Home-cooked meals, batch preparation
        </p>
        <ul className="text-sm space-y-1">
          <li>✓ Hygiene verified badge</li>
          <li>✓ Higher prices</li>
          <li>✓ Batch scheduling</li>
        </ul>
      </Card>
    </div>
  </div>
);

const StepFirstProduct = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold mb-4">Add Your First Product</h2>
    <div>
      <label className="block text-sm font-medium mb-1">Product Name</label>
      <input type="text" className="input-field" placeholder="e.g. Chicken Biryani" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-1">Description</label>
      <textarea className="input-field" rows="3" placeholder="Describe your product" />
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium mb-1">Price (₹)</label>
        <input type="number" className="input-field" placeholder="150" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Prep Time (mins)</label>
        <input type="number" className="input-field" placeholder="30" />
      </div>
    </div>
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
      <div className="text-4xl mb-4">📸</div>
      <p className="font-medium mb-2">Upload Product Photo</p>
      <button className="btn-primary">Choose Image</button>
    </div>
  </div>
);

const StepGoLive = () => (
  <div className="text-center space-y-4">
    <div className="text-6xl mb-4">🎉</div>
    <h2 className="text-2xl font-bold">You're All Set!</h2>
    <p className="text-gray-600 max-w-md mx-auto">
      Your seller profile is ready. Click "Complete & Go Live" to start receiving orders!
    </p>
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
      <p className="text-sm font-medium text-green-800">✓ Profile verified</p>
      <p className="text-sm font-medium text-green-800">✓ Documents uploaded</p>
      <p className="text-sm font-medium text-green-800">✓ First product added</p>
    </div>
  </div>
);
