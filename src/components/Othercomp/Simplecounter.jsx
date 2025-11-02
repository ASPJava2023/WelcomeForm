import React from "react";
import  { useState } from "react" ;

function Simplecounter() {
    let [count,setcount] =useState(0);   

    return (
        <div>
            <h2>Simple Counter Component</h2>
            <h3>Count Value : {count} </h3>
            <button onClick={ ()=> setcount(count + 1) }>Increment</button>
            <button onClick={ ()=> setcount(count - 1) }>Decrement</button>
            </div>
    )
}
export default Simplecounter
