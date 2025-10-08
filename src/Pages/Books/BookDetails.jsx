import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utility/addToDB';
import Swal from 'sweetalert2';
import { ToastContainer, toast } from 'react-toastify';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const BookDetails = () => {
    const { id } = useParams();
    const books = useLoaderData();
    const book = books.find((book) => book.bookId == id);

    const handleRead = () => {
        addToStoredDB(id);
        MySwal.fire({
            title: 'The Internet?',
            text: 'That thing is still around?',
            icon: 'question',
        });
    };

    return (
        <div>
            <ToastContainer />
            <div className="flex flex-col md:flex-row bg-white shadow-md rounded-2xl p-6 gap-8 max-w-5xl mx-auto border border-gray-200">
                {/* Image Section */}
                <div className="flex flex-1/2 justify-center md:w-1/3">
                    <img
                        src={book.image}
                        alt={book.bookName}
                        className="  rounded-lg shadow-sm"
                    />
                </div>

                {/* Info Section */}
                <div className="flex-1/2">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {book.bookName}
                    </h2>
                    <p className="text-gray-600 mt-1">
                        By : <span className="font-medium">{book.author}</span>
                    </p>

                    <p className="text-gray-700 font-medium mt-3 border-b pb-2">
                        {book.category}
                    </p>

                    {/* Review */}
                    <div className="mt-4">
                        <p className="font-semibold text-gray-700">Review :</p>
                        <p className="text-gray-600 text-sm leading-relaxed mt-1">
                            {book.review}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="mt-4">
                        <p className="font-semibold text-gray-700">Tag</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {book.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Extra Info */}
                    <div className="mt-5 space-y-1 text-sm text-gray-700">
                        <p>
                            <span className="font-semibold">
                                Number of Pages:
                            </span>{' '}
                            {book.totalPages}
                        </p>
                        <p>
                            <span className="font-semibold">Publisher:</span>{' '}
                            {book.publisher}
                        </p>
                        <p>
                            <span className="font-semibold">
                                Year of Publishing:
                            </span>{' '}
                            {book.yearOfPublishing}
                        </p>
                        <p>
                            <span className="font-semibold">Rating:</span>{' '}
                            {book.rating}
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 flex gap-3">
                        <button
                            onClick={handleRead}
                            className="border border-gray-400 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                        >
                            Read
                        </button>
                        <button className="bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition">
                            Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
