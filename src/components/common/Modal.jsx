import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 h-screen">
        <div className="bg-amber-50 border border-zinc-700 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="flex justify-between items-center p-4 bg-green-800 ">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <button onClick={onClose} className="text-black hover:text-red-500">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-0 max-h-[80vh] overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    );
  };

  export default Modal;
