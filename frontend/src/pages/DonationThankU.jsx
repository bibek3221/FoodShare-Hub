import React, { useEffect, useState } from 'react';
import { CheckCircleIcon, HomeIcon, HeartIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DonationThankYouPage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5); // Countdown starts at 5 seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1); // Decrease countdown by 1 every second
    }, 1000);

    const redirectTimer = setTimeout(() => {
      navigate('/donate'); // Redirect to homepage after 5 seconds
    }, 5000);

    // Cleanup timers on component unmount
    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4 py-8">
      <div className="bg-white shadow-2xl rounded-xl border border-green-100 max-w-md w-full p-8 text-center transform transition-all hover:scale-105 duration-300">
        <CheckCircleIcon className="mx-auto text-green-500 w-24 h-24 mb-6 animate-bounce" />
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Thank You for Your Donation!
        </h1>
        
        <p className="text-gray-600 mb-6">
          Your generosity will help provide meals to families in need. 
          Every donation makes a real difference in our community.
        </p>
        
        <div className="bg-green-100 rounded-lg p-4 mb-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <HeartIcon className="text-green-600 w-8 h-8" />
            <span className="font-semibold text-green-800">
              Impact: One donation can provide up to 10 meals
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            className="w-full flex items-center justify-center gap-3 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors group"
            onClick={() => navigate('/')}
          >
            <HomeIcon className="w-6 h-6 group-hover:animate-bounce" />
            Return to Homepage
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Tax receipt will be sent to your email shortly
        </p>

        {/* Countdown message */}
        <p className="text-gray-600 mt-4">
          Redirecting to homepage in <span className="font-bold">{countdown}</span> seconds...
        </p>
      </div>
    </div>
  );
};

export default DonationThankYouPage;
