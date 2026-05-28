import React, { useState, useEffect } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Label from "../ui/Label";
import { X, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const SimpleDonationForm = () => {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [error, setErrorMes] = useState("");


  useEffect(() => {
    if(name === '<empty string>'){
      setName(' ')
    }
    console.log(name)
    // console.log(typeof error)
    const loadScript = async () => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    };
    loadScript();
  }, []);


  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      console.log("Image selected:", file);
    } else {
      console.log("No file selected.");
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
  };

  const handleClose = () => {
    navigate("/donate");
  };

  const donateNow = async () => {
    if (!amount  ) {
      setErrorMessage("All fields are required, including the image.");
      alert("All fields are required!");
      return;
    }

    const options = {
      key: "rzp_test_wago2h32XS63pG", // Replace with your Razorpay key
      amount: amount * 100,
      currency: "INR",
      name: "FoodShear Hub",
      description: "Checking Razorpay Integration",
      image:
        "https://res.cloudinary.com/dndqpr3wv/image/upload/v1736595037/gk88fcoqol5tahx8cius.png",
      handler: async (response) => {
        // alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        const order_id = response.razorpay_payment_id;
        alert("Thank you for your donation ");

        try {

          const formData = new FormData();
          formData.append("order_id", order_id);
          formData.append("amount", amount);  

          // const donorName = name.trim() ? name : "Anonymous";
          if(name === '<empty string>'){
            formData.append("donorName", "Anonymous");
          }
          else {
            formData.append("donorName", name);
          }
          // formData.set("donorName", name);

          if (imageFile) {
            formData.append("profile_pic", imageFile);
          }
          // console.log("Form data:", formData);


          const res = await axios.post("http://localhost:5000/donate", formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });

          console.log("Response:", res.data);
          toast.success("Donation submitted successfully!");
          navigate("/donateThanku");
        } catch (error) {
          console.error("Error submitting donation:", error);
          setErrorMessage(
            error.response?.data?.message || "Error occurred while processing the donation."
          );
          toast.error("Failed to submit donation. Please try again.");
        }
      },
      prefill: {
        name: "FoodShear Hub",
        email: "foodshearhub@donate.org",
        contact: "9163096224",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", function (response) {
      alert(`Payment failed: ${response.error.description}`);
    });
    rzp.open();
  };

  return (
    <div className="w-full max-w-md mx-auto mt-24 p-6 bg-white shadow-lg rounded-xl relative">
      <button
        onClick={handleClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        aria-label="Close"
      >
        <X size={24} />
      </button>

      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Make a Donation</h2>

      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="profile-image" className="text-sm font-medium text-gray-700">
            Profile Image
          </Label>
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center group">
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Profile preview"
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-0 right-0 bg-white text-gray-600 rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <label
                  htmlFor="profile-image-input"
                  className="cursor-pointer flex flex-col items-center justify-center w-full h-full"
                >
                  <Upload size={24} className="text-gray-400" />
                  <span className="text-xs text-gray-500 mt-2">Upload Image</span>
                </label>
              )}
            </div>
          </div>
          <Input
            id="profile-image-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-gray-700">
            Name
          </Label>
          <Input
            id="name"
            placeholder="Enter your name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm font-medium text-gray-700">
            Amount to Donate
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              ₹
            </span>
            <Input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="Enter amount"
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
      </form>

      <div className="text-center mt-8">
        <button
          onClick={donateNow}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-300 ease-in-out transform hover:scale-102"
        >
          Donate Now
        </button>
      </div>
    </div>
  );
};

export default SimpleDonationForm;
