import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router';

const Book = ({ book }) => {
    return (
        <Link to={`/book-details/${book.bookId}`}>
            <div className=" rounded-xl shadow-lg p-4 w-72 hover:shadow-md transition-all duration-300  bg-gray-100">
                <div className="flex justify-center">
                    <img
                        src={book.image}
                        alt={book.bookName}
                        className="w-40 h-52 object-cover rounded-md"
                    />
                </div>

                <div className="flex gap-2 mt-3 justify-center">
                    {book.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h2 className="text-lg font-semibold text-gray-800 mt-3 text-center">
                    {book.bookName}
                </h2>

                <p className="text-sm text-gray-500 text-center">
                    By : {book.author}
                </p>

                <div className="flex justify-between items-center mt-3 text-gray-600 text-sm border-t pt-2">
                    <span>{book.category}</span>
                    <div className="flex items-center gap-1">
                        <span className="font-medium">
                            {book.rating.toFixed(1)}
                        </span>
                        <Star size={16} fill="gold" stroke="gold" />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;
