import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./Home/Home";
import About from "./About/About";
import Contact from "./Contact/Contact";
import Products from "./Products/Products";
import MoreInfo from "./MoreInfo/MoreInfo";
import LogIn from "./LogIn/LogIn";

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'login',
                Component: LogIn
            },
            {
                path: 'about',
                Component: About
            },
            {
                path: 'contact',
                Component: Contact,
            },
            {
                path: 'products',
                loader: ()=> fetch('https://fakestoreapi.com/products'),
                Component: Products
            },
            {
                path: `products/:ProductId`,
                loader: ({params})=> fetch(`https://fakestoreapi.com/products/${params.ProductId}`),
                Component: MoreInfo
            },
        ]
    }
])

export default router;