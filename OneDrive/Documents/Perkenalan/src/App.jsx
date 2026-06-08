// src/App.jsx
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Portofolio from "./pages/Portofolio";
import Contact from "./pages/Contact";

export default function App() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex min-h-screen w-full bg-[#f4f6fb] text-gray-800 transition-colors duration-300 overflow-x-hidden">
      
      {/* Sidebar tetap di paling kiri */}
      <Sidebar expanded={expanded} setExpanded={setExpanded} />
      
      {/* Area Kanan (Navbar + Konten Halaman) */}
      <div className={`flex-1 w-full transition-all duration-300 ${expanded ? "pl-64" : "pl-24"} pr-6 flex flex-col`}>
        
        {/* Navbar nempel di atas mengikuti lebar sidebar */}
        <Navbar />

        {/* 📐 SETELAN AWAL: Semua halaman dipukul rata agak ke bawah pakai pt-24 */}
        <div className="pt-24 pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portofolio" element={<Portofolio />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

      </div>

    </div>
  );
}