import { ToastContainer, toast } from 'react-toastify';

const getStoredBook = () => {
    const storedBookSTR = localStorage.getItem('readbook');
    if (storedBookSTR) {
        return JSON.parse(storedBookSTR);
    } else {
        return [];
    }
};

const addToStoredDB = (id) => {
    const storedBookData = getStoredBook();

    if (storedBookData.includes(id)) {
        toast('Oops! This book is already in your list.');
    } else {
        storedBookData.push(id);
        localStorage.setItem('readbook', JSON.stringify(storedBookData));
        toast('Book added successfully!');
    }
};

export { addToStoredDB, getStoredBook };
