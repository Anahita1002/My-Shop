import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import QuantityInput from '../Components/QuantityInput';
import { formatCurrency } from '../utils/format';

export default function Cart() {
  const { items, setQty, remove, clear } = useCart();
  const navigate = useNavigate();

  const entries = Object.values(items);
  const rows = entries.map(({ id, qty }) => {
    const p = products.find(x => x.id === id);
    return p ? { ...p, qty } : null;
  }).filter(Boolean) as Array<ReturnType<typeof Object.assign> & { qty: number }>;

  const subtotal = rows.reduce((acc, r) => acc + r.price * r.qty, 0);
  const shipping = rows.length ? 14900 : 0; // ₹149.00
  const total = subtotal + shipping;

  if (rows.length === 0) {
    return (
      <div className="text-center">
        <h3>Your cart is empty</h3>
        <Link to="/" className="btn btn-primary mt-3">Go shopping</Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="list-group">
          {rows.map(r => (
            <div className="list-group-item d-flex gap-3 align-items-center" key={r.id}>
              <img src={r.image} alt={r.title} width={72} height={72} className="rounded" style={{ objectFit: 'cover' }} />
              <div className="flex-grow-1">
                <div className="fw-semibold">{r.title}</div>
                <div className="text-muted small">★ {r.rating} • {r.category}</div>
                <div className="mt-2 d-flex align-items-center gap-3">
                  <QuantityInput
                    value={r.qty}
                    onChange={(q) => setQty(r.id, q, r.stock)}
                    min={1}
                    max={Math.max(1, r.stock || 1)}
                  />
                  <button className="btn btn-outline-danger btn-sm" onClick={() => remove(r.id)}>Remove</button>
                </div>
              </div>
              <div className="ms-auto fw-semibold">{formatCurrency(r.price * r.qty)}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-outline-secondary mt-3" onClick={clear}>Clear cart</button>
      </div>

      <div className="col-lg-4">
        <div className="card">
          <div className="card-body">
            <h5>Order Summary</h5>
            <div className="d-flex justify-content-between">
              <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Shipping</span><span>{formatCurrency(shipping)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total</span><span>{formatCurrency(total)}</span>
            </div>
            <button className="btn btn-success w-100 mt-3" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          </div>
        </div>
        <Link to="/" className="btn btn-link mt-2">Continue shopping</Link>
      </div>
    </div>
  );
}
