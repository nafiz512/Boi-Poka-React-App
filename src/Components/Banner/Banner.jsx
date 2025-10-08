import React from 'react';
import books from '../../assets/images/books.jpg';
const Banner = () => {
    return (
        <div className="lg:flex  bg-gray-200 rounded-4xl px-14 py-20">
            <div className="flex-2/3 grid ">
                <div>
                    <h2 className="text-6xl font-bold">
                        Books to freshen up your bookshelf
                    </h2>
                </div>
                <div>
                    <button className="btn bg-green-500 btn-success text-white">
                        View The List
                    </button>
                </div>
            </div>
            <div className="flex-1/3">
                <img className="h-full w-full" src={books} alt="" />
            </div>
        </div>
    );
};

export default Banner;
