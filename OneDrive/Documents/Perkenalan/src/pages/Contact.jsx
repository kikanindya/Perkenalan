import { FiMail, FiInstagram, FiLinkedin, FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#f0f4ff] px-6 md:px-16 pt-16 flex flex-col items-center">

      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center animate-fadeDown"> 
        Let's Get in Touch! 
      </h1>

      <p className="text-gray-700 mb-10 text-center max-w-2xl leading-relaxed animate-fadeDown opacity-0" style={{ animationDelay: '0.1s' }}>
        Hit me up if you want to chat, work on a project together, or just say hi. Here are the ways you can reach me:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">

        <a href="mailto:kikan@example.com"
          className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fadeDown opacity-0"
          style={{ animationDelay: '0.2s' }}>
          <FiMail size={28} className="text-blue-500" />
          <span className="text-gray-800 font-medium">kikanbae03@gmail.com</span>
        </a>

        <a href="https://instagram.com/kikanindya"
          className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fadeDown opacity-0"
          style={{ animationDelay: '0.3s' }}>
          <FiInstagram size={28} className="text-pink-500" />
          <span className="text-gray-800 font-medium">@kikanindya</span>
        </a>

        <a href="https://wa.me/6282286993813"
          className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fadeDown opacity-0"
          style={{ animationDelay: '0.4s' }}>
          <FiPhone size={28} className="text-green-500" />
          <span className="text-gray-800 font-medium">+62 822-8699-3813</span>
        </a>

        <a href="https://linkedin.com/in/kikanindya"
          className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fadeDown opacity-0"
          style={{ animationDelay: '0.5s' }}>
          <FiLinkedin size={28} className="text-blue-700" />
          <span className="text-gray-800 font-medium">linkedin.com/in/kikanindya</span>
        </a>
      </div>
    </div>
  );
}