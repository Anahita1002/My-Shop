import { useMemo, useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../Components/ProductCard';
import { useSearchParams } from 'react-router-dom';

export default function Home() {
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').toLowerCase();
  const [category, setCategory] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map(p => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const matchesCat = category === 'All' || p.category === category;
      return matchesQ && matchesCat;
    });
  }, [q, category]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Products</h2>
        <select className="form-select" style={{ maxWidth: 220 }} value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 && <p className="text-muted">No products found.</p>}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </>
  );
}
