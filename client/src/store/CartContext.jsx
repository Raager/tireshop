import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'tireshop_cart';

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.tire.id === action.tire.id);
      if (existing) {
        return state.map((item) =>
          item.tire.id === action.tire.id
            ? { ...item, quantity: Math.min(item.quantity + action.quantity, item.tire.stock) }
            : item
        );
      }
      return [...state, { tire: action.tire, quantity: action.quantity }];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.tire.id !== action.tireId);

    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return state.filter((item) => item.tire.id !== action.tireId);
      }
      return state.map((item) =>
        item.tire.id === action.tireId
          ? { ...item, quantity: Math.min(action.quantity, item.tire.stock) }
          : item
      );
    }

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (tire, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', tire, quantity });
  };

  const removeItem = (tireId) => {
    dispatch({ type: 'REMOVE_ITEM', tireId });
  };

  const updateQuantity = (tireId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', tireId, quantity });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + parseFloat(item.tire.price) * item.quantity,
    0
  );

  const isInCart = (tireId) => items.some((item) => item.tire.id === tireId);

  const getItemQuantity = (tireId) => {
    const item = items.find((i) => i.tire.id === tireId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
