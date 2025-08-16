 import type { CartState } from "../type";
    
export type CartContextValue = {
  items: CartState['items'];
  add: (id: string, qty?: number, stock?: number) => void;
  setQty: (id: string, qty: number, stock?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};