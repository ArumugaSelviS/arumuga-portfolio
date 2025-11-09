import React, { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  // 🧠 Your actual projects with GitHub & screenshots
  const projects = [
    {
      title: "Caralyze App – Car Sales Analysis",
      description:
        "Developed data-driven analysis of car sales to uncover key factors impacting vehicle pricing, resale value, and performance across manufacturers and models.",
      tech: "Python, Pandas, Matplotlib, Machine Learning",
      image: "/src/assets/caralyze.png", // add PNG here
      github: "https://github.com/ArumugaSelviS/ArumugaSelviS",
    },
    {
      title: "Personal File Storage System",
      description:
        "A secure file storage manager built using C and Python. Supports file creation, reading, appending, and deletion with user authentication.",
      tech: "C, Python, File Handling, Authentication",
      image: "/src/assets/file_storage.png", // add PNG here
      github: "https://github.com/ArumugaSelviS/Miniproj-OS",
    },
    {
      title: "Memozy – Notes & Reminder App",
      description:
        "A productivity web app for creating, editing, and organizing notes with smart reminders and cloud-based synchronization.",
      tech: "React.js, Node.js, MongoDB, Express.js",
      image: "/src/assets/memozy.png", // add PNG here
      github: "https://github.com/ArumugaSelviS/memozy",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-950 text-center text-white">
      <h2 className="text-4xl font-bold text-purple-400 mb-12">My Projects</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-4">
        {projects.map((proj, index) => (
          <div
            key={index}
            className="bg-gray-800/70 p-6 rounded-2xl shadow-lg hover:shadow-purple-400/20 hover:scale-105 transform transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">{proj.title}</h3>
            <p className="text-gray-300 mb-2">{proj.description}</p>
            <p className="text-sm text-gray-500 mb-5">Tech: {proj.tech}</p>

            <div className="flex justify-center gap-3">
              {/* View Project Button */}
              <button
                onClick={() => setSelected(proj.image)}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-full transition"
              >
                <ExternalLink className="w-4 h-4" />
                View Project
              </button>

              {/* GitHub Button */}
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

      {/* Modal for Project Screenshot */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
          onClick={() => setSelected(null)}
        >
          <div className="relative">
            <img
              src={selected}
              alt="Project Screenshot"
              className="max-h-[80vh] max-w-[90vw] rounded-lg border border-purple-400 shadow-lg"
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
