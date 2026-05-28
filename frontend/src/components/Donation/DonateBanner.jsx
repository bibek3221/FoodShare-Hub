import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DonationPage = () => {
  const navigate = useNavigate();
  const donateNow = () =>{
    navigate("/donateform")
  }

  return (
    <div className="relative h-screen mt-16">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          // backgroundImage: "url(https://shorturl.at/uqqW7)",
          backgroundImage: "url(https://res.cloudinary.com/dndqpr3wv/image/upload/v1736511227/ai1hfayemtmmr5dk6e6w.jpg)",
          filter: "brightness(60%)"
        }}
      />
      
      {/* Content Overlay */}
      <div className="relative z-10 h-full  mb-5 flex flex-col justify-between">
        {/* Main Content */}
        <div className="pt-40 px-8">
          <h1 className="text-white text-5xl font-bold leading-tight mb-4">
            Your Donation<br />is Others Inspiration
          </h1>
          <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition duration-300" onClick={donateNow}>
            DONATE NOW
          </button>
        </div>
        
        {/* Bottom Gradient Bar */}
        <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500  p-4 flex items-center justify-between">
          <p className="text-white text-xl font-semibold">
            Please Help them and Donate now
          </p>
          <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition duration-300" onClick={donateNow}>
            DONATE NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;