import React from "react";
import project1 from "../assets/texi.jpg";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

const Projects = () => (
  <section
    id="projects"
    className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-tr from-gray-900 via-indigo-950 to-purple-900 text-white py-20 px-8 overflow-hidden group"
  >
    {/* Neon & Glow Styles */}
    <style>{`
      @keyframes float {
        0% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.4; }
        50% { transform: translateY(-25px) rotate(180deg) scale(1.2); opacity: 0.2; }
        100% { transform: translateY(0px) rotate(360deg) scale(1); opacity: 0.4; }
      }

      .shape {
        position: absolute;
        opacity: 0.4;
        animation: float 12s ease-in-out infinite;
        filter: drop-shadow(0 0 10px rgba(255,255,255,0.6));
        transition: transform 0.5s ease, opacity 0.5s ease;
      }

      .group:hover .shape {
        transform: translateY(-15px) rotate(45deg) scale(1.1);
        opacity: 0.3;
      }

      .clip-triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }
      .clip-hex { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }

      /* Glassmorphic card hover glow */
      .project-card {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .project-card:hover {
        transform: scale(1.05);
        box-shadow: 0 0 15px #00ffff, 0 0 30px #ff00ff, 0 0 45px #ff00ff;
      }
    `}</style>

    {/* Floating Neon Shapes */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="shape w-16 h-16 bg-purple-500 clip-triangle left-10 top-20 animate-[float_12s_ease-in-out_infinite]"></div>
      <div className="shape w-12 h-12 bg-cyan-400 left-1/3 top-1/4 animate-[float_8s_ease-in-out_infinite]"></div>
      <div className="shape w-20 h-20 bg-pink-500 clip-hex right-20 top-1/3 animate-[float_10s_ease-in-out_infinite]"></div>
      <div className="shape w-10 h-10 bg-indigo-400 right-1/4 top-2/3 animate-[float_7s_ease-in-out_infinite]"></div>
      <div className="shape w-8 h-8 bg-purple-400 left-1/2 top-3/4 animate-[float_9s_ease-in-out_infinite]"></div>
    </div>

    {/* Section Heading */}
    <h2 className="text-4xl font-bold mb-10 z-10 relative drop-shadow-xl">My Projects</h2>

    {/* Project Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 z-10 relative">
      {[project1, project2, project3].map((project, idx) => (
        <div
          key={idx}
          className="project-card p-6 rounded-xl shadow-lg"
        >
          <img src={project} alt={`Project ${idx + 1}`} className="mb-4 rounded-lg shadow" />
          <h3 className="text-2xl font-semibold mb-2">Project {idx + 1}</h3>
          <p>Short description of project {idx + 1}.</p>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;