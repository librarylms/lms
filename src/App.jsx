/**
 * App.jsx - Main Application Component
 * 
 * This is the root component of the Library Management System.
 * It handles:
 * - Routing configuration using React Router
 * - Authentication state management using Context API
 * - Protected routes that require login
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'

// Import layout and page components
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import Categories from './pages/Categories'
import Members from './pages/Members'
import Issues from './pages/Issues'

/**
 * Authentication Context
 * Provides authentication state and methods to all child components
 * This allows any component to access user data and auth functions
 */
const AuthContext = createContext(null)

/**
 * Custom hook to access authentication context
 * Usage: const { user, login, logout } = useAuth()
 */
export function useAuth() {
  return useContext(AuthContext)
}

/**
 * Main App Component
 * Sets up routing and authentication provider
 */
function App() {
  // Initialize user state from localStorage (persists across page refreshes)
  // Uses lazy initialization to only read localStorage once on mount
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  /**
   * Login function - Authenticates user
   * In a real app, this would make an API call to verify credentials
   * For demo purposes, accepts any email/password
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @returns {object} User data object
   */
  const login = (email, password) => {
    // Create user object from email (demo mode - no real authentication)
    const userData = {
      id: 1,
      name: email.split('@')[0], // Extract name from email
      email: email,
      role: 'admin' // Default role for demo
    }
    // Persist user data in localStorage for session persistence
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }

  /**
   * Register function - Creates new user account
   * In a real app, this would make an API call to create the user
   * @param {object} data - User registration data (name, email, password, role)
   * @returns {object} Created user data object
   */
  const register = (data) => {
    const userData = {
      id: Date.now(), // Use timestamp as unique ID for demo
      name: data.name,
      email: data.email,
      role: data.role || 'member' // Default to member role
    }
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }

  /**
   * Logout function - Clears user session
   * Removes user data from localStorage and resets state
   */
  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  /**
   * Application Routes Configuration
   * 
   * AuthContext.Provider - Makes auth state available to all child components
   * BrowserRouter - Enables client-side routing
   * 
   * Route Structure:
   * - /login - Public route, redirects to home if already logged in
   * - /register - Public route, redirects to home if already logged in  
   * - / - Protected route (requires login), renders Layout with nested routes
   *   - index (/) - Dashboard page
   *   - /books - Books management page
   *   - /categories - Categories management page
   *   - /members - Members management page
   *   - /issues - Book issues/returns page
   */
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      <BrowserRouter>
        <Routes>
          {/* Public routes - redirect to home if already authenticated */}
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          
          {/* Protected routes - redirect to login if not authenticated */}
          <Route path="/" element={user ? <Layout /> : <Navigate to="/login" />}>
            <Route index element={<Dashboard />} />
            <Route path="books" element={<Books />} />
            <Route path="categories" element={<Categories />} />
            <Route path="members" element={<Members />} />
            <Route path="issues" element={<Issues />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}

export default App
