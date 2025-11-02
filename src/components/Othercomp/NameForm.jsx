import { useState } from "react";


function NameForm() {
    const [myname, setmyname] = useState("");
    const [surname, setSurname] = useState("");
    return (
        <div>
            <h2>Name Form Component</h2>
            <label>Enter your name:
            <input value={myname}
             onChange={(e) => setmyname(e.target.value)} 
             type="text" 
             placeholder="Enter your name">
            </input>
            </label>
            <hr />
            <label>Your surname:</label>
            I want input value to be stored in 'surname' variable
            <input type="text"  placeholder="Enter your surname" 
            onChange={(e) => setSurname(e.target.value)} />  
            <hr />

            <p>Hello, {myname || 'stranger'}!</p>
            <p>Your surname is: {surname || 'unknown'}</p>
        </div>
    );
}
export default NameForm;