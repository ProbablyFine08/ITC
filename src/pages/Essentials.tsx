import { useState } from 'react';
import heroImg from '../assets/hero1.png'
import './Essentials.css'

function Essentials() {
  return (
<>
<nav>
  <button className="nav-button">Home</button>
  <button className="nav-button">About</button>
  <button className="nav-button">Explore</button>
  <button className="nav-button">Essentials</button>
</nav>
<section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        </section>
      </>
    );
    
}

export default Essentials