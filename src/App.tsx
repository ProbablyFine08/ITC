import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Explore from "./pages/Explore";
import Essentials from "./pages/Essentials";
import Navbar from "./components/Navbar";
import FAQ from "./components/FAQ.tsx";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/essentials" element={<Essentials />} />
      </Routes>
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
