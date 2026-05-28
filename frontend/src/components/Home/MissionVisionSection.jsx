import React from 'react';
import { GraduationCap, BookOpen, Trophy } from 'lucide-react';

const MissionVisionSection = () => {
  const items = [
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: "Mission",
      description: "To eliminate hunger and reduce food waste through sustainable distribution"
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: "Vision",
      description: "A world where everyone has access to nutritious food without waste."
    },
    {
      icon: <Trophy className="w-10 h-10" />,
      title: "Goal",
      description: "To eliminate hunger and reduce food waste through sustainable distribution."
    }
  ];

  return (
    <section id="about" className="py-32 -mt-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] bg-top" />
      
      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group animate-fade-in-up relative overflow-hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 ease-in-out p-6 border border-gray-100 hover:border-blue-100 hover:-translate-y-2"
              style={{
                animationDelay: `${index * 200}ms`
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-all duration-500 group-hover:scale-110 group-hover:rotate-45" />
              
              <div className="relative">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:text-blue-700 transition-all duration-300 group-hover:rotate-6">
                      {item.icon}
                    </div>
                    <div className="transform transition-all duration-300 group-hover:translate-x-2">
                      <p className="text-blue-600 text-sm font-medium tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">Our</p>
                      <h4 className="text-2xl font-bold text-gray-900">
                        <a href="#" className="hover:text-blue-600 transition-colors duration-300">
                          {item.title}
                        </a>
                      </h4>
                    </div>
                  </div>
                  
                  <div className="pl-20 transform transition-all duration-300 group-hover:translate-x-2">
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-50 rounded-full -ml-12 -mb-12 opacity-50 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-45" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .bg-grid-slate-100 {
          background-image: linear-gradient(to right, #f1f5f9 1px, transparent 1px),
                            linear-gradient(to bottom, #f1f5f9 1px, transparent 1px);
          background-size: 24px 24px;
        }
      `}</style>
    </section>
  );
};

export default MissionVisionSection;