import React, { useState } from 'react';
import axios from 'axios';
import { Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import {
    showSuccessToast,
    showErrorToast,
} from "../../components/ui/utils/ToastService";
import "react-toastify/dist/ReactToastify.css";

const RegistrationForm = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        ownerName: '',
        centerName: '',
        address: '',
        email: '',
        pincode: '',
        mobileNumber: '',
        password: '',
        confirmPassword: '',
        services: '',
    });

    const [errors, setErrors] = useState({});
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
        setErrors((prev) => ({ ...prev, [name]: '' })); // Clear error on input change
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.ownerName) newErrors.ownerName = 'Owner name is required.';
        if (!formData.centerName) newErrors.centerName = 'Center name is required.';
        if (!formData.address) newErrors.address = 'Address is required.';
        if (!formData.email) newErrors.email = 'Email is required.';
        if (!formData.services) newErrors.services = 'Services offered are required.';
        if (!formData.pincode) newErrors.pincode = 'Pincode is required.';
        if (!formData.mobileNumber) newErrors.mobileNumber = 'Mobile number is required.';
        if (!formData.password) newErrors.password = 'Password is required.';
        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = 'Passwords do not match.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Return true if no errors
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const formDataObj = new FormData();
            Object.keys(formData).forEach((key) => {
                formDataObj.append(key, formData[key]);
            });

            const fileInput = document.querySelector('input[type="file"]');
            if (fileInput.files[0]) {
                formDataObj.append('image', fileInput.files[0]);
            } else {
                const basic_image = 'https://www.kindpng.com/picc/m/451-4517876_default-profile-hd-png-download.png';
                formDataObj.append('image', basic_image);
            }

            const response = await axios.post('http://localhost:5000/CenterOwnerRegistration', formDataObj, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log(response.data.message);
            showSuccessToast('Registration successful, a verification email has been sent to your email!');
            alert('Registration successful, a verification email has been sent to your email!');
            navigate('/login');
        } catch (error) {
            console.error('Error submitting form:', error);
            showErrorToast('User already exists or registration failed!');
        } finally {
            setLoading(false);
        }
    };

    const goToHome = () => {
        navigate('/');
    };


    return (
        <>
            <ToastContainer />
            <div
                className="min-h-screen w-full relative flex items-center justify-center p-4 bg-cover bg-center"
                style={{ backgroundImage: `url('https://res.cloudinary.com/dndqpr3wv/image/upload/v1736512836/vnde76feeoz0ybl7c1dc.jpg')` }}
            >
                <button
                    onClick={goToHome}
                    className="absolute top-4 font-semibold right-4 bg-white text-black py-2 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all hover:bg-gray-300">
                    Home
                </button>
                <div className="relative w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden">
                    <div className="p-8">
                        <h2 className="text-2xl font-bold  text-white mb-6">Food Center Registration</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Semi-white background around the image upload box */}
                            <div className="flex justify-center mb-6">
                                <div className="relative w-40 h-40 rounded-full bg-white  p-2 flex items-center justify-center">
                                    <div className="relative w-32 h-32 rounded-full overflow-hidden bg-white/30">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Profile Preview"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Upload className="w-8 h-8 text-white/60" />
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            id="image"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { name: 'ownerName', placeholder: 'Owner Name', type: 'text' },
                                    { name: 'password', placeholder: 'Password', type: 'password' },
                                    { name: 'centerName', placeholder: 'Center Name', type: 'text' },
                                    { name: 'confirmPassword', placeholder: 'Confirm Password', type: 'password' },
                                    { name: 'address', placeholder: 'Address', type: 'text' },
                                    { name: 'email', placeholder: 'Email Verified', type: 'email' },
                                    { name: 'services', placeholder: 'Services Offered', type: 'text' },
                                    { name: 'pincode', placeholder: 'Pincode', type: 'text' },
                                    { name: 'mobileNumber', placeholder: 'Mobile', type: 'tel' },
                                ].map(({ name, placeholder, type }) => (
                                    <div key={name} className="w-full">
                                        <input
                                            type={type}
                                            name={name}
                                            value={formData[name]}
                                            onChange={handleChange}
                                            placeholder={placeholder}
                                            className="w-full p-3 rounded-lg bg-white/10 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/20"
                                        />
                                        {errors[name] && (
                                            <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* White rounded button */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-8 py-3 bg-white text-blue-600 font-semibold hover:bg-gray-100 rounded-full shadow-md transition duration-200"
                                >
                                    {loading ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RegistrationForm;
