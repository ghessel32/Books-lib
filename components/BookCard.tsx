
import React from 'react';
import { Calendar, ChevronRight, Bookmark } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  const chapterCount = book.chapters.length;

  return (
    <button 
      onClick={onClick}
      className="group text-left bg-white border border-stone-200/60 rounded-[2.5rem] p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-stone-200/50 hover:-translate-y-2 relative flex flex-col h-full overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-6 text-stone-100 -z-0 pointer-events-none group-hover:text-stone-200 transition-colors">
        <Bookmark size={60} fill="currentColor" />
      </div>

      <div className="mb-6">
        <div className="inline-flex items-center gap-2 bg-stone-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-stone-400 border border-stone-100 mb-4">
          <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-pulse"></div>
          {chapterCount} {chapterCount === 1 ? 'Chapter' : 'Chapters'}
        </div>
        <h3 className="serif text-2xl font-bold text-stone-900 leading-tight mb-2 group-hover:text-stone-800 transition-colors">{book.title}</h3>
        <p className="text-stone-500 font-medium italic">by {book.author}</p>
      </div>

      <div className="flex-1">
        <p className="text-stone-400 text-sm leading-relaxed font-light line-clamp-3">
          {book.chapters[0]?.content || "No notes captured yet for this book."}
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-stone-50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-stone-300">
          <Calendar size={14} />
          <span>{book.dateFinished ? new Date(book.dateFinished).toLocaleDateString() : 'In Progress'}</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
          <ChevronRight size={18} />
        </div>
      </div>
    </button>
  );
};

export default BookCard;
