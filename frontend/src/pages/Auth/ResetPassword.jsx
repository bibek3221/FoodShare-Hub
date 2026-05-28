
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'
import {
    showSuccessToast,
    showErrorToast,
} from "../../components/ui/utils/ToastService";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';

const ResetPassword = () => {

    const [newPassword, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate();
    const { token } = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!token) {
            showErrorToast("Invalid or expired reset token.");
            navigate('/forgotpassword');
            // alert('Invalid or expired reset token.') 
            return;
        }


        if (confirmPassword && newPassword !== confirmPassword) {
            setError('Passwords do not match')
            showErrorToast("Passwords do not match")
            return
        }

        console.log(newPassword , token)
        try {
            // Send a POST request to the server with the new password
            const response = await axios.post('http://localhost:5000/reset-password', {
                newPassword,
                token
            })
            if (response.data.message === "Invalid or expired reset token.") {
                showSuccessToast("Password Reset Successfully")
                alert('Password Reset Successfully')
                navigate('/login')
            } else if (response.data.message === 'Invalid or expired reset token.!') {
                setError('Invalid or expired reset token.')
                showErrorToast(error.response?.data?.message || "Invalid or expired reset token.");
            }else{
                // setError('An error occurred. Please try again later.')
                // alert(error.response?.data?.message || "Something went wrong. Please try again.");
                showSuccessToast("Password Reset Successfully")
                alert('Password Reset Successfully')
                navigate('/login')
            }
        }
        catch (error) {
            console.log(error)
        }
        // console.log('Password reset submitted:', { newPassword, confirmPassword })
        // Reset form after submission
        setPassword('')
        setConfirmPassword('')
    }

    return (
        <>
            <ToastContainer />
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-2xl font-bold mb-2 text-gray-800">Reset Password</h2>
                    <p className="text-gray-600 mb-6">Enter your new password below</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                New Password
                            </label>
                            <input
                                id="newPassword"
                                type="password"
                                value={newPassword}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm New Password
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        {error && (
                            <div className="flex items-center text-red-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <span className="text-sm">{error}</span>
                            </div>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out"
                        >
                            Reset Password
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ResetPassword
