import React from "react";

const ColorPreview = ({color}) => {
    return (
        <div
            className="color-preview"
            style={{backgroundColor:color}}
        ></div>
    );
};
export default ColorPreview;