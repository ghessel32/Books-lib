
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { BookFormData, ChapterNote } from '../types';

interface BookFormProps {
  initialData?: BookFormData;
  onSubmit: (data: BookFormData) => void;
}

const BookForm: React.FC<BookFormProps> = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    chapters: [{ id: crypto.randomUUID(), title: '', content: '' }],
    dateFinished: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const addChapter = () => {
    setFormData(prev => ({
      ...prev,
      chapters: [...prev.chapters, { id: crypto.randomUUID(), title: '', content: '' }]
    }));
  };

  const removeChapter = (id: string) => {
    if (formData.chapters.length === 1) return;
    setFormData(prev => ({
      ...prev,
      chapters: prev.chapters.filter(c => c.id !== id)
    }));
  };

  const updateChapter = (id: string, field: keyof ChapterNote, value: string) => {
    setFormData(prev => ({
      ...prev,
      chapters: prev.chapters.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.author || formData.chapters.some(c => !c.title)) {
      alert("Please provide at least a title, author, and names for all chapters.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 px-1">Book Title</label>
          <input 
            type="text"
            required
            placeholder="e.g. Meditations"
            className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-3xl focus:ring-2 focus:ring-stone-900/5 focus:border-stone-400 outline-none transition-all placeholder:text-stone-300 font-light"
            value={formData.title}
            onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 px-1">Author Name</label>
          <input 
            type="text"
            required
            placeholder="e.g. Marcus Aurelius"
            className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-3xl focus:ring-2 focus:ring-stone-900/5 focus:border-stone-400 outline-none transition-all placeholder:text-stone-300 font-light"
            value={formData.author}
            onChange={e => setFormData(prev => ({ ...prev, author: e.target.value }))}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 px-1">Completion Date (Optional)</label>
          <input 
            type="date"
            className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-3xl focus:ring-2 focus:ring-stone-900/5 focus:border-stone-400 outline-none transition-all font-light"
            value={formData.dateFinished}
            onChange={e => setFormData(prev => ({ ...prev, dateFinished: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <h4 className="serif text-xl font-bold text-stone-800">Chapter Reflections</h4>
          <button 
            type="button"
            onClick={addChapter}
            className="flex items-center gap-2 text-stone-500 hover:text-stone-900 text-sm font-semibold transition-colors bg-stone-100 px-4 py-2 rounded-full"
          >
            <Plus size={16} />
            Add Chapter
          </button>
        </div>

        <div className="space-y-8">
          {formData.chapters.map((chapter, index) => (
            <div key={chapter.id} className="group relative bg-stone-50/50 p-6 rounded-[2rem] border border-stone-100 transition-all hover:border-stone-200 hover:bg-stone-50">
              <div className="flex items-start gap-4">
                <div className="mt-4 text-stone-300">
                  <GripVertical size={20} />
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <input 
                      type="text"
                      placeholder={`Chapter ${index + 1} Title`}
                      className="flex-1 bg-transparent border-none text-lg font-semibold text-stone-800 placeholder:text-stone-300 focus:ring-0 p-0"
                      value={chapter.title}
                      onChange={e => updateChapter(chapter.id, 'title', e.target.value)}
                    />
                    {formData.chapters.length > 1 && (
                      <button 
                        type="button"
                        onClick={() => removeChapter(chapter.id)}
                        className="text-stone-300 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                  <textarea 
                    rows={3}
                    placeholder="Capture your key takeaways for this chapter..."
                    className="w-full bg-white/60 p-4 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-stone-900/5 focus:border-stone-400 outline-none transition-all resize-none placeholder:text-stone-300 leading-relaxed font-light text-sm"
                    value={chapter.content}
                    onChange={e => updateChapter(chapter.id, 'content', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        type="submit"
        className="w-full py-5 bg-stone-900 text-white rounded-3xl font-bold tracking-widest uppercase text-sm hover:bg-stone-800 transition-all hover:shadow-2xl active:scale-[0.98] mt-8"
      >
        {initialData ? 'Update Library Entry' : 'Add to Collection'}
      </button>
    </form>
  );
};

export default BookForm;
