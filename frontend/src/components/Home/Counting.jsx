import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';

const impactData = [
    {
        id: 1,
        number: '500,000',
        plus: true,
        description: 'People Served Monthly',
        color: 'bg-emerald-50 text-emerald-600',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        )
    },
    {
        id: 2,
        number: '400',
        plus: true,
        description: 'Distribution Partners',
        color: 'bg-blue-50 text-blue-600',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        id: 3,
        number: '5,300',
        plus: true,
        description: 'Home Deliveries Monthly',
        color: 'bg-purple-50 text-purple-600',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        )
    },
    {
        id: 4,
        number: '20,0000 ',
        prefix: '₹',
        description: 'Monthly Grocery Value',
        color: 'bg-rose-50 text-rose-600',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    }
];

const CountUpNumber = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({
        threshold: 0,
        triggerOnce: true
    });
    // const navigate = useNavigate();

    

    useEffect(() => {
        let startTime;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / duration;

            if (progress < 1) {
                setCount(Math.min(end * progress, end));
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        if (inView) {
            animationFrame = requestAnimationFrame(animate);
        }

        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, inView]);
    // const navigate = useNavigate();


    return (
        <span ref={ref}>
            {prefix}{Math.floor(count).toLocaleString()}{suffix}
        </span>
    );
};

const EndingHunger = () => {
    // const navigate = useNavigate();

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);


    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <div className="relative min-h-screen">
                <div className="absolute inset-0 overflow-hidden">
                    <video 
                        autoPlay 
                        loop 
                        muted 
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ filter: 'brightness(0.3)' }}
                    >
                        <source src="/video.mp4" type="video/mp4" />
                    </video>
                </div>

                {/* Hero Content */}
                <div className="relative h-screen flex items-center">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8" data-aos="fade-up">
                                <span className="text-emerald-400">Ending Hunger</span>
                                <br />
                                in Our Community
                            </h1>
                            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed" data-aos="fade-up" data-aos-delay="100">
                                Join us in our mission to create a hunger-free community through compassion, 
                                action, and sustainable solutions.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
                                <button className="px-8 py-4 bg-emerald-600 text-white rounded-full text-lg font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105" onClick ={()=> window.location.href = "/donate"}>
                                    Make a Donation
                                </button>
                                <button className="px-8 py-4 bg-white/10 text-white rounded-full text-lg font-semibold hover:bg-white/20 transition-all backdrop-blur-sm">
                                    Volunteer With Us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>

            {/* Impact Section */}
            <div className="bg-white py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16" data-aos="fade-up">
                        Our Impact
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {impactData.map((item, index) => (
                            <div
                                key={item.id}
                                className={`${item.color} rounded-2xl p-6 transform transition-all duration-300 hover:-translate-y-2`}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className="bg-white/50 rounded-xl p-4 backdrop-blur-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        {item.icon}
                                        <div className="text-3xl font-bold">
                                            <CountUpNumber
                                                end={parseFloat(item.number.replace(/,/g, ''))}
                                                prefix={item.prefix || ''}
                                                suffix={item.plus ? '+' : ''}
                                            />
                                        </div>
                                    </div>
                                    <p className="text-lg font-medium">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EndingHunger;