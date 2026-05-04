import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import About from "./pages/Home/About/About";
import Home from "./pages/home/Home";
import Product from "./pages/Home/Product/Product";
import Checkout from "./pages/Home/Checkout/Checkout";
import Contact from "./pages/Home/Contact/Contact";
import Brandy from "./pages/Home/Brandy/Brandy";
import Rum from "./pages/Home/Rum";
import Vodka from "./pages/Home/Vodka";
import Whiskey from "./pages/Home/Whiskey";
import Tequila from "./pages/Home/Tequila";
import { CartProvider } from "./components/CartContext/CartContext";
import Cart from "./pages/Home/Cart/Cart";



function App() {
  return (
    <>
      <CartProvider>
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/brandy" element={<Brandy />} />
            <Route path="/rum" element={<Rum />} />
            <Route path="/tequila" element={<Tequila />} />
            <Route path="/whiskey" element={<Whiskey />} />
            <Route path="/vodka" element={<Vodka />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <Footer></Footer>
        </Router>
      </CartProvider>
    </>
  );

}

export default App
