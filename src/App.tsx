import './App.css'

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Explore from "./pages/Explore";
import Essentials from "./pages/Essentials";
import Navbar from "./components/Navbar";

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
    </>
  );
}

export default App
