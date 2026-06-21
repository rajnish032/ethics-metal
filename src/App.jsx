import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ProductsPage from "./Pages/ProductsPage";
import Navbar from "./Components/Navbar";
import Contact from "./Pages/Contact";
import Footer from "./Components/Footer";
import ProductDetail from "./Pages/ProductDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}