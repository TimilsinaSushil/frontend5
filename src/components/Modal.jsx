import  { useEffect, useRef } from 'react';

export default function Modal({ isOpen, onClose, title, data = null, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;

    if (isOpen) {
      dialogElement.showModal();
    } else {
      dialogElement.close();
    }
  }, [isOpen]);

  return (
    <dialog 
      ref={dialogRef} 
      onClose={onClose}
     
      className={`fixed inset-0 w-full h-full bg-black/50 backdrop-blur-sm p-4 border-none outline-none ${
        isOpen ? 'flex items-center justify-center' : 'hidden'
      }`}
    >
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6 text-gray-800">
        
    
        <button 
          onClick={onClose} 
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors text-xl font-bold"
        >
          ✕
        </button>
        
        {title && (
          <h3 className="font-bold text-xl text-gray-900 border-b pb-3 mb-4">
            {title}
          </h3>
        )}
        
        <div className="text-gray-600">
          {children}
        </div>
      </div>
    </dialog>
  );
}