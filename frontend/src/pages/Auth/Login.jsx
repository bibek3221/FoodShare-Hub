import React, { useState } from "react";
import { User, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { ToastContainer } from "react-toastify";
import {
  showSuccessToast,
  showErrorToast,
} from "../../components/ui/utils/ToastService";
import "react-toastify/dist/ReactToastify.css"; 

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post("http://localhost:5000/login", {
        email: formData.username,
        password: formData.password,
      });
  
      if (response.data.message === "Login successful") {
        console.log("Success: Login successful!");
        showSuccessToast("Login successful!");
        const token = response.data.centerID;
        localStorage.setItem("authToken", token);
        navigate("/centerOwner");
      } else {
        showErrorToast("Invalid credentials for Center Owner!");
      }
    } catch (error) {
      console.log("Error during login for center owner:", error);
      try {
        const response = await axios.post("http://localhost:5000/admin/login", {
          email: formData.username,
          password: formData.password,
        });
  
        if (response.data.message === "Login successful") {
          showSuccessToast("Admin login successful!");
          // alert("Admin")
          const token = "Binod";
          localStorage.setItem("adminToken", token);
          navigate("/admin");
        } else {
          showErrorToast(response.data.message || "Invalid credentials for Admin!");
        }
      } catch (error) {
        console.error("Error during login:", error);
        showErrorToast("Login failed! Please check your email and password.");
      }
    }
  };  
  const goToHome = () => {
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const NewUser = () => {
    navigate("/registation");
  };
  return (
    <>
    <ToastContainer/>
    <div className="min-h-screen w-full relative flex items-center justify-center p-4" 
         style={{ 
           backgroundImage: "url('https://res.cloudinary.com/dndqpr3wv/image/upload/v1736512836/vnde76feeoz0ybl7c1dc.jpg')", 
           backgroundSize: "cover", 
           backgroundPosition: "center", 
           filter: "brightness(90%)" 
         }}>

        <button 
          onClick={goToHome} 
          className="absolute top-4 font-semibold right-4 bg-white text-black py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all hover:bg-gray-300"
        >
          Home
        </button>
      {/* Login Form */}
      <div className="relative w-full max-w-md p-8 backdrop-blur-md bg-white/50 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-semibold text-white text-center mb-8">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Input */}
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              className="w-full py-3 px-12 bg-white/70 rounded-lg text-black placeholder-black/60 focus:outline-none focus:ring-2 focus:ring-white/20"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black/60 h-5 w-5" />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full py-3 px-12 bg-white/70 rounded-lg text-black placeholder-black/60 focus:outline-none focus:ring-2 focus:ring-white/20"
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm text-white">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="rounded border-white/20 bg-white/10 focus:ring-0"
              />
              
            </label>
            <button type="button" className="hover:text-white/80" onClick={() => navigate("/forgotpassword")}>
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-transform transform hover:scale-105"
          >
            Login
          </button>

          {/* Register Link */}
          <div onClick={NewUser} className="text-center text-white font-bold">
            <p> <button type="button"  className="hover:text-white font-bold"> New user? Register ?</button></p>
          </div>
        </form>
      </div>
    </div>
    </>
  );
};

export default Login;
