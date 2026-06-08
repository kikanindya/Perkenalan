// src/components/Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiHome, FiUser, FiMail, FiBriefcase } from "react-icons/fi";
import Frieren from "../assets/Frieren.jpg";

export default function Sidebar({ expanded, setExpanded }) {
  const location = useLocation();

  const menus = [
    { name: "Home", icon: <FiHome />, path: "/" },
    { name: "About", icon: <FiUser />, path: "/about" },
    { name: "Portofolio", icon: <FiBriefcase />, path: "/portofolio" },
    { name: "Contact", icon: <FiMail />, path: "/contact" },
  ];

  return (
    <div className="fixed left-6 top-20 bottom-6 z-50">
      <div className={`h-full bg-blue-200 rounded-[50px] shadow-md transition-all duration-300 flex flex-col justify-between py-5
        ${expanded ? "w-52 px-4" : "w-16 px-2"}`}>
        
        <div className="flex flex-col items-center w-full">
          <button onClick={() => setExpanded(!expanded)}
            className="mb-5 text-[#6b7a99] flex justify-center w-full">
            <FiMenu size={18} />
          </button>

          <div className="flex flex-col items-center mb-5 w-full">
            <div className="w-10 h-10 rounded-full overflow-hidden mb-2">
              <img src={Frieren} className="w-full h-full object-cover" alt="Profile" />
            </div>

            {expanded && (
              <div className="text-center leading-tight">
                <h2 className="text-xs font-semibold text-gray-500">Nama</h2>
                <p className="text-[10px] text-gray-500">Information Systems '24</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 w-full mt-6">
            {menus.map((menu, index) => {
              const isActive = location.pathname === menu.path;

              return (
                <Link key={index} to={menu.path}
                  className={`relative flex items-center w-full rounded-xl transition-all duration-200 group
                    ${expanded ? "gap-3 px-3 py-2 justify-start" : "justify-center py-2"}
                    ${isActive ? "bg-white shadow text-gray-500" : "text-[#6b7a99] hover:bg-white/60"}`}
                >
                  <span className="text-base">{menu.icon}</span>
                  {expanded && <span className="text-xs font-medium">{menu.name}</span>}
                  
                  {/* Tooltip pas sidebar mengecil */}
                  {!expanded && (
                    <span className="absolute left-full ml-2 px-2 py-1 text-xs bg-white text-[#4b5a78] rounded-md shadow opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap z-50 pointer-events-none">
                      {menu.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="w-full pt-4 text-center">
          {expanded && (
            <p className="text-[10px] text-gray-400 font-medium tracking-wider">
              © 2026 Portfolio
            </p>
          )}
        </div>
      
      </div>
    </div>
  );
}