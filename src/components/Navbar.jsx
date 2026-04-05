import React from "react";

const Navbar = () => (
  <nav className="bg-gray-800 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
    <h1 className="text-xl font-bold">Ahmed</h1>
    <ul className="flex gap-6">
      <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
      <li><a href="#about" className="hover:text-blue-400 transition-colors">About</a></li>
      <li><a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a></li>
      <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
    </ul>
  </nav>
);

export default Navbar;