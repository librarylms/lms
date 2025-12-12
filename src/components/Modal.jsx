/**
 * Modal.jsx - Reusable Modal Dialog Component
 * 
 * A generic modal component used throughout the app for:
 * - Adding new items (books, categories, members)
 * - Editing existing items
 * - Confirmation dialogs
 * 
 * Features:
 * - Backdrop overlay that closes modal on click
 * - Prevents event bubbling on modal content
 * - Animated appearance (defined in CSS)
 * 
 * Props:
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback when modal should close
 * @param {string} title - Modal header title
 * @param {ReactNode} children - Modal body content
 */

import { useState } from 'react'

function Modal({ isOpen, onClose, title, children }) {
  // Don't render anything if modal is not open
  if (!isOpen) return null

  return (
    // Overlay - clicking this closes the modal
    <div className="modal-overlay" onClick={onClose}>
      {/* Modal container - stopPropagation prevents closing when clicking inside */}
      <div className="modal" onClick={e => e.stopPropagation()}>
        {/* Modal Header with title and close button */}
        <div className="modal-header">
          <h2>{title}</h2>
          {/* Close button (×) */}
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        {/* Modal Body - renders children passed to component */}
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
