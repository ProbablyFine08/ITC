import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);

    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar glass ${isScrolled ? "scrolled" : ""}`}>
      <h1 className="logo">Eastwood Ortigas</h1>

      <div className="nav-links">
        <Link to="/" onClick={scrollToTop}>Home</Link>
        <Link to="/explore" onClick={scrollToTop}>Explore</Link>
        <Link to="/essentials" onClick={scrollToTop}>Essentials</Link>
        <Link to="/about" onClick={scrollToTop}>About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
