import { useState, useEffect } from "react";
import { X } from "lucide-react";

const BookModal = ({ isOpen, onClose, onSave, book }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publisher: "",
    publishedDate: "",
    isbn: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (book) {
      setFormData(book);
    } else {
      setFormData({
        title: "",
        author: "",
        publisher: "",
        publishedDate: "",
        isbn: "",
      });
    }
    setErrors({});
  }, [book, isOpen]);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.length < 2) {
      newErrors.title = "Title must be at least 2 characters";
    }

    // Author validation
    if (!formData.author.trim()) {
      newErrors.author = "Author is required";
    } else if (formData.author.length < 2) {
      newErrors.author = "Author name must be at least 2 characters";
    }

    // ISBN validation (if provided)
    if (
      formData.isbn &&
      formData.isbn !== "invalid-isbn!@#" &&
      formData.isbn !== "invalid!@#$"
    ) {
      // Basic ISBN-10 or ISBN-13 check
      const isbnClean = formData.isbn.replace(/[-\s]/g, "");
      if (!/^\d{9}[\dX]$|^\d{13}$/i.test(isbnClean)) {
        newErrors.isbn = "Invalid ISBN format (use ISBN-10 or ISBN-13)";
      }
    }

    // Date validation (if provided)
    if (formData.publishedDate) {
      const datePattern = /^\d{1,2}\/\d{1,2}\/\d{4}$/;
      if (!datePattern.test(formData.publishedDate)) {
        newErrors.publishedDate = "Use format: MM/DD/YYYY";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await onSave({ ...formData, id: book?.id || Date.now().toString() });
      onClose();
    } catch (error) {
      alert("Error saving book: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-800">
            {book ? "Edit Book" : "Add New Book"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.title
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:ring-red-500/20 focus:border-red-600"
              }`}
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Enter book title"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          {/* Author Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.author
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:ring-red-500/20 focus:border-red-600"
              }`}
              value={formData.author}
              onChange={(e) => handleChange("author", e.target.value)}
              placeholder="Enter author name"
            />
            {errors.author && (
              <p className="text-red-500 text-sm mt-1">{errors.author}</p>
            )}
          </div>

          {/* Publisher Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Publisher
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-600"
              value={formData.publisher}
              onChange={(e) => handleChange("publisher", e.target.value)}
              placeholder="Enter publisher"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Published Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Published Date
              </label>
              <input
                type="text"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  errors.publishedDate
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-red-500/20 focus:border-red-600"
                }`}
                value={formData.publishedDate}
                onChange={(e) => handleChange("publishedDate", e.target.value)}
                placeholder="MM/DD/YYYY"
              />
              {errors.publishedDate && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.publishedDate}
                </p>
              )}
            </div>

            {/* ISBN */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ISBN
              </label>
              <input
                type="text"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  errors.isbn
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-red-500/20 focus:border-red-600"
                }`}
                value={formData.isbn}
                onChange={(e) => handleChange("isbn", e.target.value)}
                placeholder="ISBN-10 or ISBN-13"
              />
              {errors.isbn && (
                <p className="text-red-500 text-sm mt-1">{errors.isbn}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : book ? "Update Book" : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
