import React, { useState, useEffect } from 'react';
import  Button  from '../ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BannerCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Help Fight Hunger Together",
      description: "Your donation can make a difference in someone's life today.",
      image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737136320/elgfgivrt0f1yyvdfspk.jpg",
      cta: "Donate Now"
    },
    {
      title: "Every Meal Matters",
      description: "Join thousands of volunteers in making our community stronger.",
      image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737136320/elgfgivrt0f1yyvdfspk.jpg",
      cta: "Join Us"
    },
    {
      title: "Make An Impact",
      description: "See how your contributions are changing lives every day.",
      image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737136320/elgfgivrt0f1yyvdfspk.jpg",
      cta: "Learn More"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[500px] w-full overflow-hidden">
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <div className="relative h-full flex items-center justify-center text-center">
              <div className="max-w-3xl px-4">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-white mb-8">
                  {slide.description}
                </p>
                <Button 
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8"
                >
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-20">
          <path
            d="M-5.07,73.52 C149.99,150.00 299.66,-102.13 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
            className="fill-orange-500/20"
          />
        </svg>
      </div>
    </div>
  );
};

export default BannerCarousel;