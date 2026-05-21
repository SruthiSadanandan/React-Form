// src/components/Cart.jsx

import { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {

  const { state, dispatch } = useContext(CartContext);

  return (
    <div>
      <h2>Shopping Cart</h2>

      {state.cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        state.cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: {
                    id: item.id,
                    quantity: item.quantity + 1,
                  },
                })
              }
            >
              +
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: {
                    id: item.id,
                    quantity:
                      item.quantity > 1
                        ? item.quantity - 1
                        : 1,
                  },
                })
              }
            >
              -
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE_ITEM",
                  payload: item.id,
                })
              }
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;