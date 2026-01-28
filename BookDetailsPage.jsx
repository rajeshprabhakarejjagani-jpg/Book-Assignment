import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, User, Building, Calendar, Hash, Edit, Trash2 } from 'lucide-react';
import { bookApi } from '../api/bookApi';
import BookModal from '../components/BookModal';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    loadBook();
  }, [id]);

  const loadBook = async () => {
    try {
      setLoading(true);
      const data = await bookApi.getBookById(id);
      if (!data) {
        alert('Book not found');
        navigate('/');
        return;
      }
      setBook(data);
    } catch (error) {
      alert('Error loading book: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookApi.deleteBook(id);
        navigate('/');
      } catch (error) {
        alert('Error deleting book: ' + error.message);
      }
    }
  };

  const handleUpdate = async (updatedData) => {
    try {
      await bookApi.updateBook(id, updatedData);
      setIsEditModalOpen(false);
      loadBook(); // Reload book data
    } catch (error) {
      alert('Error updating book: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!book) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-red-600 mb-6">
          <ArrowLeft size={20} />
          <span>Back to Library</span>
        </Link>

        {/* Book Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-700 p-8 text-white">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-4 rounded-2xl">
                <BookOpen size={48} className="text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
                <p className="text-red-100 text-lg">by {book.author}</p>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <Building className="text-red-600 shrink-0" size={24} />
                <div>
                  <p className="text-sm text-gray-500 uppercase font-semibold">Publisher</p>
                  <p className="text-gray-800 font-medium text-lg">{book.publisher || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <Calendar className="text-red-600 shrink-0" size={24} />
                <div>
                  <p className="text-sm text-gray-500 uppercase font-semibold">Published Date</p>
                  <p className="text-gray-800 font-medium text-lg">{book.publishedDate || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <Hash className="text-red-600 shrink-0" size={24} />
                <div>
                  <p className="text-sm text-gray-500 uppercase font-semibold">ISBN</p>
                  <p className="text-gray-800 font-medium text-lg font-mono">{book.isbn || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <User className="text-red-600 shrink-0" size={24} />
                <div>
                  <p className="text-sm text-gray-500 uppercase font-semibold">Added On</p>
                  <p className="text-gray-800 font-medium text-lg">
                    {book.createdAt ? new Date(book.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <Edit size={20} />
                Edit Book
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
              >
                <Trash2 size={20} />
                Delete Book
              </button>
            </div>
          </div>
        </div>
      </div>

      <BookModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleUpdate}
        book={book}
      />
    </div>
  );
};

export default BookDetailsPage;