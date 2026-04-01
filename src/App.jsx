import './App.css';

import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Contexts
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';

// Pages
import Home from './pages/home/Home.jsx';
import About from './pages/about/About.jsx';
import Contact from './pages/contact/Contact.jsx';
import ShopPage from './pages/shop/ShopPage.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Gallery from './pages/Gallery';



// Layout
const Layout = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <Navbar />   {/* ✅ INSIDE ROUTER */}
        <main className="min-h-screen">
          <Outlet />
        </main>
        <Footer />
      </CartProvider>
    </ThemeProvider>
  );
};

// Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <ShopPage /> },
      { path: "gallery", element: <Gallery /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "login", element: <Login /> },
{ path: "signup", element: <Signup /> },

    ],
  },
]);

function App() {
  return <RouterProvider router={router} />; // ✅ ONLY THIS
}

export default App;