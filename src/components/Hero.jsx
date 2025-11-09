import React from "react";
import Photo from "../assets/arumuga_photo.jpg";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section id="home" className="py-24 text-center px-4">
      <img src={Photo} alt="Arumuga" className="w-40 h-40 rounded-full mx-auto border-4 border-purple-500 object-cover shadow-xl" />
      <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-white">Arumuga Selvi S</h1>
      <p className="mt-2 text-purple-300">AI & Data Science Student</p>
      <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
        I build data-driven solutions and web apps. Skilled in Python, C/C++, ML, and full-stack development.
      </p>

      <div className="mt-6 flex items-center justify-center gap-4">
        <a className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md" href="mailto:arumugaselvis61@gmail.com">Get in touch</a>
        <Link to="projects" smooth offset={-80} duration={500} className="border border-purple-500 text-purple-200 px-4 py-2 rounded-md cursor-pointer">View Projects</Link>
      </div>
    </section>
  );
}
