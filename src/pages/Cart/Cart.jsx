import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import Footer from '../../components/Footer/Footer';
import CartThiefOverlay from '../../components/Chaos/CartThiefOverlay';
import { useCartThief } from '../../hooks/useChaos';
import { playAudio } from '../../utils/audio';
import { cartItems as initialItems, suggestions } from '../../data/data';

const Cart = () => {
  const [items, setItems] = useState(initialItems);

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
    playAudio('remove'); // sad violin
  };

  const thief = useCartThief(items, removeItem);

  const updateQty = (id, delta) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const addSuggestion = (s) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === s.id);
      if (existing) {
        return prev.map(item => item.id === s.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...s, quantity: 1, description: 'Added via suggestion' }];
    });
    playAudio('add'); // dramatic sound
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 4.99;
  const taxes = subtotal * 0.088;
  const total = subtotal + deliveryFee + taxes;

  return (
    <>
      <CartThiefOverlay thief={thief} />
      <Navbar cartCount={items.length} />
      <div className="cart-page">
        <h1>Your Cart</h1>
        <div className="cart-layout">
          <div>
            <div className="cart-items">
              {items.map(item => (
                <div className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
                  <div className="cart-item-img">
                    <img src={item.img} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="cart-item-bottom">
                      <div className="qty-control">
                        <button className="qty-btn" onClick={() => updateQty(item.id, -1)} id={`qty-minus-${item.id}`}>−</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id, 1)} id={`qty-plus-${item.id}`}>+</button>
                      </div>
                      <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <span className="cart-item-delete" onClick={() => removeItem(item.id)} id={`delete-${item.id}`}>🗑️</span>
                </div>
              ))}
            </div>

            <div className="suggestions">
              <h2>You might also like</h2>
              <div className="suggestions-grid">
                {suggestions.map(s => (
                  <div className="suggestion-card" key={s.id} id={`suggestion-${s.id}`}>
                    <img src={s.img} alt={s.name} />
                    <h4>{s.name}</h4>
                    <p className="sug-price">+${s.price.toFixed(2)}</p>
                    <button className="btn-add" id={`add-suggestion-${s.id}`} onClick={() => addSuggestion(s)}>Add</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <OrderSummary
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            taxes={taxes}
            total={total}
            type="cart"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
