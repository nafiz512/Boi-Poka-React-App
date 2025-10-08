import React from 'react';
import { useLoaderData } from 'react-router';
import Book from './Book';

const Books = () => {
    const books = useLoaderData();
    // console.log(books);

    return (
        <div>
            <h2 className="my-12 text-5xl text-center">Books</h2>
            <div className=" grid grid-cols-4 gap-5">
                {books.map((book) => (
                    <Book key={book.bookId} book={book}></Book>
                ))}
            </div>
        </div>
    );
};

export default Books;
