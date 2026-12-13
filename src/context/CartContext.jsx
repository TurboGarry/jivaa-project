import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { products } from "../data/mockData";
const CartContext = createContext(null);
const STORAGE_KEY = "jivaa.cart";
function initialCart() { try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; } }
function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const product = products.find((item) => item.id === action.id);
      if (!product || state[action.id] >= product.stock) return state;
      return { ...state, [action.id]: (state[action.id] || 0) + 1 };
    }
    case "remove": {
      const next = { ...state };
      if ((next[action.id] || 0) <= 1) delete next[action.id];
      else next[action.id]--;
      return next;
    }
    case "clear":
      return {};
    default:
      return state;
  }
}
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, initialCart);
  useEffect(() => { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Persistence is optional in restricted browsers. */ } }, [items]);
  const value = useMemo(
    () => ({
      items,
      add: (id) => dispatch({ type: "add", id }),
      remove: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
      count: Object.values(items).reduce((a, b) => a + b, 0),
    }),
    [items],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart requires CartProvider");
  return ctx;
}
