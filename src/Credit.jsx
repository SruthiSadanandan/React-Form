import { useState } from "react";

function Credit() {

  const [cardNumber, setCardNumber] =
    useState("");

  // Validation Function
  const isValidCard =
    /^\d{16}$/.test(cardNumber);

  return (

    <div
      style={{
        padding: "40px",
        fontFamily: "monospace"
      }}
    >



      <p>
   
      </p>

      <div style={{ marginTop: "20px" }}>

        <label
          style={{
            fontSize: "24px",
            marginRight: "10px"
          }}
        >
          Enter CreditCard:
        </label>

        <input
          type="text"
          value={cardNumber}
          onChange={(e) =>
            setCardNumber(e.target.value)
          }
          placeholder="Enter card number"
          style={{
            padding: "8px",
            width: "250px",
            fontSize: "18px"
          }}
        />

      </div>

      {

        cardNumber.length > 0 &&

        (

          isValidCard ?

            (

              <p
                style={{
                  color: "green",
                  fontSize: "22px"
                }}
              >
                Valid CreditCard Number
              </p>

            )

            :

            (

              <p
                style={{
                  color: "red",
                  fontSize: "22px"
                }}
              >
                Enter valid CreditCard Number
              </p>

            )

        )

      }

    </div>

  );
}

export default Credit;