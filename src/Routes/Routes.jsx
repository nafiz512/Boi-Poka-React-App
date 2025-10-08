import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/Error/ErrorPage';
import Home from '../Pages/Home/Home';
import BookDetails from '../Pages/Books/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';

const Routes = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                path: '/',
                loader: () => fetch('/booksData.json'),
                Component: Home,
            },
            {
                path: '/book-details/:id',
                loader: () => fetch('/booksData.json'),
                Component: BookDetails,
            },
            {
                path: '/readlist',
                loader: () => fetch('/booksData.json'),
                Component: ReadList,
            },
        ],
    },
]);

export default Routes;
