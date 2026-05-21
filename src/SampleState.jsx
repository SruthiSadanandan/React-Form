import { useState } from "react";
function SampleState(){
const [email,setEmail]=useState("");
const [name,setName]=useState("");
console.log(email);
console.log(name);
return(
 <>
 <div>
    <input type="text" name="" id="" value={email} onChange={e=>setEmail(e.target.value)}></input>
    <input type="text" name="" id="" value={name} onChange={e=>setName(e.target.value)}></input>
 </div>
 </>   
)
}
export default SampleState;