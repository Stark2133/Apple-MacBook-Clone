import React from "react";

function Performance(){
    <section id="performance">
        <h2>Next-level graphics performance. Game on.</h2>
        <div className="wrapper">
                {performance.Images.map((image)=> (
                    <img id={image.id} src={image.src} alt="" />
                ))}
        </div>
    </section>
}
export default Performance