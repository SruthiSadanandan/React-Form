
//import useState from react,we are going tonuse thius fn
import { useState } from "react";
// //declare a function component called MultiForm    
export default function MultiForm() {
    //use the useState method and declare the current state and update state
//update the state of the form data using the useState , and initialize it as an empty object
  const [data, setData] = useState({});
//handleChange function to update the form data state when the user types in the input fields
  const handleChange = (e) => {
//use to store all the 3 data 1 common name called data and update the fn to update the the data state,and using the spread to store 1 variable instead of 3
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {//once data submitted ,it get printed in the console
    e.preventDefault();//to prevent the default behaviour of browsser

    console.log(data);//to get all the data in the console when the form is submitted
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        onChange={handleChange}
      />

      <button type="submit">
        Submit
      </button>
<h1>The name is {data.name}</h1>
<h2>The email is {data.email}</h2>
<h3>The password is {data.password}</h3>
    </form>
  );
}