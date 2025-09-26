import React from "react";

const ColorPicker = ({color, setColor}) => {
    return (
        <div>
            <h3>Wybierz kolor: </h3>
            <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
            />
        </div>
    );
};
export default ColorPicker;