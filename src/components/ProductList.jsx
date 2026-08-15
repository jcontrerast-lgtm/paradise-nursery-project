import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    category: "Low Light Plants",
    price: 45000,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "ZZ Plant",
    category: "Low Light Plants",
    price: 52000,
    image: "https://images.unsplash.com/photo-1632207691140-0eae9b7d9f2d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Flowering Plants",
    price: 48000,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Anthurium",
    category: "Flowering Plants",
    price: 60000,
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Monstera",
    category: "Tropical Plants",
    price: 75000,
    image: "https://images.unsplash.com/photo-1614594575922-a6b4c1d9c8a1?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Calathea",
    category: "Tropical Plants",
    price: 65000,
    image: "https://images.unsplash.com/photo-1601985705806-5b2a71e8c7e7?auto=format&fit=crop&w=700&q=80"
  }
];

const money = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const categories = [...new Set(products.map((product) => product.category))];

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <main className="content" id="plants">
      <h1 className="page-title">Our Plants</h1>
      <p className="page-subtitle">
        Choose from our collection of beautiful indoor plants.
      </p>

      {categories.map((category) => (
        <section key={category}>
          <h2 className="category-title">{category}</h2>
          <div className="product-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <article className="product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <span className="price">{money(product.price)}</span>
                    <button
                      disabled={isInCart(product.id)}
                      onClick={() => dispatch(addItem(product))}
                    >
                      {isInCart(product.id) ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}