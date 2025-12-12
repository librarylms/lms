/**
 * Layout.jsx - Main Application Layout Component
 * 
 * This component provides the overall structure for authenticated pages:
 * - Sidebar navigation with links to all main pages
 * - User profile section with logout functionality
 * - Main content area where page components are rendered
 * - Responsive header with page title and current date
 * 
 * Uses React Router's Outlet to render child routes
 */

import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../App'
import '../styles/layout.css'

function Layout() {
  // Get current user and logout function from auth context
  const { user, logout } = useAuth()
  
  // Get current location to determine active page
  const location = useLocation()
  
  /**
   * Returns the page title based on current route
   * Used in the main header
   */
  const getPageTitle = () => {
    const path = location.pathname
    if (path === '/') return 'Dashboard'
    if (path === '/books') return 'Books Management'
    if (path === '/categories') return 'Categories'
    if (path === '/members') return 'Members'
    if (path === '/issues') return 'Book Issues'
    return 'Library'
  }

  /**
   * Navigation menu items configuration
   * Each item has: path (route), icon (emoji), label (display text)
   */
  const navItems = [
    { path: '/', icon: '🏠', label: 'Dashboard' },
    { path: '/books', icon: '📚', label: 'Books' },
    { path: '/categories', icon: '📁', label: 'Categories' },
    { path: '/members', icon: '👥', label: 'Members' },
    { path: '/issues', icon: '📋', label: 'Issues' },
  ]

  /**
   * Extracts initials from user's name for avatar display
   * Example: "John Doe" => "JD"
   * @param {string} name - User's full name
   * @returns {string} First letters of first two words, uppercase
   */
  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'
  }

  /**
   * Layout JSX Structure:
   * 
   * 1. Sidebar (fixed left):
   *    - Logo/Brand header
   *    - Navigation links (using NavLink for active state)
   *    - User profile card with avatar
   *    - Logout button
   * 
   * 2. Main Content (right side):
   *    - Header with page title and date
   *    - Page content area (Outlet renders child routes)
   */
  return (
    <div className="app-layout">
      {/* Left Sidebar - Fixed position navigation */}
      <aside className="sidebar">
        {/* Brand/Logo Section */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span>📚</span>
            <h1>Library Pro</h1>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-title">Main Menu</div>
            {/* Map through nav items to create links */}
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                // NavLink provides isActive prop for styling active link
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                // 'end' prop ensures exact match for root path
                end={item.path === '/'}
              >
                <span className="nav-link-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User Profile & Logout Section */}
        <div className="sidebar-footer">
          <div className="user-card">
            {/* Avatar with user initials */}
            <div className="user-avatar">
              {getInitials(user?.name)}
            </div>
            <div className="user-info">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-role">{user?.role || 'Member'}</div>
            </div>
          </div>
          {/* Logout button triggers auth logout function */}
          <button className="logout-btn" onClick={logout}>
            <span>🚪</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Page Header with title and current date */}
        <header className="main-header">
          <div className="header-title">{getPageTitle()}</div>
          <div className="header-date">
            {/* Format current date in readable format */}
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </header>

        {/* Page Content - Outlet renders the matched child route */}
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
