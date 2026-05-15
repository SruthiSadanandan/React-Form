import { useState } from "react";

function Counters() {
    const [count, setCount] = useState(0);
    console.log(count);
    return (
        <>
            <h2>Count: {count}</h2>
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "start",
                height: "100vh"
            }}>
                <button
                    onClick={() => setCount(count + 1)}
                    style={{ width: "150px", height: "50px" }}
                >
                    Increment
                </button>
            </div>
        </>
    )
}
export default Counters;