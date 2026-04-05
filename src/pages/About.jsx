import React from "react";

const About = () => (
  <section
    id="about"
    className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-tr from-gray-900 via-indigo-950 to-purple-900 text-white p-12 md:p-20 overflow-hidden group"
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
    `}</style>

    {/* Floating Neon Shapes */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="shape w-16 h-16 bg-purple-500 clip-triangle left-10 top-20 animate-[float_12s_ease-in-out_infinite]"></div>
      <div className="shape w-12 h-12 bg-cyan-400 left-1/3 top-1/4 animate-[float_8s_ease-in-out_infinite]"></div>
      <div className="shape w-20 h-20 bg-pink-500 clip-hex right-20 top-1/3 animate-[float_10s_ease-in-out_infinite]"></div>
      <div className="shape w-10 h-10 bg-indigo-400 right-1/4 top-2/3 animate-[float_7s_ease-in-out_infinite]"></div>
      <div className="shape w-8 h-8 bg-purple-400 left-1/2 top-3/4 animate-[float_9s_ease-in-out_infinite]"></div>
    </div>

    {/* About Me Heading */}
    <h2 className="text-4xl font-bold mb-8 z-10 relative drop-shadow-xl">About Me</h2>

    {/* About Me Content */}
    <div className="max-w-3xl text-center space-y-4 text-lg md:text-xl z-10 relative">
      <p>
        Hi, I'm <span className="font-semibold">Ahmed</span>, a passionate <span className="font-semibold">frontend developer</span> with a strong interest in creating modern, responsive websites using <span className="font-semibold">React</span> and <span className="font-semibold">Tailwind CSS</span>.
      </p>
      <p>
        I have hands-on experience with projects involving <span className="font-semibold">dataset analysis</span> and <span className="font-semibold">machine learning</span>, combining my coding skills with data-driven insights to build practical solutions.
      </p>
      <p>
        My goal is to deliver <span className="font-semibold">beautiful</span>, <span className="font-semibold">user-friendly</span>, and <span className="font-semibold">efficient</span> web experiences.
      </p>
    </div>

    {/* Hobbies Section */}
    <div className="mt-12 text-center z-10 relative">
      <h3 className="text-3xl font-bold mb-4 drop-shadow-md">Hobbies & Interests</h3>
      <p className="max-w-2xl text-lg md:text-xl">
        In my free time, I enjoy <span className="font-semibold">playing games</span>, <span className="font-semibold">watching movies</span>, and <span className="font-semibold">exploring new concepts in machine learning</span>.
      </p>
    </div>
  </section>
);

export default About;