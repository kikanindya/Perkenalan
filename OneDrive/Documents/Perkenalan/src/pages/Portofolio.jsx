import React, { useState } from "react";
import scoopsmile from "../assets/Scoopsmile.png";
import canteen from "../assets/CanteenManagement.png";
import login from "../assets/login.png";
import laundry from "../assets/laundry.png";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const projects = [
    {
      title: "Scoop Smile Web",
      tech: ["Laravel", "Blade", "Tailwind CSS"],
      desc: "A web-based management and sales application for an ice cream shop, featuring an automated stock inventory system and a highly functional admin dashboard for sales reports.",
      image: scoopsmile,
    },

    {
      title: "Canteen Management Web",
      tech: ["HTML", "React.js", "Tailwind CSS"],
      desc: "Developed a canteen management system designed to track real-time inventory, analyze best-selling food items, and successfully published the research in a SINTA 4 Certified Journal.",
      image: canteen,
      link: "https://github.com/Fuiraaa/projek-rpl-sistem-manajemen-kantin-berbasis-web"
    },

    {
      title: "Protein INTEL",
      tech: ["Figma", "PHP", "Blade"],
      desc: "Design and code a web-based TOEFL simulation platform with my team for the Academic Research and Technology Division to provide interactive English proficiency testing and automated scoring.",
      image: login,
      link: "https://protein.intelunsri.org"
    },

    {
      title: "Customer Laundry",
      tech: ["Figma"],
      desc: "Designed an intuitive and user-centered mobile application prototype for laundry services, focusing on seamless order placement, real-time tracking, and a clean interface.",
      image: laundry,
      link: "https://www.figma.com/design/r7sZ7DDu4lPUmcujCA3rat/Aqualish---Customer?node-id=0-1&p=f&t=gFF4JCubzpCarsWa-0"
    },
  ];

  const handleClose = () => { setSelectedImg(null); setIsZoomed(false); };

  return (
    <div className="min-h-screen bg-[#f8faff] px-6 md:px-16 pt-4 pb-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-2 animate-fadeUp">
        My Creative Works
      </h1>
      <p className="text-gray-500 mb-10 animate-fadeUp opacity-0" style={{ animationDelay: '0.1s' }}>
        Selected projects that showcase my technical skills and design sense.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
        {projects.map((p, i) => (
          <div key={i} 
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1 animate-fadeUp opacity-0"
            style={{ animationDelay: `${(i + 2) * 0.15}s` }}>

            <div className="relative h-48 bg-gray-200 overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={() => setSelectedImg(p.image)}/>
              
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer select-none">
                  🔗 Open Link
                </a>
              )}
            </div>
            
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">
                    {t}
                  </span>
                ))}
              </div>
              
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-block group-hover:text-blue-600 transition-colors">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-1.5 hover:underline">
                    {p.title}
                  </h3>
                </a>

              ) : (
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {p.title}
                </h3>
              )}
              
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeZoom"
          onClick={handleClose}>

          <button 
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full text-xl font-bold flex items-center justify-center transition-colors cursor-pointer"
            onClick={handleClose}>
            ✕
          </button>

          <div className={`max-w-5xl max-h-[85vh] overflow-auto rounded-lg transition-transform duration-200 ${
              isZoomed ? "cursor-zoom-out" : "cursor-zoom-in" }`}
            onClick={(e) => {
              e.stopPropagation(); setIsZoomed(!isZoomed); }}>

            <img src={selectedImg} alt="Full Preview Jos Gandos" className={`rounded-lg max-w-full h-auto block select-none transition-transform duration-300 ${
                isZoomed ? "scale-150 max-w-none" : "scale-100" }`}/>
          </div>
        </div>
      )}
    </div>
  );
}