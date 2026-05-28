import React from 'react'
import { useNavigate } from 'react-router-dom'

const VerifyEmail = () => {
  const navigate = useNavigate(); // Hook for programmatic navigation

  const handleLoginRedirect = () => {
    navigate('/login'); // Replace '/login' with the correct route
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <h1 className='text-3xl font-semibold text-center mt-16'>
        Email is verified, you can login to the page
      </h1>
      <button 
        className='mt-8 bg-blue-500 text-white p-2 px-4 rounded hover:bg-blue-600 transition'
        onClick={handleLoginRedirect}
      >
        Go to login
      </button>
    </div>
  )
}

export default VerifyEmail;
