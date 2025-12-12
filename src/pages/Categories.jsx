/**
 * Categories.jsx - Book Categories Management Page
 * 
 * Manages book categories in the library system.
 * Uses in-memory state - changes are lost on page refresh.
 * 
 * Features:
 * - Display categories in a grid with icons and book counts
 * - Search/filter categories by name
 * - Add new categories with custom icons
 * - Edit existing category details
 * - Delete categories with confirmation
 * 
 * Each category has: id, name, description, bookCount, icon
 */

import { useState } from 'react'
import Modal from '../components/Modal'
import '../styles/categories.css'

// Demo category data - simulates database records
const initialCategories = [
  { id: 1, name: 'Fiction', description: 'Novels and literary fiction including classics and contemporary works', bookCount: 847, icon: '📖' },
  { id: 2, name: 'Non-Fiction', description: 'Factual books including memoirs, essays, and journalism', bookCount: 523, icon: '📰' },
  { id: 3, name: 'Science', description: 'Scientific literature covering physics, chemistry, biology and more', bookCount: 312, icon: '🔬' },
  { id: 4, name: 'History', description: 'Historical accounts, biographies of historical figures, and analysis', bookCount: 445, icon: '🏛️' },
  { id: 5, name: 'Biography', description: 'Life stories of notable individuals from various fields', bookCount: 198, icon: '👤' },
  { id: 6, name: 'Romance', description: 'Love stories and romantic fiction across all time periods', bookCount: 276, icon: '💕' },
  { id: 7, name: 'Mystery', description: 'Detective stories, crime fiction, and thriller novels', bookCount: 334, icon: '🔍' },
  { id: 8, name: 'Technology', description: 'Books on computers, programming, and technological advances', bookCount: 156, icon: '💻' },
]

function Categories() {
  // State management
  const [categories, setCategories] = useState(initialCategories)  // All categories
  const [searchTerm, setSearchTerm] = useState('')                  // Search input value
  const [isModalOpen, setIsModalOpen] = useState(false)             // Modal visibility
  const [editingCategory, setEditingCategory] = useState(null)      // Category being edited (null = adding new)
  const [formData, setFormData] = useState({ name: '', description: '', icon: '📁' })  // Form state

  // Available icons for category selection
  const icons = ['📖', '📰', '🔬', '🏛️', '👤', '💕', '🔍', '💻', '🎨', '🎵', '⚽', '🌍', '📚', '✨']

  // Filter categories based on search term
  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  /**
   * Open modal for adding a new category
   * Resets form data to defaults
   */
  const openAddModal = () => {
    setEditingCategory(null)
    setFormData({ name: '', description: '', icon: '📁' })
    setIsModalOpen(true)
  }

  /**
   * Open modal for editing an existing category
   * Populates form with category data
   */
  const openEditModal = (category) => {
    setEditingCategory(category)
    setFormData({ name: category.name, description: category.description, icon: category.icon })
    setIsModalOpen(true)
  }

  /**
   * Handle form submission for add/edit
   * Updates existing category or adds new one
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingCategory) {
      // Update existing category
      setCategories(categories.map(c => 
        c.id === editingCategory.id ? { ...c, ...formData } : c
      ))
    } else {
      // Add new category with generated ID and zero book count
      setCategories([...categories, { ...formData, id: Date.now(), bookCount: 0 }])
    }
    setIsModalOpen(false)
  }

  /**
   * Delete a category with confirmation
   * Shows browser confirm dialog before deletion
   */
  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(c => c.id !== id))
    }
  }

  return (
    <div>
      {/* Page header with title and add button */}
      <div className="page-header">
        <div>
          <h1>📁 Categories</h1>
          <p className="text-muted">Organize your books into categories</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          ➕ Add Category
        </button>
      </div>

      {/* Search input */}
      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories Grid - displays filtered categories */}
      <div className="categories-grid">
        {filteredCategories.map(category => (
          <div key={category.id} className="category-card">
            {/* Category icon */}
            <div className="category-icon">{category.icon}</div>
            <div className="category-info">
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
              {/* Book count badge */}
              <div className="category-count">
                <span>📚</span> {category.bookCount} books
              </div>
              {/* Action buttons: Edit and Delete */}
              <div className="category-actions" style={{ marginTop: '12px' }}>
                <button className="btn btn-sm btn-secondary" onClick={() => openEditModal(category)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(category.id)}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state - shown when no categories match search */}
      {filteredCategories.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📁</div>
          <h3>No categories found</h3>
          <p>Try adjusting your search or add a new category</p>
        </div>
      )}

      {/* Add/Edit Category Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Add New Category'}
      >
        <form onSubmit={handleSubmit}>
          {/* Category name input */}
          <div className="form-group">
            <label>Category Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter category name"
              required
            />
          </div>
          {/* Icon selector - grid of emoji buttons */}
          <div className="form-group">
            <label>Icon</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {icons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  style={{
                    width: '44px',
                    height: '44px',
                    fontSize: '20px',
                    border: formData.icon === icon ? '2px solid var(--brown-600)' : '2px solid var(--brown-100)',
                    borderRadius: 'var(--radius)',
                    background: formData.icon === icon ? 'var(--cream)' : 'var(--white)',
                    cursor: 'pointer'
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          {/* Description textarea */}
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter category description"
              rows="3"
            />
          </div>
          {/* Modal footer with action buttons */}
          <div className="modal-footer" style={{ margin: '0 -24px -24px', padding: '16px 24px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingCategory ? 'Save Changes' : 'Add Category'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Categories
