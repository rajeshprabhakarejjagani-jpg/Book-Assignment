import { X, BookOpen, User, Building, Calendar, Hash } from 'lucide-react';

const ViewModal = ({ isOpen, onClose, book }) => {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-red-50 to-white rounded-t-2xl">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="text-red-600" size={24} />
            Book Details
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <BookOpen size={18} className="text-red-600 mt-1 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Title</p>
              <p className="text-gray-800 font-medium">{book.title}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <User size={18} className="text-red-600 mt-1 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Author</p>
              <p className="text-gray-800 font-medium">{book.author}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Building size={18} className="text-red-600 mt-1 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Publisher</p>
              <p className="text-gray-800 font-medium">{book.publisher}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar size={18} className="text-red-600 mt-1 shrink-0" />
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Published</p>
                <p className="text-gray-800 font-medium">{book.publishedDate}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Hash size={18} className="text-red-600 mt-1 shrink-0" />
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">ISBN</p>
                <p className="text-gray-800 font-medium font-mono text-sm">{book.isbn}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 pt-0">
          <button
            onClick={onClose}
            className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;