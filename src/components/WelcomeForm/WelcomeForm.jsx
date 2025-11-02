import { useState } from 'react';
import style from './WelcomeForm.module.css';

function WelcomeForm() {
        let [myName, setMyName] = useState('');
        let [myEmail, setMyEmail] = useState('');
    return (
        <>
        <div>
        <div className={style.container}>
            <form>
                <label>
                    Name:
                    <input type="text" name="name" required value={myName} 
                    onChange={(e) => setMyName(e.target.value)} />
                </label>

                <label>
                    Email:
                    <input type="email" name="email" required value={myEmail} 
                    onChange={(e) => setMyEmail(e.target.value)} />
                </label>

                <input type="submit" value="Submit"
                 onClick={() => { alert(`Name: ${myName}, Email: ${myEmail}`); }} />

                <button type="button" onClick={() => { setMyName(''); setMyEmail(''); }}>Reset</button>
            </form>           
        </div>

        <div className={style.container}>
            <h3>Your Information</h3>
             <h5>Welcome, {myName || 'Guest'}!<br/>
             Your email: {myEmail || 'Not provided'}
             </h5> 
        </div>
        </div>
        </>
    );
}
export default WelcomeForm;