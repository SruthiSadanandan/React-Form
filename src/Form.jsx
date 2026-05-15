import React from "react";
import { useState } from "react";
//Simple form with controlled input and submit handler
export default function Form(){
    //current name and function to update it
    const [name,setName]=useState("");
    //event handler for form submission
    const submit=(e)=>{
        e.preventDefault();
        console.log(name);
    }
    return(
        //ON submit, call submit handler
        <>
        <form onSubmit={submit}>
            <input
                type="text"
                value={name}
                //update name state on input change
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter your name"
            />
            <h1>Your name is: {name}</h1>
            <button type="submit">Submit</button>
        </form>
        </>
    )
}