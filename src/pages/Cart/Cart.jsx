import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../App";
import "./Cart.css";

function Cart() {
  const { items, updateQty, removeFromCart, clearCart } = useCart();

  const totalPrice = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Savatchangiz bo'sh</h2>
        <p>Katalogdan o'zingizga yoqqan suvenirlarni tanlang.</p>
        <Link to="/catalog" className="btn-primary">
          Katalogga o'tish
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Savatcha</h1>

      <div className="cart-list">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>{item.price.toLocaleString()} so'm</p>
            </div>
            <div className="cart-item-controls">
              <button onClick={() => updateQty(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQty(item.id, item.quantity + 1)}>
                +
              </button>
              <button
                className="cart-remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Jami: {totalPrice.toLocaleString()} so'm</h2>
        <button className="btn-primary" onClick={clearCart}>
          Buyurtmani rasmiylashtirish
        </button>
      </div>
    </div>
  );
}

export default Cart;
