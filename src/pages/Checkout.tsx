import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Checkout() {
  const { items, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  const count = Object.values(items).reduce((a, b) => a + b.qty, 0);

  if (placed) {
    return (
      <div className="text-center">
        <h3>🎉 Order placed!</h3>
        <p className="text-muted">We’ve sent a confirmation email.</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-md-6">
        <h4>Shipping details</h4>
        <form onSubmit={(e) => { e.preventDefault(); setPlaced(true); clear(); }}>
          <div className="row">
            <div className="col-sm-6 mb-3"><input className="form-control" placeholder="First name" required /></div>
            <div className="col-sm-6 mb-3"><input className="form-control" placeholder="Last name" required /></div>
          </div>
          <div className="mb-3"><input className="form-control" placeholder="Address" required /></div>
          <div className="row">
            <div className="col-sm-6 mb-3"><input className="form-control" placeholder="City" required /></div>
            <div className="col-sm-3 mb-3"><input className="form-control" placeholder="State" required /></div>
            <div className="col-sm-3 mb-3"><input className="form-control" placeholder="PIN" required /></div>
          </div>
          <div className="mb-3"><input type="email" className="form-control" placeholder="Email" required /></div>
          <div className="mb-3"><input type="tel" className="form-control" placeholder="Phone" required /></div>
          <button className="btn btn-primary">Place order ({count} items)</button>
        </form>
      </div>
      <div className="col-md-6">
        <h4>Payment (mock)</h4>
        <p className="text-muted">Enter any test values — this is a demo.</p>
        <div className="mb-3"><input className="form-control" placeholder="Card number" /></div>
        <div className="row">
          <div className="col-sm-6 mb-3"><input className="form-control" placeholder="Expiry MM/YY" /></div>
          <div className="col-sm-6 mb-3"><input className="form-control" placeholder="CVV" /></div>
        </div>
        <div className="alert alert-info">In a real app you’d integrate a payment gateway (Stripe/Razorpay, etc.).</div>
      </div>
    </div>
  );
}
