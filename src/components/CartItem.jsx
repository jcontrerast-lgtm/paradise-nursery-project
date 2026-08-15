import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";

const money = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);

export default function CartItem({ setPage }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = () => {
    window.alert("Checkout: Coming Soon!");
  };

  return (
    <main className="content" id="cart">
      <h1 className="page-title">Shopping Cart</h1>

      {items.length === 0 ? (
        <section className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some beautiful plants to get started.</p>
          <button className="primary-button" onClick={() => setPage("plants")}>
            Continue Shopping
          </button>
        </section>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Unit price: {money(item.price)}</p>
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1
                          })
                        )
                      }
                    >
                      −
                    </button>
                    <strong>{item.quantity}</strong>
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1
                          })
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <strong>{money(item.price * item.quantity)}</strong>
                  <br />
                  <button
                    className="remove-button"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <section className="cart-summary">
            <h2>Cart Summary</h2>
            <p>Total plants: <strong>{totalItems}</strong></p>
            <p>Total cost: <strong>{money(totalCost)}</strong></p>

            <div className="cart-actions">
              <button className="primary-button" onClick={checkout}>
                Checkout
              </button>
              <button className="secondary-button" onClick={() => setPage("plants")}>
                Continue Shopping
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  );
}