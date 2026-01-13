import React, { useState, useEffect, useMemo } from "react";
import { Plus, Search, BookOpen, X, ChevronLeft } from "lucide-react";
import { Book, BookFormData } from "./types";
import BookCard from "./components/BookCard";
import BookForm from "./components/BookForm";
import BookDetail from "./components/BookDetail";
import EmptyState from "./components/EmptyState";

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(() => {
    const savedBooks = localStorage.getItem("lumina-books-v2");
    if (savedBooks) {
      try {
        return JSON.parse(savedBooks);
      } catch (e) {
        console.error("Failed to parse books", e);
        return [];
      }
    }
    return [];
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [viewingBookId, setViewingBookId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "title">("newest");

  // Save books to persistent storage whenever they change
  useEffect(() => {
    localStorage.setItem("lumina-books-v2", JSON.stringify(books));
  }, [books]);

  const handleAddBook = (data: BookFormData) => {
    const newBook: Book = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setBooks((prev) => [newBook, ...prev]);
    setIsFormOpen(false);
  };

  const handleEditBook = (data: BookFormData) => {
    if (!editingBook) return;
    setBooks((prev) =>
      prev.map((book) =>
        book.id === editingBook.id
          ? { ...data, id: book.id, createdAt: book.createdAt }
          : book
      )
    );
    setEditingBook(null);
    setIsFormOpen(false);
  };

  const handleDeleteBook = (id: string) => {
    if (
      window.confirm(
        "Are you sure you want to remove this book from your library?"
      )
    ) {
      setBooks((prev) => prev.filter((book) => book.id !== id));
      if (viewingBookId === id) setViewingBookId(null);
    }
  };

  const openEditModal = (book: Book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const filteredAndSortedBooks = useMemo(() => {
    return books
      .filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === "newest") return b.createdAt - a.createdAt;
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return 0;
      });
  }, [books, searchQuery, sortBy]);

  const viewingBook = books.find((b) => b.id === viewingBookId);

  return (
    <div className="min-h-screen pb-20">
      {/* Header Section */}
      <header className="sticky top-0 z-10 bg-[#fcfaf7]/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setViewingBookId(null)}
          >
            <div className="bg-stone-800 p-2 rounded-xl text-stone-100">
              <BookOpen size={24} />
            </div>
            <h1 className="serif text-2xl font-bold tracking-tight text-stone-900 hidden sm:block">
              Lumina Library
            </h1>
          </div>

          {!viewingBookId && (
            <div className="flex-1 max-w-md mx-4">
              <div className="relative group">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-stone-600 transition-colors"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search your library..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-stone-100 border-none rounded-full text-sm focus:ring-2 focus:ring-stone-200 focus:bg-white transition-all outline-none"
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            {viewingBookId && (
              <button
                onClick={() => setViewingBookId(null)}
                className="flex items-center gap-2 text-stone-500 hover:text-stone-900 px-4 py-2 rounded-full text-sm font-medium transition-all"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            )}
            <button
              onClick={() => {
                setEditingBook(null);
                setIsFormOpen(true);
              }}
              className="flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-all hover:shadow-lg active:scale-95"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add Book</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-12">
        {viewingBook ? (
          <BookDetail
            book={viewingBook}
            onEdit={() => openEditModal(viewingBook)}
            onDelete={() => handleDeleteBook(viewingBook.id)}
          />
        ) : (
          <>
            {/* Intro Section */}
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h2 className="serif text-4xl font-bold text-stone-900 mb-2">
                  Reading Journey
                </h2>
                <p className="text-stone-500 font-light max-w-lg">
                  Preserve the wisdom from the books that shape your world,
                  chapter by chapter.
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="text-stone-400 font-medium">Sort by:</span>
                <div className="flex bg-stone-100 p-1 rounded-lg">
                  {(["newest", "title"] as const).map((option) => (
                    <button
                      key={option}
                      onClick={() => setSortBy(option)}
                      className={`px-3 py-1.5 rounded-md capitalize transition-all ${
                        sortBy === option
                          ? "bg-white text-stone-900 shadow-sm font-medium"
                          : "text-stone-500 hover:text-stone-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Book Grid */}
            {filteredAndSortedBooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onClick={() => setViewingBookId(book.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState isSearching={searchQuery.length > 0} />
            )}
          </>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto py-10">
          <div
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFormOpen(false)}
          />
          <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 flex flex-col max-h-full">
            <div className="p-8 md:p-12 overflow-y-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h3 className="serif text-3xl font-bold text-stone-900">
                    {editingBook
                      ? "Edit Your Reflections"
                      : "Begin a New Record"}
                  </h3>
                  <p className="text-stone-400 text-sm mt-1">
                    Organize your thoughts chapter by chapter.
                  </p>
                </div>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-3 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-600"
                >
                  <X size={24} />
                </button>
              </div>
              <BookForm
                initialData={editingBook || undefined}
                onSubmit={editingBook ? handleEditBook : handleAddBook}
              />
            </div>
          </div>
        </div>
      )}

      <footer className="mt-20 py-10 border-t border-stone-200 text-center">
        <p className="text-stone-400 text-sm italic serif">
          "A reader lives a thousand lives before he dies..."
        </p>
      </footer>
    </div>
  );
};

export default App;
