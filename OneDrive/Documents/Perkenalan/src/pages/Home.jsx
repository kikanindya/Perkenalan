import { Link } from "react-router-dom";
import Frieren from "../assets/Frieren.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f0f4ff] px-6 md:px-16 pt-8 flex items-start justify-center">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-start gap-10">

        <div className="flex-1">
          <h1 className="text-4xl md:text-3xl font-bold text-gray-800 mb-4">
            Hey, I'm Kikan Anindya Prameswari
          </h1>
          <p className="text-gray-700 mb-4 leading-relaxed">
            I really love coding and making things look nice, even though I'm still exploring UI/UX design.
            I've had some experience in literacy projects, and I enjoy reading and watching anime, which often sparks my creativity.
            Combining my curiosity with coding lets me experiment and try new ideas, even on small personal projects.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            I'm someone who loves learning by doing. Whether it's building a mini web app, designing a small interface, or figuring out a tricky problem, I enjoy the challenge.
            I aim to create things that are not only functional but also enjoyable to use. I believe this mindset, along with my curiosity and creativity, makes me a good fit for projects where I can grow and contribute meaningfully.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <Link to="/contact" className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"> Contact Me </Link>
            <Link to="/portofolio" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"> See My Work </Link>
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <img src={Frieren} className="w-72 h-72 md:w-96 md:h-96 rounded-xl object-cover shadow-lg"/>
        </div>

      </div>
    </div>
  );
}
