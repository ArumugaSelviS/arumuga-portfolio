import React from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-30 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-white font-semibold">Arumuga Selvi S</div>
        <div className="space-x-4 hidden md:flex">
          <Link className="cursor-pointer primary-link" to="home" smooth offset={-80} duration={500}>Home</Link>
          <Link className="cursor-pointer primary-link" to="about" smooth offset={-80} duration={500}>About</Link>
          <Link className="cursor-pointer primary-link" to="projects" smooth offset={-80} duration={500}>Projects</Link>
          <Link className="cursor-pointer primary-link" to="contact" smooth offset={-80} duration={500}>Contact</Link>
          <a href="resume.pdf" className="ml-4 text-sm border px-3 py-1 rounded-md text-purple-100 border-purple-500">Resume</a>
        </div>

        {/* mobile menu simplified */}
      </div>
    </nav>
  );
}
