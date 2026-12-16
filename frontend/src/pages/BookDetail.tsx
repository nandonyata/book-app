import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import api from '@/services/api';
import type { BookData } from '@/services/types';

const BookDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [book, setBook] = useState<BookData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const homePath = searchParams.toString() ? `/?${searchParams.toString()}` : '/';

  useEffect(() => {
    async function loadBook() {
      try {
        const response = await api.get<BookData>(`/api/books/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error('Failed to load book:', error);
        setError('Could not find this book.');
      } finally {
        setLoading(false);
      }
    }

    void loadBook();
  }, [id]);

  if (loading) {
    return <p className="p-6">Loading book...</p>;
  }

  if (error || !book) {
    return (
      <div className="p-6">
        <p>{error || 'Could not find this book.'}</p>
        <Link to={homePath} className="text-blue-600">Back</Link>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <Link to={homePath} className="text-blue-600">Back</Link>

      <div className="mt-6 bg-white border rounded-lg p-4 text-center">
        <img
          src={book.cover}
          alt={book.title}
          className="w-40 h-56 object-cover mx-auto rounded"
        />
        <h1 className="mt-4 text-2xl font-bold">{book.title}</h1>
        <p className="text-gray-600">by {book.author}</p>

        <div className="mt-4 text-left space-y-2">
          <p><strong>Genre:</strong> {book.genre}</p>
          <p><strong>Pages:</strong> {book.pages}</p>
          <p><strong>Rating:</strong> {book.rating}</p>
          <p><strong>Status:</strong> {book.status}</p>
        </div>
      </div>

    </div>
  );
};

export default BookDetail;
