import { useState } from "react";

function Input() {
    const [text, setText] = useState("");
    return (
        <div className="container">
            <input type="text" placeholder="Type your name.." onChange={(e) => setText(e.target.value)}></input>
            <p> You typed : {text}</p>
        </div>
    );
}
export default Input;