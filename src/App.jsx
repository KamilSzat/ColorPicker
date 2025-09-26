import React, {useState} from "react";
import ColorInfo from "./ColorInfo";
import ColorPreview from "./ColorPreview";
import ColorPicker from "./ColorPicker";
import './App.css';

function App() {
    const [color, setColor] = useState("orange");
    return (
        <div className="App">
            <h1>Color Picker</h1>
            <ColorPicker color={color} setColor={setColor}/>
            <ColorPreview color={color}/>
            <ColorInfo color={color}/>
        </div>
    );
}

export default App;
