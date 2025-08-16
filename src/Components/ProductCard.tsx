import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/format';
import type { Product } from '../type';

export default function ProductCard({ p }: { p: Product }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <img src={p.image} className="card-img-top" alt={p.title} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">{p.title}</h6>
          <div className="mb-1 text-muted small">{p.category} • ★ {p.rating}</div>
          <div className="fw-semibold mb-2">{formatCurrency(p.price)}</div>
          <div className="mt-auto d-flex gap-2">
            <Link className="btn btn-outline-primary w-100" to={`/product/${p.id}`}>View</Link>
            <Link className={`btn w-100 ${p.stock ? 'btn-primary' : 'btn-secondary disabled'}`} to={`/product/${p.id}`}>
              {p.stock ? 'Buy' : 'Out of stock'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
