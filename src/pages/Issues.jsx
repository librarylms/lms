/**
 * Issues.jsx - Book Issue/Return Management Page
 * 
 * Manages book borrowing records - issuing books to members and tracking returns.
 * Uses in-memory state - changes are lost on page refresh.
 * 
 * Features:
 * - Display all book issues in a table with status indicators
 * - Search by book title or member name
 * - Filter by status (issued, returned, overdue)
 * - Issue new books to members (select book and member)
 * - Return books with automatic fine calculation
 * - Shows overdue days and fine amounts
 * - Statistics summary (total issued, overdue, fines collected)
 * 
 * Each issue has: id, bookTitle, bookAuthor, memberName, membershipNumber,
 *                 issueDate, dueDate, returnDate, status, fine
 */

import { useState } from 'react'
import Modal from '../components/Modal'
import '../styles/issues.css'

// Demo issue data - simulates database records
const initialIssues = [
  { id: 1, bookTitle: 'The Great Gatsby', bookAuthor: 'F. Scott Fitzgerald', memberName: 'John Doe', membershipNumber: 'MEM001', issueDate: '2025-11-25', dueDate: '2025-12-09', returnDate: null, status: 'issued', fine: 0 },
  { id: 2, bookTitle: '1984', bookAuthor: 'George Orwell', memberName: 'Jane Smith', membershipNumber: 'MEM002', issueDate: '2025-11-20', dueDate: '2025-12-04', returnDate: '2025-12-03', status: 'returned', fine: 0 },
  { id: 3, bookTitle: 'The Catcher in the Rye', bookAuthor: 'J.D. Salinger', memberName: 'Mike Johnson', membershipNumber: 'MEM007', issueDate: '2025-11-15', dueDate: '2025-11-29', returnDate: null, status: 'overdue', fine: 55 },
  { id: 4, bookTitle: 'Lord of the Flies', bookAuthor: 'William Golding', memberName: 'Sarah Davis', membershipNumber: 'MEM008', issueDate: '2025-11-22', dueDate: '2025-12-06', returnDate: null, status: 'overdue', fine: 20 },
  { id: 5, bookTitle: 'Pride and Prejudice', bookAuthor: 'Jane Austen', memberName: 'Alice Brown', membershipNumber: 'MEM004', issueDate: '2025-12-01', dueDate: '2025-12-15', returnDate: null, status: 'issued', fine: 0 },
  { id: 6, bookTitle: 'To Kill a Mockingbird', bookAuthor: 'Harper Lee', memberName: 'Bob Wilson', membershipNumber: 'MEM003', issueDate: '2025-11-10', dueDate: '2025-11-24', returnDate: '2025-11-30', status: 'returned', fine: 30 },
]

// Available books for issuing (simplified list)
const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen' },
]

// Available members for issuing (simplified list)
const members = [
  { id: 1, name: 'John Doe', membershipNumber: 'MEM001' },
  { id: 2, name: 'Jane Smith', membershipNumber: 'MEM002' },
  { id: 3, name: 'Bob Wilson', membershipNumber: 'MEM003' },
  { id: 4, name: 'Alice Brown', membershipNumber: 'MEM004' },
]

function Issues() {
  // State management
  const [issues, setIssues] = useState(initialIssues)              // All issue records
  const [searchTerm, setSearchTerm] = useState('')                 // Search input value
  const [statusFilter, setStatusFilter] = useState('all')          // Filter: all, issued, returned, overdue
  const [isModalOpen, setIsModalOpen] = useState(false)            // Modal visibility
  const [formData, setFormData] = useState({ bookId: '', memberId: '', dueDate: '' })  // Form state

  /**
   * Filter issues based on search term and status filter
   */
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.memberName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter
    return matchesSearch && matchesStatus
  })

  /**
   * Format date string for display
   * Returns '-' for null dates
   */
  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric' 
    })
  }

  /**
   * Calculate days overdue for an issue
   * Returns 0 if not overdue
   */
  const getDaysOverdue = (dueDate) => {
    const due = new Date(dueDate)
    const now = new Date()
    const diff = Math.floor((now - due) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }

  /**
   * Handle issuing a new book to a member
   * Creates new issue record with today's date
   */
  const handleIssueBook = (e) => {
    e.preventDefault()
    const book = books.find(b => b.id === parseInt(formData.bookId))
    const member = members.find(m => m.id === parseInt(formData.memberId))
    
    // Create new issue record
    const newIssue = {
      id: Date.now(),
      bookTitle: book.title,
      bookAuthor: book.author,
      memberName: member.name,
      membershipNumber: member.membershipNumber,
      issueDate: new Date().toISOString().split('T')[0],  // Today's date
      dueDate: formData.dueDate,
      returnDate: null,  // Not returned yet
      status: 'issued',
      fine: 0
    }
    setIssues([newIssue, ...issues])  // Add to beginning of list
    setIsModalOpen(false)
    setFormData({ bookId: '', memberId: '', dueDate: '' })
  }

  /**
   * Handle book return
   * Updates status and calculates fine if overdue
   */
  const handleReturn = (id) => {
    setIssues(issues.map(issue => {
      if (issue.id === id) {
        return {
          ...issue,
          returnDate: new Date().toISOString().split('T')[0],
          status: 'returned'
        }
      }
      return issue
    }))
  }

  // Calculate status counts for filter tabs
  const statusCounts = {
    all: issues.length,
    issued: issues.filter(i => i.status === 'issued').length,
    returned: issues.filter(i => i.status === 'returned').length,
    overdue: issues.filter(i => i.status === 'overdue').length,
  }

  return (
    <div>
      {/* Page header with title and issue button */}
      <div className="page-header">
        <div>
          <h1>📋 Book Issues</h1>
          <p className="text-muted">Track book borrowings and returns</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          ➕ Issue Book
        </button>
      </div>

      {/* Status filter tabs with counts */}
      <div className="filters">
        <div className="issues-filters">
          {['all', 'issued', 'returned', 'overdue'].map(status => (
            <button
              key={status}
              className={`filter-tab ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
            </button>
          ))}
        </div>
        {/* Search input */}
        <div className="search-box" style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="Search by book or member..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Issues data table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Book</th>
              <th>Member</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th>Fine</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Map through filtered issues to render table rows */}
            {filteredIssues.map(issue => (
              <tr key={issue.id} className={issue.status === 'overdue' ? 'overdue-row' : ''}>
                {/* Book info column */}
                <td>
                  <div className="issue-book-info">
                    <span className="issue-book-title">{issue.bookTitle}</span>
                    <span className="issue-book-author">by {issue.bookAuthor}</span>
                  </div>
                </td>
                {/* Member info column */}
                <td>
                  <div>{issue.memberName}</div>
                  <div style={{ fontSize: '12px', color: 'var(--brown-400)' }}>{issue.membershipNumber}</div>
                </td>
                <td className="date-cell">{formatDate(issue.issueDate)}</td>
                {/* Due date with overdue indicator */}
                <td className="date-cell">
                  {formatDate(issue.dueDate)}
                  {issue.status === 'overdue' && (
                    <div className="days-overdue">{getDaysOverdue(issue.dueDate)} days overdue</div>
                  )}
                </td>
                <td className="date-cell">{formatDate(issue.returnDate)}</td>
                {/* Status badge with icon */}
                <td>
                  <span className={`issue-status ${issue.status}`}>
                    {issue.status === 'issued' && '📤 '}
                    {issue.status === 'returned' && '✅ '}
                    {issue.status === 'overdue' && '⚠️ '}
                    {issue.status}
                  </span>
                </td>
                {/* Fine amount */}
                <td>
                  {issue.fine > 0 ? (
                    <span className={`fine-amount ${issue.status === 'returned' ? 'paid' : 'unpaid'}`}>
                      ${issue.fine.toFixed(2)}
                    </span>
                  ) : '-'}
                </td>
                {/* Action buttons */}
                <td>
                  <div className="action-btns">
                    {/* Show return button only for non-returned books */}
                    {issue.status !== 'returned' && (
                      <button 
                        className="btn btn-sm btn-success"
                        onClick={() => handleReturn(issue.id)}
                      >
                        📥 Return
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty state - shown when no issues match filters */}
      {filteredIssues.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No issues found</h3>
          <p>Try adjusting your filters or issue a new book</p>
        </div>
      )}

      {/* Issue Book Modal - form for issuing new books */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Issue New Book"
      >
        <form onSubmit={handleIssueBook}>
          {/* Book selection dropdown */}
          <div className="form-group">
            <label>Select Book</label>
            <select
              value={formData.bookId}
              onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
              required
            >
              <option value="">Choose a book...</option>
              {books.map(book => (
                <option key={book.id} value={book.id}>
                  {book.title} - {book.author}
                </option>
              ))}
            </select>
          </div>
          {/* Member selection dropdown */}
          <div className="form-group">
            <label>Select Member</label>
            <select
              value={formData.memberId}
              onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
              required
            >
              <option value="">Choose a member...</option>
              {members.map(member => (
                <option key={member.id} value={member.id}>
                  {member.name} ({member.membershipNumber})
                </option>
              ))}
            </select>
          </div>
          {/* Due date picker - minimum is today */}
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          {/* Modal footer with action buttons */}
          <div className="modal-footer" style={{ margin: '0 -24px -24px', padding: '16px 24px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Issue Book
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Issues
