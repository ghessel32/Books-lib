
export interface ChapterNote {
  id: string;
  title: string;
  content: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  chapters: ChapterNote[];
  dateFinished?: string;
  createdAt: number;
}

export type BookFormData = Omit<Book, 'id' | 'createdAt'>;
