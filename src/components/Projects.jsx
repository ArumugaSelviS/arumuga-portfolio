import React, { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

import fitnessAI from "../assets/fitness_ai.png";
import placementTracker from "../assets/placement_tracker.png";
import caralyze from "../assets/caralyze.png";
import fileSearch from "../assets/file_search.png";
import zaptaste from "../assets/zaptaste.png";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      title: "Fitness AI Assistant",
      description:
        "Developed an AI-powered fitness recommendation system that generates personalized workout plans based on user goals, fitness levels, and available equipment. Built during Infosys Springboard Virtual Internship 6.0 and deployed on Render.",
      tech: "React.js, Flask, Python, MySQL, Groq API",
      image: fitnessAI,
      github: "https://github.com/ArumugaSelviS/FitPlan-AI-Personalized-Fitness-Plan-Generator",
    },

    {
      title: "Placement Preparation & Internship Tracker",
      description:
        "Designed a web-based platform to track placement preparation activities, internships, programming progress, and certifications. Implemented CRUD operations, user authentication, and MySQL database integration.",
      tech: "Python, Flask, MySQL, HTML, CSS, JavaScript",
      image: placementTracker,
      github: "https://github.com/ArumugaSelviS/placementTracker-DBMS",
    },

    {
      title: "Caralyze – Car Sales Analysis",
      description:
        "Developed an interactive dashboard for analyzing car sales data. Performed data cleaning, visualization, and trend analysis to generate actionable business insights and support data-driven decision making.",
      tech: "Python, Pandas, Streamlit, Matplotlib",
      image: caralyze,
      github: "https://github.com/ArumugaSelviS/carsales",
    },

    {
      title: "File Search and Upload System",
      description:
        "Built a file management platform that organizes uploaded file metadata using a Binary Search Tree to achieve efficient search and retrieval performance.",
      tech: "Node.js, Express.js, JavaScript, Binary Search Tree",
      image: fileSearch,
      github: "https://github.com/ArumugaSelviS/File-Search-Upload-System",
    },

    {
      title: "ZapTaste – AI Powered Food Delivery App",
      description:
        "Developed a food delivery application featuring restaurant browsing, menu management, secure authentication, AI-powered food suggestions, location-based services, and real-time order tracking.",
      tech: "React.js, Node.js, MongoDB, Express.js",
      image: zaptaste,
      github: "https://github.com/ArumugaSelviS/Food_delivery_app",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-gray-950 text-center text-white"
    >
      <h2 className="text-4xl font-bold text-purple-400 mb-12">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-4">
        {projects.map((proj, index) => (
          <div
            key={index}
            className="bg-gray-800/70 p-6 rounded-2xl shadow-lg hover:shadow-purple-400/20 hover:scale-105 transform transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {proj.title}
            </h3>

            <p className="text-gray-300 mb-2">
              {proj.description}
            </p>

            <p className="text-sm text-gray-500 mb-5">
              Tech: {proj.tech}
            </p>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setSelected(proj.image)}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-full transition"
              >
                <ExternalLink className="w-4 h-4" />
                View Project
              </button>

              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 px-4 py-2 rounded-full transition"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected}
              alt="Project Screenshot"
              className="max-h-[85vh] max-w-[95vw] object-contain rounded-lg border border-purple-400 shadow-lg"
            />

            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm text-white"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}