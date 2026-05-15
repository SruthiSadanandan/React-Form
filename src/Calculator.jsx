import { useState } from "react";

function Calculator() {

    const [value, setValue] = useState("");

    const handleClick = (data) => {
        setValue(value + data);
    };

    const clearData = () => {
        setValue("");
    };

    const getResult = () => {

        try {

            setValue(eval(value));

        } catch {

            setValue("Error");
        }
    };

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                backgroundColor: "#ececec"
            }}
        >

            <div
                style={{
                    width: "250px",
                    padding: "20px",
                    border: "1px solid #ccc",
                    // backgroundColor: "white",
                    borderRadius: "10px"
                }}
            >

                <input
                    type="text"
                    value={value}
                    readOnly
                    style={{
                        width: "100%",
                        height: "50px",
                        marginBottom: "10px",
                        fontSize: "20px",
                        textAlign: "right"
                    }}
                />

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4,1fr)",
                        gap: "10px"
                    }}
                >

                    <button onClick={clearData}>C</button>

                    <button onClick={() => handleClick("/")}>/</button>

                    <button onClick={() => handleClick("*")}>*</button>

                    <button onClick={() => handleClick("-")}>-</button>

                    <button onClick={() => handleClick("7")}>7</button>

                    <button onClick={() => handleClick("8")}>8</button>

                    <button onClick={() => handleClick("9")}>9</button>

                    <button onClick={() => handleClick("+")}>+</button>

                    <button onClick={() => handleClick("4")}>4</button>

                    <button onClick={() => handleClick("5")}>5</button>

                    <button onClick={() => handleClick("6")}>6</button>

                    <button onClick={getResult}>=</button>

                    <button onClick={() => handleClick("1")}>1</button>

                    <button onClick={() => handleClick("2")}>2</button>

                    <button onClick={() => handleClick("3")}>3</button>

                    <button onClick={() => handleClick("0")}>0</button>

                </div>

            </div>

        </div>
    );
}

export default Calculator;