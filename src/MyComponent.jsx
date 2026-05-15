import React from "react";
import Event from "./Event";
import Parent from "./Parent";
import Ternery from "./Ternery";

function MyComponent(){
    
  const isLoading = false;

  const error=false;
  // if isLoading is true, show loading message.g
    if(isLoading) return <h1>Loading...</h1>
    // if error is true, show error message
    if(error) return <Parent/>
    // else show the content
    return <Ternery/>
}
export default MyComponent;
