import { Link } from 'react-router-dom';

const OrderSummary = ({ subtotal, deliveryFee, taxes, total, type = 'cart', customButton, children }) => {
  return (
    <div className="order-summary" id="order-summary">
      <h2>Order Summary</h2>
      {children}
      <div className="summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Delivery Fee</span>
        <span>${deliveryFee.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>{type === 'checkout' ? 'Taxes & Fees' : 'Taxes'}</span>
        <span>${taxes.toFixed(2)}</span>
      </div>
      {type === 'cart' && (
        <div className="promo-row">
          <input type="text" placeholder="Promo code" id="promo-input" />
          <button id="apply-promo-btn">Apply</button>
        </div>
      )}
      <div className="summary-total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      {type === 'cart' ? (
        <Link to="/checkout">
          <button className="btn-checkout" id="checkout-btn">
            Proceed to Checkout →
          </button>
        </Link>
      ) : (
        customButton ? customButton : (
          <button className="btn-place-order" id="place-order-btn">
            Place Order →
          </button>
        )
      )}
      {type === 'checkout' && (
        <p className="checkout-legal">
          By placing your order, you agree to our Terms of Service and Privacy Policy.
        </p>
      )}
    </div>
  );
};

export default OrderSummary;
