import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Plus, Search, Eye, Pencil, Trash2, Library } from 'lucide-react';
import { bookApi } from './api/bookApi';
import BookModal from './components/BookModal';
import ViewModal from './components/ViewModal';
import BookDetailsPage from './pages/BookDetailsPage';

// Home Component (Book List)
const Home = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await bookApi.getAllBooks();
      // If no books in storage, add default ones
      if (data.length === 0) {
        const defaultBooks = [
          {
            id: '1',
            title: "Test Book",
            author: "Test Author",
            publisher: "Test Publisher",
            publishedDate: "1/1/2020",
            isbn: "invalid-isbn!@#",
            createdAt: new Date().toISOString()
          },
          {
            id: '2',
            title: "Test Book",
            author: "Test Author",
            publisher: "Test Publisher",
            publishedDate: "1/1/2020",
            isbn: "invalid!@#$",
            createdAt: new Date().toISOString()
          }
        ];
        localStorage.setItem('library_books', JSON.stringify(defaultBooks));
        setBooks(defaultBooks);
      } else {
        setBooks(data);
      }
    } catch (error) {
      alert('Error loading books: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(book => 
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = async (bookData) => {
    try {
      await bookApi.createBook(bookData);
      await loadBooks(); // Reload from API
    } catch (error) {
      alert('Error adding book: ' + error.message);
    }
  };

  const handleEdit = async (bookData) => {
    try {
      await bookApi.updateBook(bookData.id, bookData);
      await loadBooks();
    } catch (error) {
      alert('Error updating book: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookApi.deleteBook(id);
        await loadBooks();
      } catch (error) {
        alert('Error deleting book: ' + error.message);
      }
    }
  };

  const openAddModal = () => {
    setCurrentBook(null);
    setIsModalOpen(true);
  };

  const openEditModal = (book) => {
    setCurrentBook(book);
    setIsModalOpen(true);
  };

  const openViewModal = (book) => {
    setCurrentBook(book);
    setIsViewOpen(true);
  };

  const handleSave = async (bookData) => {
    if (currentBook) {
      await handleEdit(bookData);
    } else {
      await handleAdd(bookData);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading library...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-3 rounded-xl">
                <Library className="text-red-600" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-red-600 tracking-tight">Library</h1>
                <p className="text-gray-500 mt-1">Manage your book collection</p>
              </div>
            </div>
            
            <button onClick={openAddModal} className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors shadow-sm">
              <Plus size={20} />
              <span>Add Book</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by author or title..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
              <span className="font-semibold text-red-600">{filteredBooks.length}</span>
              <span>of</span>
              <span className="font-semibold text-red-600">{books.length}</span>
              <span>books</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="bg-red-50 text-left text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">Title</th>
                  <th className="bg-red-50 text-left text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">Author</th>
                  <th className="bg-red-50 text-left text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">Publisher</th>
                  <th className="bg-red-50 text-left text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">Published Date</th>
                  <th className="bg-red-50 text-left text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">ISBN</th>
                  <th className="bg-red-50 text-center text-sm font-semibold text-gray-700 px-6 py-4 border-b border-red-100">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-2">
                        <Library size={48} className="text-gray-300" />
                        <p>No books found. Add your first book!</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredBooks.map((book) => (
                    <tr key={book.id} className="hover:bg-red-50/30 transition-colors border-b border-gray-100">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{book.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{book.publisher}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{book.publishedDate}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 font-mono">{book.isbn}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center justify-center gap-1">
                          <Link 
                            to={`/book/${book.id}`}
                            className="p-2 rounded-full hover:bg-blue-50 text-blue-600 hover:text-blue-800"
                            title="View Details"
                          >
                            <Eye size={18} />
                          </Link>
                          <button 
                            onClick={() => openEditModal(book)}
                            className="p-2 rounded-full hover:bg-blue-50 text-blue-600 hover:text-blue-800"
                            title="Edit"
                          >
                            <Pencil size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(book.id)}
                            className="p-2 rounded-full hover:bg-red-50 text-red-600 hover:text-red-800"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <BookModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        book={currentBook}
      />
      
      <ViewModal 
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        book={currentBook}
      />
    </div>
  );
};

// Main App with Routing
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;