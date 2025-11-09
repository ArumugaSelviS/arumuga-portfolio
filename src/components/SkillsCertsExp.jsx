import React from "react";
import { Code, Award, Briefcase } from "lucide-react";

export default function SkillsCertsExp() {
  return (
    <section id="skills" className="py-20 bg-gray-950 text-white text-center">
      {/* 🧠 SKILLS SECTION */}
      <h2 className="text-4xl font-bold text-purple-400 mb-10">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
        {[
          "C",
          "C++",
          "Python",
          "Java",
          "MySQL",
          "React.js",
          "Machine Learning",
          "Tailwind CSS",
          "HTML",
          "CSS",
          "GitHub",
          "Data Analysis",
        ].map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800/70 p-4 rounded-xl hover:scale-105 transition shadow-lg"
          >
            <Code className="mx-auto mb-2 text-purple-400" />
            <p className="text-gray-200">{skill}</p>
          </div>
        ))}
      </div>

      {/* 🏅 CERTIFICATIONS SECTION */}
      <h2
        id="certifications"
        className="text-4xl font-bold text-purple-400 mb-8"
      >
        Certifications & Achievements
      </h2>

      <div className="max-w-4xl mx-auto bg-gray-800/60 p-8 rounded-2xl text-left text-gray-300 shadow-lg mb-16">
        <ul className="list-disc list-inside space-y-3">
          <li>NPTEL: Design and Implementation of Human Computer Interface</li>
          <li>NPTEL: Introduction to Industry 4.0 and Industrial IoT</li>
          <li>IIT Bombay Spoken Tutorial: Java (50%)</li>
          <li>IIT Bombay Spoken Tutorial: Python 3.4.3 (65%)</li>
          <li>Internship Certification for Machine Learning (30 Days)</li>
          <li>
            Completed 3 days capacity building program on <b>Next Gen
            Intelligence, Empowering Knowledge centric AI for Real-World
            Applications</b>.
          </li>
          <li>
            Management Scholarship (₹10,000) for maintaining CGPA between 8.0 –
            8.5
          </li>
        </ul>
      </div>

      {/* 💼 EXPERIENCE SECTION */}
      <h2 id="experience" className="text-4xl font-bold text-purple-400 mb-8">
        Experience
      </h2>

      <div className="max-w-3xl mx-auto bg-gray-800/60 p-8 rounded-2xl shadow-lg text-left">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="text-purple-400 w-8 h-8" />
          <h3 className="text-2xl font-semibold">Machine Learning Intern</h3>
        </div>
        <p className="text-gray-400 mb-4">
          <b>Surfersway Private Ltd., Tirunelveli</b> — 30 Days Internship
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Developed ML models for data classification and analysis.</li>
          <li>
            Worked on preprocessing and visualizing large datasets using Python.
          </li>
          <li>
            Built predictive analytics features to support data-driven
            decision-making.
          </li>
        </ul>
      </div>
    </section>
  );
}
