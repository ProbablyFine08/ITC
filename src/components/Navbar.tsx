import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar glass">
      <h1 className="logo">Eastwood Ortigas</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/essentials">Essentials</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;