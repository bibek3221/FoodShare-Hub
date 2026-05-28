import React from 'react';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

const founders = [
    {
        name: "James Anderson",
        role: "Founder & Director",
        image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737143806/wzpxfnk3j1xg1ho6cg4x.jpg",
        bio: "Visionary leader with 15+ years of experience in non-profit organizations",
        social: {
            linkedin: "#",
            twitter: "#",
            facebook: "#"
        }
    },
    {
        name: "Victoria Chen",
        role: "Managing Director",
        image:"https://res.cloudinary.com/dndqpr3wv/image/upload/v1737143806/xheuogtaklnm9gz2td3y.jpg",
        bio: "Former NGO executive passionate about creating sustainable impact",
        social: {
            linkedin: "#",
            twitter: "#",
            facebook: "#"
        }
    },
    {
        name: "Isabella Martinez",
        role: "Operations Director",
        image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737143806/unhrbecesxcptmv97bd9.jpg",
        bio: "Experienced in scaling community outreach programs",
        social: {
            linkedin: "#",
            twitter: "#",
            facebook: "#"
        }
    },
    {
        name: "Elizabeth Taylor",
        role: "Community Relations",
        image: "https://res.cloudinary.com/dndqpr3wv/image/upload/v1737143806/mjz2wmdscwh8i6jfecf3.jpg",
        bio: "Dedicated to building strong community partnerships",
        social: {
            linkedin: "#",
            twitter: "#",
            facebook: "#"
        }
    }
];

const SocialIcon = ({ Icon, href }) => (
    <a 
        href={href} 
        className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full transition-colors duration-300"
        target="_blank" 
        rel="noopener noreferrer"
    >
        <Icon className="w-5 h-5 text-white" />
    </a>
);

const FounderSection = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-sm font-semibold text-emerald-600 tracking-wider uppercase mb-3">
                        Our Leadership
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Meet the Visionaries
                    </h3>
                    <p className="text-lg text-gray-600">
                        United by a shared vision of ending hunger, our founders bring diverse expertise 
                        and unwavering commitment to creating lasting change in our community.
                    </p>
                </div>

                {/* Founders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {founders.map((founder) => (
                        <div 
                            key={founder.name}
                            className="group relative bg-white rounded-2xl shadow-lg  transition-shadow duration-300"
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden rounded-t-2xl aspect-[4/5]">
                                <img
                                    src={founder.image}
                                    alt={founder.name}
                                    className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-110"
                                />
                                {/* Dark Overlay - Always visible but more prominent on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-10 group-hover:opacity-40 transition-opacity duration-300" />
                                
                                {/* Social Icons */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4 translate-y-10 opacity-10 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                                    <SocialIcon Icon={Facebook} href={founder.social.facebook} />
                                    <SocialIcon Icon={Twitter} href={founder.social.twitter} />
                                    <SocialIcon Icon={Linkedin} href={founder.social.linkedin} />
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="p-6">
                                <h4 className="text-xl font-semibold text-gray-900">{founder.name}</h4>
                                <p className="text-emerald-600 font-medium mb-2">{founder.role}</p>
                                <p className="text-gray-600 text-sm">{founder.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FounderSection;