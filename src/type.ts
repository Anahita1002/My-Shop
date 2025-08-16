export type Product = {
  id: string;
  title: string;
  price: number;       // in paisa (₹ * 100)
  rating: number;      // 0..5
  stock: number;       // available quantity
  category: string;
  image: string;
  description: string;
};

export type CartItem = { id: string; qty: number };
export type CartState = { items: Record<string, CartItem> };

export type CartAction =
  | { type: 'ADD'; id: string; qty?: number; stock?: number }
  | { type: 'SET_QTY'; id: string; qty: number; stock?: number }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' };
