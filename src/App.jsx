import { Routes, Route, NavLink } from "react-router";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Contact2 from "./pages/Contact copy";
import Counter from "./pages/Counter";
import Home from "./pages/Home";
import Dynamic from "./pages/Dynamic";
import Id from "./pages/Id";
import ProductsPage from "./pages/Products";
import ProductDetailsPage from "./pages/ProductDetails";

function App() {
  return (
    <div>
      <div style={{ display: "flex", gap: "10px", marginBottom: "100px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/counter">Counter</NavLink>
        <NavLink to="/contact-2">Contact2</NavLink>
        <NavLink to="/products">Products</NavLink>
      </div>

      <Routes>
        <Route path="/counter" element={<Counter />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact-2" element={<Contact2 />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/dynamic" element={<Dynamic />}>
          <Route path=":id" element={<Id />} />
        </Route>

        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </div>
  );
}

export default App;
