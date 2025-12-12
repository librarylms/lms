/**
 * Register.jsx - User Registration Page
 * 
 * Handles new user registration for Library Pro application.
 * This is a demo implementation - registration stores user in memory only.
 * 
 * Features:
 * - Form fields: name, email, password, confirm password, role selection
 * - Password validation (minimum 6 characters, must match confirmation)
 * - Loading state during submission
 * - Error message display
 * - Link to login page
 * - Split-screen design matching login page
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../App'  // Custom auth hook from App context
import '../styles/auth.css'

function Register() {
  // Form data state - all fields in single object for easier handling
  const [formData, setFormData] = useState({
    name: '',              // User's full name
    email: '',             // User's email address
    password: '',          // User's password
    confirmPassword: '',   // Password confirmation for validation
    role: 'member'         // Default role (member or admin)
  })
  const [error, setError] = useState('')        // Error message to display
  const [loading, setLoading] = useState(false) // Loading spinner state
  const { register } = useAuth()                // Register function from auth context

  /**
   * Handle input field changes
   * Updates formData state using computed property names
   */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  /**
   * Handle form submission
   * Validates passwords and calls register function
   */
  const handleSubmit = async (e) => {
    e.preventDefault()  // Prevent page reload
    setError('')        // Clear previous errors

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)  // Show loading state

    try {
      // Call register from auth context
      register(formData)
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)  // Hide loading state
    }
  }

  return (
    // Split-screen layout: branding left, form right
    <div className="auth-page">
      {/* Left side - Branding and features (same as login page) */}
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

      {/* Right side - Registration form */}
      <div className="auth-right">
        <div className="auth-card">
          {/* Form header */}
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join Library Pro today</p>
          </div>

          {/* Error message display (conditionally rendered) */}
          {error && <div className="alert alert-error">⚠️ {error}</div>}

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {/* Full Name input */}
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email input */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Role selection dropdown */}
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="member">Member</option>
                <option value="librarian">Librarian</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {/* Password input */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
              />
            </div>

            {/* Confirm Password input */}
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              />
            </div>

            {/* Submit button - shows loading text when submitting */}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Footer with link to login page */}
          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
