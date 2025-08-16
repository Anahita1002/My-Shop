import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useMemo } from 'react';
import { FaShoppingCart } from 'react-icons/fa';

export default function Navbar() {
  const { items } = useCart();
  const count = useMemo(
    () => Object.values(items).reduce((acc, it) => acc + it.qty, 0),
    [items]
  );

  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const q = params.get('q') ?? '';

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = (formData.get('q') as string) ?? '';
    const next = new URLSearchParams(params);
    next.set('q', query);
    setParams(next, { replace: true });
    navigate('/');
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">MyShop</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
          </ul>

          <form className="d-flex me-3" onSubmit={onSearch}>
            <input name="q" className="form-control me-2" placeholder="Search products…" defaultValue={q} />
            <button className="btn btn-outline-light">Search</button>
          </form>

          <NavLink to="/cart" className="btn btn-warning d-flex align-items-center gap-2">
            <FaShoppingCart /> Cart {count ? `(${count})` : ''}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
