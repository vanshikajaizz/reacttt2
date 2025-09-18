import React, { useState } from "react";

export default function LibraryManagement() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const addBook = () => {
    if (newTitle.trim() && newAuthor.trim()) {
      const newBook = {
        id: Date.now(),
        title: newTitle,
        author: newAuthor,
      };
      setBooks([...books, newBook]);
      setNewTitle("");
      setNewAuthor("");
    }
  };

  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen w-full bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200

flex flex-col">
      {/* Header */}
      <div className="text-center py-8 text-black">
        <h1 className="text-5xl font-bold mb-2 drop-shadow-lg">
          📚 Library Management
        </h1>
        <p className="text-xl opacity-90">Manage your book collection with ease</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-6">
        <div className="h-full bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 flex flex-col">
          {/* Search Section */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition-all duration-300 shadow-sm"
              />
            </div>
          </div>

          {/* Add Book Form */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-xl mb-8 shadow-inner">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Book</h3>
            <div className="flex gap-6 items-end">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Book Title</label>
                <input
                  type="text"
                  placeholder="Enter book title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition-all duration-300"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Author</label>
                <input
                  type="text"
                  placeholder="Enter author name"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition-all duration-300"
                />
              </div>
              <button
                onClick={addBook}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Add Book
              </button>
            </div>
          </div>

          {/* Books List */}
          <div className="flex-1 flex flex-col">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Your Library Collection ({filteredBooks.length} books)
            </h2>
            
            <div className="flex-1 overflow-y-auto">
              {filteredBooks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
                  {filteredBooks.map((book) => (
                    <div
                      key={book.id}
                      className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
                    >
                      <div className="flex flex-col h-full">
                        <div className="flex-1 mb-4">
                          <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">
                            {book.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            by {book.author}
                          </p>
                        </div>
                        <button
                          onClick={() => removeBook(book.id)}
                          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center group">
                  <div className="text-center">
                    <div className="text-6xl mb-4 group-hover:animate-bounce">📭</div>
                    <p className="text-xl text-gray-500 mb-2 group-hover:text-indigo-600 transition-colors duration-300">No books found</p>
                    <p className="text-gray-400 group-hover:text-gray-600 transition-colors duration-300">Try adjusting your search or add some books!</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}