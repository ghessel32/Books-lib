
import React from 'react';
import { BookOpen, SearchX } from 'lucide-react';

interface EmptyStateProps {
  isSearching: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({ isSearching }) => {
  if (isSearching) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 mb-6">
          <SearchX size={32} />
        </div>
        <h3 className="serif text-2xl font-bold text-stone-800 mb-2">No matches found</h3>
        <p className="text-stone-500 max-w-xs">We couldn't find any books in your library matching that search query.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="relative mb-8">
        <div className="absolute -inset-4 bg-stone-200/50 rounded-full blur-2xl -z-10 animate-pulse"></div>
        <div className="w-28 h-28 bg-white shadow-xl rounded-[40px] flex items-center justify-center text-stone-900 transform rotate-3 hover:rotate-0 transition-transform duration-500">
          <BookOpen size={48} />
        </div>
      </div>
      <h3 className="serif text-3xl font-bold text-stone-900 mb-3">Your library is waiting</h3>
      <p className="text-stone-500 max-w-md mx-auto leading-relaxed mb-8">
        Start building your personal sanctuary of wisdom. Add your first book and begin tracking the ideas that inspire you.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full text-stone-400 text-xs font-medium uppercase tracking-widest">
          No books added yet
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
