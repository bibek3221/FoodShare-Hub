import React from 'react';

const AchievementDashboard = () => {
  const achievements = [
    {
      id: 1,
      metric: "500+",
      title: "Centers Enrolled",
      icon: "🏫",
      trend: "+12% this year",
      color: "from-pink-500 to-red-500"
    },
    {
      id: 2,
      metric: "56+",
      title: "Stories Uploaded",
      icon: "📖",
      trend: "+8 this month",
      color: "from-blue-500 to-purple-500"
    },
    {
      id: 3,
      metric: "130k",
      title: "Food Distribution",
      icon: "🍱",
      trend: "+25% growth",
      color: "from-blue-200 to-pink-500"
    },
    {
      id: 4,
      metric: "243+",
      title: "Global Centers",
      icon: "🌏",
      trend: "12 new centers",
      color: "from-green-500 to-yellow-500"
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 py-16 px-4">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-300 to-blue-400 tracking-tight">
            Making Global Impact
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Our achievements in numbers - updated in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {achievements.map((item) => (
            <div 
              key={item.id}
              className="relative group"
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r opacity-75 group-hover:opacity-100 transition duration-500 blur-lg group-hover:blur-xl rounded-2xl`}></div>
              <div className="relative bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl h-full border border-gray-800/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="text-xs font-medium px-2 py-1 rounded-full bg-gray-800/50 text-gray-300">
                    {item.trend}
                  </div>
                </div>
                
                <h3 className="text-4xl font-bold text-white mb-2">
                  {item.metric}
                </h3>
                
                <p className="text-gray-400 font-medium">
                  {item.title}
                </p>
                
                <div className="mt-4 h-2 bg-gray-800/50 rounded-full overflow-hidden">
                  <div className={`h-full w-full bg-gradient-to-r ${item.color} animate-pulse`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-800/50">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-white">Global Reach</h4>
              <span className="text-blue-400">↗</span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Asia Pacific</span>
                <span className="text-white font-medium">89 centers</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Europe</span>
                <span className="text-white font-medium">67 centers</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Americas</span>
                <span className="text-white font-medium">87 centers</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-800/50">
            <h4 className="text-lg font-semibold text-white mb-4">Latest Milestone</h4>
            <div className="text-green-200 text-2xl font-bold mb-2">500th</div>
            <p className="text-gray-400">Center opened in Singapore this month</p>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-800/50">
            <h4 className="text-lg font-semibold text-white mb-4">Next Target</h4>
            <div className="flex items-end gap-2">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-blue-300">
                1000+
              </div>
              <div className="text-gray-400">centers by 2025</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementDashboard;