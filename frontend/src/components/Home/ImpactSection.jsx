import React, { use } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ImpactSection = () => {
  const navigate = useNavigate();
  const initiatives = [
    {
      title: "Nourishing Communities",
      challenge: "Families struggling with food insecurity",
      solution: "Distributing fresh, nutritious meals daily",
      metric: "10,000+ meals served monthly",
      color: "from-yellow-600 to-red-500"
      // color: "from-purple-500 to-orange-500"

    },
    {
      title: "Food Rescue Program",
      challenge: "Excessive food waste in restaurants",
      solution: "Collecting and redistributing surplus food",
      metric: "5 tons of food saved monthly",
      color: "from-green-500 to-blue-500"
      // color: "from-purple-500 to-pink-500"

    },
    {
      title: "Health & Wellness",
      challenge: "Limited access to essential nutrition",
      solution: "Providing fresh produce and supplements",
      metric: "2,000+ families supported",
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Community Kitchens",
      challenge: "Lack of hot, nutritious meals",
      solution: "Operating volunteer-driven kitchens",
      metric: "15 locations city-wide",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center space-x-2 mb-4">
          <Heart className="w-6 h-6 text-red-500" />
          <span className="text-sm font-medium text-red-500 uppercase font-bold tracking-wider">Making a Difference</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Creating Lasting Impact
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Together, we're building a future where no one goes hungry and every community has access to nutritious food.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {initiatives.map((initiative, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="p-6">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${initiative.color} opacity-10 rounded-bl-full transform translate-x-8 -translate-y-8`} />
              
              <Sparkles className="w-8 h-8 text-gray-400 group-hover:text-gray-600 transition-colors duration-300" />
              
              <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">
                {initiative.title}
              </h3>
              
              <div className="space-y-4">
                <div className="border-l-2 border-gray-200 pl-4">
                  <p className="text-sm text-gray-500">Challenge</p>
                  <p className="text-gray-700">{initiative.challenge}</p>
                </div>
                
                <div className="border-l-2 border-gray-200 pl-4">
                  <p className="text-sm text-gray-500">Solution</p>
                  <p className="text-gray-700">{initiative.solution}</p>
                </div>
                
                <div className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${initiative.color}`}>
                  <span className="text-white font-medium text-sm">
                    {initiative.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-t from-red-500 to-yellow-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300" onClick={()=>navigate("/donate")}>
          <Heart className="w-5 h-5 mr-2" />
          Support Our Mission
        </button>
      </div>
    </div>
  );
};

export default ImpactSection;