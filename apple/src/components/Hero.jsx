import React from "react";
function Hero() {
  return (
    <section id="hero">
      <div>
        <h1>MACBOOK PRO</h1>
        <img src="/title.png" alt="macbook-title" />
      </div>
      <video src="/videos/hero.mp4" loop autoPlay muted playsInline></video>
      <button>Buy</button>
      <p>From $1599 or $133/mo for 12 months</p>
    </section>
  )
}
export default Hero;