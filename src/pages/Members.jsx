/**
 * Members.jsx - Library Members Management Page
 * 
 * Manages library member records and memberships.
 * Uses in-memory state - changes are lost on page refresh.
 * 
 * Features:
 * - Display members in a table with avatars (initials)
 * - Search by name, email, or membership number
 * - Filter by membership status (active/inactive)
 * - Add new members with auto-generated membership numbers
 * - Edit existing member details
 * - Delete members with confirmation
 * - Shows membership dates, books issued count
 * 
 * Each member has: id, name, email, phone, membershipNumber, joinDate, expiryDate, isActive, booksIssued
 */

import { useState } from 'react'
import Modal from '../components/Modal'
import '../styles/members.css'

// Demo member data - simulates database records
const initialMembers = [
  { id: 1, name: 'John Doe', email: 'john.doe@email.com', phone: '555-0101', membershipNumber: 'MEM001', joinDate: '2024-01-15', expiryDate: '2025-01-15', isActive: true, booksIssued: 3 },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@email.com', phone: '555-0102', membershipNumber: 'MEM002', joinDate: '2024-02-20', expiryDate: '2025-02-20', isActive: true, booksIssued: 1 },
  { id: 3, name: 'Bob Wilson', email: 'bob.wilson@email.com', phone: '555-0103', membershipNumber: 'MEM003', joinDate: '2024-03-10', expiryDate: '2025-03-10', isActive: true, booksIssued: 5 },
  { id: 4, name: 'Alice Brown', email: 'alice.brown@email.com', phone: '555-0104', membershipNumber: 'MEM004', joinDate: '2023-06-15', expiryDate: '2024-06-15', isActive: false, booksIssued: 0 },
  { id: 5, name: 'Charlie Davis', email: 'charlie.d@email.com', phone: '555-0105', membershipNumber: 'MEM005', joinDate: '2024-05-22', expiryDate: '2025-05-22', isActive: true, booksIssued: 2 },
  { id: 6, name: 'Eva Martinez', email: 'eva.m@email.com', phone: '555-0106', membershipNumber: 'MEM006', joinDate: '2024-07-01', expiryDate: '2025-07-01', isActive: true, booksIssued: 0 },
]

function Members() {
  // State management
  const [members, setMembers] = useState(initialMembers)           // All members
  const [searchTerm, setSearchTerm] = useState('')                 // Search input value
  const [statusFilter, setStatusFilter] = useState('all')          // Filter: all, active, inactive
  const [isModalOpen, setIsModalOpen] = useState(false)            // Modal visibility
  const [editingMember, setEditingMember] = useState(null)         // Member being edited (null = adding new)
  const [formData, setFormData] = useState({                       // Form state
    name: '', email: '', phone: '', isActive: true
  })

  /**
   * Filter members based on search term and status filter
   * Searches across name, email, and membership number
   */
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.membershipNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && member.isActive) ||
                         (statusFilter === 'inactive' && !member.isActive)
    return matchesSearch && matchesStatus
  })

  /**
   * Open modal for adding a new member
   * Resets form data to defaults
   */
  const openAddModal = () => {
    setEditingMember(null)
    setFormData({ name: '', email: '', phone: '', isActive: true })
    setIsModalOpen(true)
  }

  /**
   * Open modal for editing an existing member
   * Populates form with member data
   */
  const openEditModal = (member) => {
    setEditingMember(member)
    setFormData({ name: member.name, email: member.email, phone: member.phone, isActive: member.isActive })
    setIsModalOpen(true)
  }

  /**
   * Handle form submission for add/edit
   * Generates membership number and dates for new members
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingMember) {
      // Update existing member
      setMembers(members.map(m => 
        m.id === editingMember.id ? { ...m, ...formData } : m
      ))
    } else {
      // Add new member with auto-generated data
      const newMember = {
        ...formData,
        id: Date.now(),
        membershipNumber: `MEM${String(members.length + 1).padStart(3, '0')}`,  // Auto-generate: MEM007, MEM008...
        joinDate: new Date().toISOString().split('T')[0],                       // Today's date
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],  // 1 year from now
        booksIssued: 0
      }
      setMembers([...members, newMember])
    }
    setIsModalOpen(false)
  }

  /**
   * Delete a member with confirmation
   */
  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this member?')) {
      setMembers(members.filter(m => m.id !== id))
    }
  }

  /**
   * Get initials from full name for avatar display
   * Example: "John Doe" => "JD"
   */
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  /**
   * Format date string for display
   * Example: "2024-01-15" => "Jan 15, 2024"
   */
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric' 
    })
  }

  /**
   * Check if membership has expired
   * Returns true if expiry date is in the past
   */
  const isExpired = (dateStr) => new Date(dateStr) < new Date()
  
  /**
   * Check if membership is expiring soon (within 30 days)
   * Used to show warning badges
   */
  const isExpiringSoon = (dateStr) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = (date - now) / (1000 * 60 * 60 * 24)
    return diff > 0 && diff < 30
  }

  return (
    <div>
      {/* Page header with title and add button */}
      <div className="page-header">
        <div>
          <h1>👥 Members</h1>
          <p className="text-muted">Manage library members and their memberships</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          ➕ Add Member
        </button>
      </div>

      {/* Search and filter controls */}
      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name, email or membership ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {/* Status filter dropdown */}
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Members</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Members data table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Membership ID</th>
              <th>Contact</th>
              <th>Join Date</th>
              <th>Expiry Date</th>
              <th>Books</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map(member => (
              <tr key={member.id}>
                <td>
                  <div className="member-info">
                    <div className="member-avatar">{getInitials(member.name)}</div>
                    <div>
                      <div className="member-name">{member.name}</div>
                      <div className="member-email">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td><span className="membership-number">{member.membershipNumber}</span></td>
                <td>{member.phone}</td>
                <td>{formatDate(member.joinDate)}</td>
                <td>
                  <span className={`expiry-date ${isExpired(member.expiryDate) ? 'expired' : isExpiringSoon(member.expiryDate) ? 'expiring-soon' : ''}`}>
                    {formatDate(member.expiryDate)}
                    {isExpired(member.expiryDate) && ' (Expired)'}
                  </span>
                </td>
                <td>{member.booksIssued}</td>
                <td>
                  <div className="member-status">
                    <span className={`status-indicator ${member.isActive ? 'active' : 'inactive'}`}></span>
                    {member.isActive ? 'Active' : 'Inactive'}
                  </div>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="btn btn-sm btn-secondary" onClick={() => openEditModal(member)}>✏️</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(member.id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredMembers.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3>No members found</h3>
          <p>Try adjusting your search or add a new member</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMember ? 'Edit Member' : 'Add New Member'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter full name"
              required
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email address"
              required
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter phone number"
            />
          </div>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                style={{ width: 'auto' }}
              />
              Active Member
            </label>
          </div>
          <div className="modal-footer" style={{ margin: '0 -24px -24px', padding: '16px 24px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingMember ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Members
