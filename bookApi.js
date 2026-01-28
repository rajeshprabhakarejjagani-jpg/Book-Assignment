// Mock API using localStorage to persist data
const STORAGE_KEY = 'library_books';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const bookApi = {
  // GET all books
  async getAllBooks() {
    await delay(500); // Simulate API delay
    const books = localStorage.getItem(STORAGE_KEY);
    return books ? JSON.parse(books) : [];
  },

  // GET single book by ID
  async getBookById(id) {
    await delay(300);
    const books = await this.getAllBooks();
    return books.find(book => book.id === id);
  },

  // CREATE new book
  async createBook(bookData) {
    await delay(500);
    const books = await this.getAllBooks();
    const newBook = {
      ...bookData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedBooks = [...books, newBook];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
    return newBook;
  },

  // UPDATE book
  async updateBook(id, bookData) {
    await delay(500);
    const books = await this.getAllBooks();
    const index = books.findIndex(book => book.id === id);
    if (index === -1) throw new Error('Book not found');
    
    const updatedBook = { ...books[index], ...bookData, updatedAt: new Date().toISOString() };
    books[index] = updatedBook;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    return updatedBook;
  },

  // DELETE book
  async deleteBook(id) {
    await delay(500);
    const books = await this.getAllBooks();
    const updatedBooks = books.filter(book => book.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
    return true;
  }
};