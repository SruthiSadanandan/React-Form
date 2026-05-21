// src/context/CartContext.jsx

import { createContext, useReducer } from "react";
import { cartReducer, initialState } from "./CartReducer";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;