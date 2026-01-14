const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      
      {/* Modal Box */}
      <div className="relative w-full max-w-sm p-6 bg-white shadow-lg rounded-xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute text-xl text-gray-500 top-3 right-3 hover:text-black"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  )
}

export default Modal
