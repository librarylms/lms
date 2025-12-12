/**
 * Books.jsx - Books Management Page Component
 * 
 * This page handles all book-related operations:
 * - Display books in a responsive grid layout
 * - Search books by title or author
 * - Filter books by category
 * - Add new books via modal form
 * - Edit existing books
 * - Delete books with confirmation
 */

import { useState } from 'react'
import Modal from '../components/Modal'
import '../styles/books.css'

/**
 * Initial demo data for books
 * In a real application, this would come from a database via API
 * Each book has: id, title, author, category, isbn, quantity, available, description
 */
const initialBooks = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', isbn: '978-0743273565', quantity: 5, available: 3, description: 'A story of the mysteriously wealthy Jay Gatsby and his love for Daisy Buchanan.' },
  { id: 2, title: '1984', author: 'George Orwell', category: 'Dystopian', isbn: '978-0451524935', quantity: 8, available: 6, description: 'A dystopian social science fiction novel and cautionary tale.' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', isbn: '978-0061120084', quantity: 4, available: 0, description: 'The unforgettable novel of a childhood in a sleepy Southern town.' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', isbn: '978-0141439518', quantity: 6, available: 4, description: 'A romantic novel of manners following Elizabeth Bennet.' },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', isbn: '978-0316769488', quantity: 3, available: 2, description: 'The story of Holden Caulfield, a teenage boy dealing with complex emotions.' },
  { id: 6, title: 'Lord of the Flies', author: 'William Golding', category: 'Fiction', isbn: '978-0399501487', quantity: 5, available: 5, description: 'A group of boys stranded on an uninhabited island and their disastrous attempt to govern themselves.' },
]

// Available categories for filtering and form dropdown
const categories = ['All', 'Fiction', 'Dystopian', 'Romance', 'Science', 'History', 'Biography']

/**
 * Books Component - Main functional component
 */
function Books() {
  // State for managing books list
  const [books, setBooks] = useState(initialBooks)
  
  // State for search and filter functionality
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  // State for modal visibility and editing mode
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null) // null = adding new, object = editing
  
  // Form data state for add/edit modal
  const [formData, setFormData] = useState({
    title: '', author: '', category: 'Fiction', isbn: '', quantity: 1, description: ''
  })

  /**
   * Filter books based on search term and selected category
   * Uses Array.filter() to create a new array with matching books
   */
  const filteredBooks = books.filter(book => {
    // Check if title or author contains search term (case-insensitive)
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase())
    // Check if category matches (or 'All' is selected)
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  /**
   * Opens modal for adding a new book
   * Resets form data and clears editing state
   */
  const openAddModal = () => {
    setEditingBook(null)
    setFormData({ title: '', author: '', category: 'Fiction', isbn: '', quantity: 1, description: '' })
    setIsModalOpen(true)
  }

  /**
   * Opens modal for editing an existing book
   * Pre-fills form with book's current data
   * @param {object} book - The book object to edit
   */
  const openEditModal = (book) => {
    setEditingBook(book)
    setFormData({ ...book })
    setIsModalOpen(true)
  }

  /**
   * Handles form submission for both add and edit operations
   * Updates the books array accordingly
   * @param {Event} e - Form submission event
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingBook) {
      // Update existing book - map through and replace matching book
      setBooks(books.map(b => b.id === editingBook.id ? { ...formData, id: editingBook.id, available: formData.quantity } : b))
    } else {
      // Add new book with generated ID and set available = quantity
      setBooks([...books, { ...formData, id: Date.now(), available: formData.quantity }])
    }
    setIsModalOpen(false)
  }

  /**
   * Handles book deletion with confirmation
   * @param {number} id - ID of book to delete
   */
  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(b => b.id !== id))
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>📚 Books Collection</h1>
          <p className="text-muted">Manage your library's book inventory</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          ➕ Add New Book
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search books by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {filteredBooks.map(book => (
          <div key={book.id} className="book-card">
            <div className="book-cover">
              <span className="book-cover-icon">📖</span>
              <span className="book-category-tag">{book.category}</span>
            </div>
            <div className="book-content">
              <h3 className="book-title">{book.title}</h3>
              <p className="book-author">by {book.author}</p>
              <div className="book-meta">
                <span className="book-meta-item">📄 ISBN: {book.isbn}</span>
              </div>
              <p className="book-description">{book.description}</p>
              <div className="book-footer">
                <div className="book-availability">
                  <span className={`availability-dot ${book.available > 0 ? 'available' : 'unavailable'}`}></span>
                  <span className={`availability-text ${book.available > 0 ? 'available' : 'unavailable'}`}>
                    {book.available > 0 ? `${book.available} of ${book.quantity} available` : 'Not available'}
                  </span>
                </div>
                <div className="book-actions">
                  <button className="btn btn-sm btn-secondary" onClick={() => openEditModal(book)}>✏️</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.id)}>🗑️</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <h3>No books found</h3>
          <p>Try adjusting your search or add a new book</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingBook ? 'Edit Book' : 'Add New Book'}
      >
        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter book title"
              required
            />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="Enter author name"
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>ISBN</label>
            <input
              type="text"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              placeholder="Enter ISBN"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter book description"
              rows="3"
            />
          </div>
          <div className="modal-footer" style={{ margin: '0 -24px -24px', padding: '16px 24px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingBook ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Books
