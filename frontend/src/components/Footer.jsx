import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full opacity-10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Contact Info</h3>
            <div className="space-y-4">
              <div className="group flex items-start gap-3 transition-transform duration-300 hover:translate-x-2">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <p className="text-gray-300 text-sm leading-relaxed">FreeFoodHub, DP block SaltLake Sector V Kolkata - 34</p>
              </div>
              <div className="group flex items-center gap-3 transition-transform duration-300 hover:translate-x-2">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+918946787878" className="text-gray-300 text-sm hover:text-blue-400 transition-colors">
                  +91-89467878
                </a>
              </div>
              <div className="group flex items-center gap-3 transition-transform duration-300 hover:translate-x-2">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:freefoodhub@ffhub.com" className="text-gray-300 text-sm hover:text-blue-400 transition-colors">
                  freefoodhub@ffhub.com
                </a>
              </div>
              
              {/* Social Links */}
              <div className="flex gap-4 pt-6">
                {[
                  { Icon: Facebook, href: "#facebook", label: "Facebook" },
                  { Icon: Twitter, href: "#twitter", label: "Twitter" },
                  { Icon: Instagram, href: "#instagram", label: "Instagram" },
                  { text: "in", href: "#linkedin", label: "LinkedIn" }
                ].map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-gray-800/50 p-2.5 rounded-full hover:bg-blue-500 hover:scale-110 transition-all duration-300"
                  >
                    {social.Icon ? (
                      <social.Icon className="w-5 h-5 text-gray-300" />
                    ) : (
                      <span className="text-sm font-semibold text-gray-300">{social.text}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Get Food */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Get Food</h3>
            <ul className="space-y-3">
              {[
                { text: "Call Fresh", href: "/about" },
                { text: "Meal for Kids", href: "#blog" },
                { text: "Nutrition Center", href: "#teacher" },
                { text: "Healthy Diet", href: "/courses" },
                { text: "Free Food Center", href: "/contact" }
              ].map(({ text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="text-gray-300 text-sm hover:text-blue-400 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Impact */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Impact</h3>
            <ul className="space-y-3">
              {[
                { text: "Our Works", href: "#training" },
                { text: "Documentation", href: "#documentation" },
                { text: "Stories", href: "#customers" },
                { text: "Our Partners", href: "#helpcenter" }
              ].map(({ text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="text-gray-300 text-sm hover:text-blue-400 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Support</h3>
            <div className="space-y-4">
              <a href="#playstore" className="block transition-transform duration-300 hover:scale-105">
                <img
                  src="/api/placeholder/200/60"
                  alt="Get it on Google Play"
                  className="w-40 rounded-lg shadow-lg"
                />
              </a>
              <a href="#appstore" className="block transition-transform duration-300 hover:scale-105">
                <img
                  src="/api/placeholder/200/60"
                  alt="Download on App Store"
                  className="w-40 rounded-lg shadow-lg"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 <span className="text-blue-400">FreeFoodHub</span>. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="mt-4 md:mt-0 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1"
              title="Go to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;