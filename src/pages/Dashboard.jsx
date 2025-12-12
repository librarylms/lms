/**
 * Dashboard.jsx - Main Dashboard Page Component
 * 
 * This is the home page shown after login.
 * Displays:
 * - Welcome message with user's name
 * - Statistics cards (total books, members, issues, categories)
 * - Recent activity table
 * - Overdue books alerts
 * - Quick action buttons
 */

import { useAuth } from '../App'

function Dashboard() {
  // Get current user from auth context
  const { user } = useAuth()

  /**
   * Statistics data for the dashboard cards
   * In a real app, this would come from an API call
   * Each stat has: id, label, value, icon, and type (for styling)
   */
  const stats = [
    { id: 1, label: 'Total Books', value: 2847, icon: '📚', type: 'books' },
    { id: 2, label: 'Active Members', value: 156, icon: '👥', type: 'members' },
    { id: 3, label: 'Books Issued', value: 89, icon: '📤', type: 'issues' },
    { id: 4, label: 'Categories', value: 24, icon: '📁', type: 'categories' },
  ]

  /**
   * Recent activities for the activity feed
   * Shows latest actions in the library system
   */
  const recentActivities = [
    { id: 1, action: 'Book Issued', book: 'The Great Gatsby', member: 'John Doe', time: '2 hours ago' },
    { id: 2, action: 'Book Returned', book: '1984', member: 'Jane Smith', time: '3 hours ago' },
    { id: 3, action: 'New Member', book: '', member: 'Bob Wilson', time: '5 hours ago' },
    { id: 4, action: 'Book Added', book: 'Pride and Prejudice', member: '', time: '1 day ago' },
    { id: 5, action: 'Book Issued', book: 'To Kill a Mockingbird', member: 'Alice Brown', time: '1 day ago' },
  ]

  /**
   * Overdue books that need attention
   * Shows books past their due date with days overdue
   */
  const overdueBooks = [
    { id: 1, book: 'The Catcher in the Rye', member: 'Mike Johnson', dueDate: 'Dec 5, 2025', days: 5 },
    { id: 2, book: 'Lord of the Flies', member: 'Sarah Davis', dueDate: 'Dec 7, 2025', days: 3 },
    { id: 3, book: 'Animal Farm', member: 'Tom Harris', dueDate: 'Dec 8, 2025', days: 2 },
  ]

  /**
   * Dashboard JSX Structure:
   * 1. Page Header - Welcome message
   * 2. Stats Grid - 4 statistic cards
   * 3. Dashboard Grid - Recent Activity and Overdue Books tables
   * 4. Quick Actions - Shortcut buttons for common tasks
   */
  return (
    <div>
      {/* Page Header with welcome message */}
      <div className="page-header">
        <div>
          <h1>👋 Welcome back, {user?.name || 'User'}!</h1>
          <p className="text-muted">Here's what's happening in your library today.</p>
        </div>
      </div>

      {/* Statistics Cards Grid - Displays key metrics */}
      <div className="stats-grid">
        {stats.map(stat => (
          <div key={stat.id} className={`stat-card ${stat.type}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              {/* Format large numbers with commas */}
              <div className="stat-number">{stat.value.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Two-column grid for activity and overdue tables */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* Recent Activity Card */}
        <div className="card">
          <div className="card-header">
            <h2 style={{ fontSize: '18px', margin: 0 }}>📋 Recent Activity</h2>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Details</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.map(activity => (
                  <tr key={activity.id}>
                    <td>
                      {/* Badge color based on action type */}
                      <span className={`badge badge-${
                        activity.action.includes('Issued') ? 'info' :
                        activity.action.includes('Returned') ? 'success' :
                        activity.action.includes('New') ? 'warning' : 'info'
                      }`}>
                        {activity.action}
                      </span>
                    </td>
                    <td>
                      {activity.book && <div style={{ fontWeight: 500 }}>{activity.book}</div>}
                      {activity.member && <div style={{ fontSize: '13px', color: 'var(--brown-400)' }}>{activity.member}</div>}
                    </td>
                    <td style={{ color: 'var(--brown-400)', fontSize: '13px' }}>{activity.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Overdue Books Alert Card */}
        <div className="card">
          <div className="card-header">
            <h2 style={{ fontSize: '18px', margin: 0, color: 'var(--danger)' }}>⚠️ Overdue Books</h2>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Member</th>
                  <th>Overdue</th>
                </tr>
              </thead>
              <tbody>
                {overdueBooks.map(item => (
                  <tr key={item.id} style={{ background: '#FFF8F7' }}>
                    <td style={{ fontWeight: 500 }}>{item.book}</td>
                    <td>{item.member}</td>
                    <td>
                      <span className="badge badge-danger">{item.days} days</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions Section - Common task shortcuts */}
      <div className="card" style={{ marginTop: '24px' }}>
        <div className="card-header">
          <h2 style={{ fontSize: '18px', margin: 0 }}>⚡ Quick Actions</h2>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary">📖 Add New Book</button>
            <button className="btn btn-secondary">👤 Register Member</button>
            <button className="btn btn-gold">📤 Issue Book</button>
            <button className="btn btn-success">📥 Return Book</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
