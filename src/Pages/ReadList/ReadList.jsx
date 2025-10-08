import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../Utility/addToDB';

const ReadList = () => {
    const data = useLoaderData();
    const [sort, setSort] = useState('');
    const [books, setBooks] = useState([]);

    // Load books from local storage once
    useEffect(() => {
        let booksId = getStoredBook().map((id) => parseInt(id));
        const matchedBooks = data.filter((book) =>
            booksId.includes(book.bookId)
        );
        setBooks(matchedBooks);
    }, [data]);

    // Handle sorting
    const handleSort = (type) => {
        setSort(type);
        const sortedBooks = [...books];
        if (type === 'pages') {
            sortedBooks.sort((a, b) => a.totalPages - b.totalPages);
        } else {
            sortedBooks.sort((a, b) => a.rating - b.rating);
        }
        setBooks(sortedBooks);
    };

    return (
        <div>
            {/* Sort Dropdown */}
            <div className="dropdown dropdown-start mb-6">
                <div tabIndex={0} role="button" className="btn m-1">
                    Sort by : {sort || 'Select'}
                </div>
                <ul
                    tabIndex={0}
                    className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
                >
                    <li>
                        <a onClick={() => handleSort('pages')}>Pages</a>
                    </li>
                    <li>
                        <a onClick={() => handleSort('ratings')}>Rating</a>
                    </li>
                </ul>
            </div>

            <Tabs>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>Wise List</Tab>
                </TabList>

                <TabPanel>
                    {books.length === 0 ? (
                        <p className="text-gray-500">
                            No books found in your list.
                        </p>
                    ) : (
                        books.map((book) => (
                            <div
                                key={book.bookId}
                                className="flex items-center gap-6 border border-gray-200 rounded-xl shadow-sm p-4 mb-4 bg-white hover:shadow-md transition-all"
                            >
                                {/* Book Image */}
                                <div className="w-32 flex-shrink-0">
                                    <img
                                        src={book.image}
                                        alt={book.bookName}
                                        className="w-full h-auto rounded-md object-cover"
                                    />
                                </div>

                                {/* Book Info */}
                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold text-gray-800">
                                        {book.bookName}
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">
                                        By:{' '}
                                        <span className="font-medium">
                                            {book.author}
                                        </span>
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {book.tags.map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-green-100 text-green-600 text-xs font-medium px-3 py-1 rounded-full"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Publishing Info */}
                                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                                        <span>
                                            📅 Year: {book.yearOfPublishing}
                                        </span>
                                        <span>
                                            🏢 Publisher: {book.publisher}
                                        </span>
                                        <span>📄 Pages: {book.totalPages}</span>
                                    </div>

                                    {/* Bottom Row */}
                                    <div className="flex flex-wrap items-center gap-3 mt-4">
                                        <span className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                                            Category: {book.category}
                                        </span>
                                        <span className="bg-yellow-100 text-yellow-600 text-sm px-3 py-1 rounded-full">
                                            Rating: {book.rating}
                                        </span>
                                        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-all">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </TabPanel>

                <TabPanel>
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;
