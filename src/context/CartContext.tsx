import React from 'react';
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { CartAction, CartState } from '../type';
import type { CartContextValue } from './CartContextValue';

const CartContext = createContext<CartContextValue | undefined>(undefined);

const initial: CartState = (() => {
  try {
    const saved = localStorage.getItem('cart_v1');
    return saved ? JSON.parse(saved) as CartState : { items: {} };
  } catch {
    return { items: {} };
  }
})();

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const { id, qty = 1, stock = Number.POSITIVE_INFINITY } = action;
      const current = state.items[id]?.qty ?? 0;
      const nextQty = Math.min(current + qty, stock);
      return { ...state, items: { ...state.items, [id]: { id, qty: nextQty } } };
    }
    case 'SET_QTY': {
      const { id, qty, stock = Number.POSITIVE_INFINITY } = action;
      const nextQty = Math.max(1, Math.min(qty, stock));
      return { ...state, items: { ...state.items, [id]: { id, qty: nextQty } } };
    }
    case 'REMOVE': {
      const copy = { ...state.items };
      delete copy[action.id];
      return { ...state, items: copy };
    }
    case 'CLEAR':
      return { items: {} };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(state));
  }, [state]);

  const value = useMemo<CartContextValue>(() => ({
    items: state.items,
    add: (id, qty = 1, stock) => dispatch({ type: 'ADD', id, qty, stock }),
    setQty: (id, qty, stock)   => dispatch({ type: 'SET_QTY', id, qty, stock }),
    remove: (id)               => dispatch({ type: 'REMOVE', id }),
    clear: ()                  => dispatch({ type: 'CLEAR' }),
  }), [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
