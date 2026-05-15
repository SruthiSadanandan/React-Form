import { useState } from "react";

export default function Controlled() {
    const [value , setValue] = useState("");

    return(
        <>
        <h1>Controlled statement</h1>
        <input value={value} onChange={e => setValue(e.target.value)}/>

        <h1>This is your input {value}</h1>
        </>
    );
}