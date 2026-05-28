
import { useState } from 'react'
import axios from 'axios'
import { ToastContainer } from 'react-toastify'
import {
  showSuccessToast,
  showErrorToast,
} from "../../components/ui/utils/ToastService";
import "react-toastify/dist/ReactToastify.css"; 

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [mobileNumber, setNumber] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !mobileNumber) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    setError('')

    try {

      const response = await axios.post('http://localhost:5000/forgotpassword', { email, mobileNumber })
      if (response.data.message === 'Password reset link sent to your email.') {
        setSuccess(true)
        showSuccessToast("Password Reset Instructions Sent")
        
      } else {
        setError(response.data.message)
        showErrorToast("The provided email and name do not match our records.")
      }
    } catch (err) {
      setError('An error occurred. Please try again later.')
      showErrorToast("An error occurred. Please try again later.")
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Password Reset Instructions Sent
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Please check your email for further instructions.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
    <ToastContainer/>
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Forgot your password?
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          No worries, we'll send you reset instructions.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Mobile Number
              </label>
              <div className="mt-1">
                <input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="text"
                //   autoComplete="name"
                  required
                  value={mobileNumber}
                  onChange={(e) => setNumber(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm">{error}</div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send reset instructions'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>
  )
}

