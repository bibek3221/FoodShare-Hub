import React, { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const PostCard = ({ post }) => {
  const sliderRef = useRef(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  const handleImageClick = (e) => {
    const { clientX, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    const middleX = rect.width / 2;

    if (clientX - rect.left < middleX) {
      sliderRef.current.slickPrev();
    } else {
      sliderRef.current.slickNext();
    }
  };

  if (!post) {
    return <div className="text-center text-lg mt-10">Loading...</div>;
  }
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getUTCDate();
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getUTCFullYear().toString().slice(-2);

    const suffix = (day) => {
      if (day > 3 && day < 21) return "th";
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    return `${day}${suffix(day)} ${month} '${year}`;
  };
  const { title, picture, content, ownerName, time , profile_pic} = post;

  return (
    <div className="p-4 m-2 sm:p-6 border-b border-gray-800 bg-white max-h-2xl max-w-full sm:max-w-lg md:max-w-xl mx-auto bg-white shadow-lg rounded-lg">
      <div className="flex items-center mb-4">
        <img
          src={profile_pic}
          alt="Profile"
          className="w-16 h-16 rounded-full mr-4  "
        />
        <div className="text-black">
          <p className="font-bold text-xl mb-1">
            {ownerName || "Anonymous"}{" "}
            <span className="text-blue-400 text-sm">
              · {new Date(time).toDateString()}
            </span>
          </p>
          <p className="text-gray-600 text-left">
            {content || "No content available."}
          </p>
        </div>
      </div>
      <Slider {...sliderSettings} ref={sliderRef}>
        {picture.map((imgUrl, index) => (
          <div
            key={index}
            className="relative cursor-pointer"
            onClick={handleImageClick}
          >
            <img
              src={imgUrl}
              alt={`Slide ${index + 1}`}
              className="w-full h-96 contain rounded-md"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PostCard;
