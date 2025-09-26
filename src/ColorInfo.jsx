import React from "react";

function hexToRgb(hex) {
    if (!hex || hex[0] !== "#" || hex.length !== 7) return "Niepoprawny format";
    let bigin = parseInt(hex.slice(1), 16);
    let r = (bigin >> 16) & 255;
    let g = (bigin >> 8) & 255;
    let b = bigin & 255;
    return `${r}, ${g}, ${b}`;
}

const ColorInfo = ({ color }) => {
    return (
        <div>
            <h3>Informacje o kolorze:</h3>
            <p><strong>HEX: </strong> {color}</p>
            <p><strong>RGB: </strong> {hexToRgb(color)}</p>
        </div>
    );
};

export default ColorInfo;
