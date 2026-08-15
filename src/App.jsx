import { useState } from "react";
import { useSelector } from "react-redux";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";

function Navbar({ setPage }) {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="navbar">
      <div className="logo">🌿 Paradise Nursery</div>
      <div className="nav-links">
        <a href="#home" onClick={() => setPage("home")}>Home</a>
        <a href="#plants" onClick={() => setPage("plants")}>Plants</a>
        <a href="#cart" className="cart-link" onClick={() => setPage("cart")}>
          🛒 Cart ({totalItems})
        </a>
      </div>
    </nav>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  if (page === "home") {
    return (
      <main className="landing-page" id="home">
        <section className="landing-card">
          <h1>Paradise Nursery</h1>
          <p>
            Bring nature home with beautiful indoor plants selected to make
            your space greener, fresher and happier.
          </p>
          <button className="primary-button" onClick={() => setPage("plants")}>
            Get Started
          </button>
        </section>
      </main>
    );
  }

  return (
    <div className="page">
      <Navbar setPage={setPage} />
      {page === "plants" && (
        <>
          <ProductList />
          <AboutUs />
        </>
      )}
      {page === "cart" && <CartItem setPage={setPage} />}
    </div>
  );
}