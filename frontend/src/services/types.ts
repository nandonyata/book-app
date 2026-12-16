export type GetBooksQuery = {
  search: string;
  category: string;
};

export type BookData = {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  genre: string;
  status: 'read' | 'reading' | 'want-to-read';
};
