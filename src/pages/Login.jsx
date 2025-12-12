/**
 * Login.jsx - User Login Page
 * 
 * Handles user authentication for the Library Pro application.
 * This is a demo implementation without backend - any email/password works.
 * 
 * Features:
 * - Email and password input fields
 * - Form validation (checks for empty fields)
 * - Loading state during submission
 * - Error message display
 * - Link to registration page
 * - Split-screen design with branding on left
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../App'  // Custom auth hook from App context
import '../styles/auth.css'

function Login() {
  // Form state management
  const [email, setEmail] = useState('')        // User's email input
  const [password, setPassword] = useState('')  // User's password input
  const [error, setError] = useState('')        // Error message to display
  const [loading, setLoading] = useState(false) // Loading spinner state
  const { login } = useAuth()                   // Login function from auth context

  /**
   * Handle form submission
   * Validates input and calls login function from auth context
   */
  const handleSubmit = async (e) => {
    e.preventDefault()  // Prevent page reload
    setError('')        // Clear previous errors
    setLoading(true)    // Show loading state

    try {
      // Basic validation - check for empty fields
      if (!email || !password) {
        throw new Error('Please fill in all fields')
      }
      // Call login from auth context (demo - accepts any credentials)
      login(email, password)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)  // Hide loading state
    }
  }

  return (
    // Split-screen layout: branding left, form right
    <div className="auth-page">
      {/* Left side - Branding and features list */}
      <div className="auth-left">
        <div className="auth-brand">
          <h1>📚 Library Pro</h1>
          <p>Your Complete Library Management Solution</p>
        </div>
        {/* Feature highlights */}
        <ul className="auth-features">
          <li><span>📖</span> Manage thousands of books effortlessly</li>
          <li><span>👥</span> Track member activities and borrowings</li>
          <li><span>📊</span> Generate insightful reports</li>
          <li><span>🔔</span> Automated overdue notifications</li>
          <li><span>🔐</span> Secure role-based access control</li>
        </ul>
      </div>

      {/* Right side - Login form */}
      <div className="auth-right">
        <div className="auth-card">
          {/* Form header */}
          <div className="auth-header">
            <h2>Welcome Back</h2>
            <p>Sign in to continue to your dashboard</p>
          </div>

          {/* Error message display (conditionally rendered) */}
          {error && <div className="alert alert-error">⚠️ {error}</div>}

          {/* Login form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {/* Email input field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password input field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Submit button - shows loading text when submitting */}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Footer with link to registration page */}
          <div className="auth-footer">
            <p>Don't have an account? <Link to="/register">Create one</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
