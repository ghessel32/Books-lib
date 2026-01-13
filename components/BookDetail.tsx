
import React from 'react';
import { Edit3, Trash2, Calendar, BookOpen, Quote } from 'lucide-react';
import { Book } from '../types';

interface BookDetailProps {
  book: Book;
  onEdit: () => void;
  onDelete: () => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ book, onEdit, onDelete }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Detail Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="flex-1">
          <div className="flex items-center gap-3 text-stone-400 font-bold uppercase tracking-[0.2em] text-[11px] mb-4">
             <BookOpen size={16} />
             Library Record
          </div>
          <h2 className="serif text-5xl md:text-6xl font-bold text-stone-900 mb-4">{book.title}</h2>
          <p className="serif italic text-2xl text-stone-500">by {book.author}</p>
          
          <div className="flex items-center gap-6 mt-8 text-sm text-stone-400">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{book.dateFinished ? `Finished ${new Date(book.dateFinished).toLocaleDateString()}` : 'Currently Reading'}</span>
            </div>
            <div className="w-1 h-1 bg-stone-300 rounded-full"></div>
            <div>Saved on {new Date(book.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onEdit}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-200 text-stone-600 rounded-2xl font-semibold hover:bg-stone-50 transition-all shadow-sm"
          >
            <Edit3 size={18} />
            Edit Entry
          </button>
          <button 
            onClick={onDelete}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-500 rounded-2xl font-semibold hover:bg-red-100 transition-all"
          >
            <Trash2 size={18} />
            Delete
          </button>
        </div>
      </div>

      {/* Chapters Grid/List */}
      <div className="space-y-12">
        <h3 className="serif text-3xl font-bold text-stone-800 border-b border-stone-100 pb-6">Chapter Reflections</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {book.chapters.map((chapter, idx) => (
            <div key={chapter.id} className="group bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm hover:shadow-xl hover:shadow-stone-200/40 transition-all duration-500 relative overflow-hidden">
               <div className="absolute -right-4 -top-4 text-stone-50/50 group-hover:text-stone-100 transition-colors -z-0 pointer-events-none transform rotate-12">
                <Quote size={120} fill="currentColor" />
              </div>
              
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 rounded-full bg-stone-50 text-stone-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                  Chapter {idx + 1}
                </div>
                <h4 className="serif text-2xl font-bold text-stone-800 mb-6">{chapter.title}</h4>
                <div className="text-stone-600 leading-relaxed font-light whitespace-pre-wrap">
                  {chapter.content || <span className="italic text-stone-300">No reflections recorded for this chapter yet.</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {book.chapters.length === 0 && (
        <div className="py-20 text-center bg-stone-50 rounded-[3rem] border-2 border-dashed border-stone-200">
           <p className="text-stone-400">No chapters have been recorded for this book.</p>
        </div>
      )}
    </div>
  );
};

export default BookDetail;
