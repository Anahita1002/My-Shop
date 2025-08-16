import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { formatCurrency } from '../utils/format';
import { useCart } from '../context/CartContext';
import QuantityInput from '../Components/QuantityInput';
import { useState } from 'react';

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const p = products.find(x => x.id === id);
  const { add } = useCart();
  const [qty, setQty] = useState<number>(1);

  if (!p) return <p>Product not found.</p>;

  return (
    <div className="row g-4">
      <div className="col-md-6">
        <img src={p.image} alt={p.title} className="img-fluid rounded shadow-sm" />
      </div>
      <div className="col-md-6">
        <h3>{p.title}</h3>
        <div className="text-muted mb-1">{p.category} • ★ {p.rating}</div>
        <h4 className="mb-3">{formatCurrency(p.price)}</h4>
        <p>{p.description}</p>
        <p className={p.stock ? 'text-success' : 'text-danger'}>
          {p.stock ? `In stock: ${p.stock}` : 'Out of stock'}
        </p>

        <div className="d-flex align-items-center gap-3 my-3">
          <QuantityInput value={qty} onChange={setQty} min={1} max={Math.max(1, p.stock || 1)} />
          <button
            className={`btn btn-primary ${p.stock ? '' : 'disabled'}`}
            onClick={() => { add(p.id, qty, p.stock); navigate('/cart'); }}
          >
            Add to cart
          </button>
        </div>

        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}
