import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <Navbar />
      
      <Sidebar expanded={expanded} setExpanded={setExpanded} />

      <div className={`pt-14 transition-all duration-300 ${
          expanded ? "ml-[280px]" : "ml-[120px]"}`}>
            
        <main className="p-10">
          {children}
        </main>
      </div>
    </div>
  );
}