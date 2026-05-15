import React from "react";//file name and fn name is same

function Sample(){
    return (
        //Using React Fragment,No extra html,avoid unneccessary div,keep html clean,
        <React.Fragment>
    <h1>Hello B231</h1>
        <h2>Welcome</h2>
        </React.Fragment>
        // cause an error use react fragment
        // div is a fragment
        //most common 
    //     <div>
//  <h1>Hello B231</h1>
//         <h2>Welcome</h2>
    //     </div>
    
    );//close with ;
}

export default Sample;