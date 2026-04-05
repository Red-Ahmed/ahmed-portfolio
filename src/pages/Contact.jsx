import React from "react";

const Contact = () => (
  <section
    id="contact"
    className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-tr from-gray-900 via-indigo-900 to-purple-900 text-white py-20 px-8 overflow-hidden group"
  >
    {/* Neon & Glow Styles */}
    <style>{`
      @keyframes gradient-move {
        0% {background-position: 0% 50%;}
        50% {background-position: 100% 50%;}
        100% {background-position: 0% 50%;}
      }
      .animate-gradient {
        background-size: 400% 400%;
        animation: gradient-move 25s ease infinite;
      }

      /* Floating neon shapes */
      @keyframes float {
        0% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0.5; }
        50% { transform: translateY(-25px) rotate(180deg) scale(1.2); opacity: 0.3; }
        100% { transform: translateY(0px) rotate(360deg) scale(1); opacity: 0.5; }
      }
      .shape {
        position: absolute;
        opacity: 0.5;
        animation: float 12s ease-in-out infinite;
        filter: drop-shadow(0 0 10px rgba(255,255,255,0.6));
        transition: transform 0.5s ease, opacity 0.5s ease;
      }
      .group:hover .shape {
        transform: translateY(-15px) rotate(45deg) scale(1.1);
        opacity: 0.35;
      }

      /* Clip paths */
      .clip-triangle { clip-path: polygon(50% 0%, 0% 100%, 100% 100%); }
      .clip-hex { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }

      /* Neon buttons */
      .neon-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid #00ffff;
        box-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 20px #00ffff;
        transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
      }
      .neon-btn:hover {
        transform: scale(1.05);
        border-color: #ff00ff;
        box-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff;
      }
    `}</style>

    {/* Animated Gradient Background */}
    <div className="absolute inset-0 animate-gradient opacity-30 pointer-events-none"></div>

    {/* Neon Floating Shapes */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="shape w-16 h-16 bg-purple-500 clip-triangle left-10 top-20 animate-[float_12s_ease-in-out_infinite]"></div>
      <div className="shape w-12 h-12 bg-cyan-400 left-1/3 top-1/4 animate-[float_8s_ease-in-out_infinite]"></div>
      <div className="shape w-20 h-20 bg-pink-500 clip-hex right-20 top-1/3 animate-[float_10s_ease-in-out_infinite]"></div>
      <div className="shape w-10 h-10 bg-indigo-400 right-1/4 top-2/3 animate-[float_7s_ease-in-out_infinite]"></div>
      <div className="shape w-8 h-8 bg-purple-400 left-1/2 top-3/4 animate-[float_9s_ease-in-out_infinite]"></div>
    </div>

    {/* Heading */}
    <h2 className="text-4xl font-bold mb-4 z-10 relative drop-shadow-xl">Contact Me</h2>
    <p className="text-lg mb-2 z-10 relative">You can reach me via email or social media.</p>

    {/* Email */}
    <p className="text-cyan-400 text-lg mb-8 z-10 relative">redwanerror1@gmail.com</p>

    {/* Buttons */}
    <div className="flex gap-4 flex-wrap justify-center z-10 relative">
      {[
        { label: "Email Me", link: "mailto:redwanerror1@gmail.com" },
        { label: "GitHub", link: "https://github.com/Red-Ahmed" },
        { label: "LinkedIn", link: "https://www.linkedin.com/in/redwan-ahmed-5b807938a/" },
        { label: "Facebook", link: "https://www.facebook.com/redwan.ahmed.327126/" },
      ].map((btn, idx) => (
        <a
          key={idx}
          href={btn.link}
          target={btn.link.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="neon-btn px-6 py-3 rounded-2xl text-white font-semibold"
        >
          {btn.label}
        </a>
      ))}
    </div>
  </section>
);

export default Contact;