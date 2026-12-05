import heroImg from '../assets/hero1.png'
import './Essentials.css'

function Essentials() {
  return (
<>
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