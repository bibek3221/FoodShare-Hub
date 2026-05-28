import React, { useState } from 'react';
import Slider from 'react-slick';
import { X, ChevronLeft, ChevronRight, Calendar, User, Trash2 } from 'lucide-react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { showSuccessToast, showErrorToast } from "../../components/ui/utils/ToastService";  // Import ToastService
import "react-toastify/dist/ReactToastify.css";

const AdminImagePanel = ({ newsposts }) => {
  const [posts, setPosts] = useState([newsposts]);

  const handleDeletePost = async (postId) => {
    setPosts(posts.filter(post => post._id !== postId));
    try {
      await axios.delete(`http://localhost:5000/newsfeed/${postId}`);
      showSuccessToast("Post deleted successfully!");
    } catch (error) {
      console.log("Error deleting post", error);
    }
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <>
      {posts.map((post) => (
        <div
          key={post._id}
          className="bg-white shadow-lg rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl relative"
        >
          <button
            onClick={() => handleDeletePost(post._id)}
            className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          <div className="p-6 bg-gray-50">
            {/* <h2 className="text-2xl font-semibold text-gray-800 mb-2">{post.content}</h2> */}
            <div className="flex items-center mb-2">
              <User className="w-5 h-5 text-black mr-2 font-semibold" />
              <p className="text-m text-black font-semibold">{post.ownerName}</p>
            </div>
            <div className="flex items-center mb-3">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <p className="text-sm text-gray-600">{new Date(post.time).toLocaleDateString()}</p>
            </div>
            <p className="text-sm text-gray-600 mb-2">{post.content}</p>
          </div>
          <Slider {...sliderSettings}>
            {post.picture.map((imageUrl, index) => (
              <div key={index} className="relative">
                <img
                  src={imageUrl}
                  alt={`${post.title} - Image ${index + 1}`}
                  className="w-full h-64 object-cover cursor-pointer mb-2"
                />
              </div>
            ))}
          </Slider>
        </div>
      ))}
    </>
  );
};

export default AdminImagePanel;
