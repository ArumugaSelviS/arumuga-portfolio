import React from "react";
import { Code, Briefcase } from "lucide-react";

export default function SkillsCertsExp() {
  return (
    <section id="skills" className="py-20 bg-gray-950 text-white text-center">
      {/* 🧠 SKILLS SECTION */}
      <h2 className="text-4xl font-bold text-purple-400 mb-10">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
        {[
          "Python",
          "Java",
          "C++",
          "MySQL",
          "Pandas",
          "NumPy",
          "TensorFlow",
          "PyTorch",
          "Keras",
          "React.js",
          "Flask",
          "Streamlit",
          "Power BI",
          "Machine Learning",
          "Data Analysis",
          "GitHub",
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
          <li>
            Microsoft Certified: Azure AI Engineer Associate (Valid: Jan 2026 -
            Jan 2027)
          </li>
          <li>
            Active IEEE Member engaged in technical learning, research
            activities, and professional development programs.
          </li>
          <li>NPTEL: Design and Implementation of Human Computer Interface</li>
          <li>NPTEL: Introduction to Industry 4.0 and Industrial IoT</li>
          <li>IIT Bombay Spoken Tutorial: Java</li>
          <li>IIT Bombay Spoken Tutorial: Python 3.4.3</li>
          <li>
            Completed 3-Day Capacity Building Program on Next Generation
            Intelligence and AI for Real-World Applications.
          </li>
          <li>
            Awarded Management Scholarship of ₹10,000 for maintaining a CGPA
            between 8.0 and 8.5.
          </li>
          <li>
            Presented the paper "AgrilinkAI: A Smarter Supply Chain from Farm to
            Factory" at NEXCODIA 2025.
          </li>
        </ul>
      </div>

      {/* 💼 EXPERIENCE SECTION */}
      <h2 id="experience" className="text-4xl font-bold text-purple-400 mb-8">
        Experience
      </h2>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Surfersway Internship */}
        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-lg text-left">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-purple-400 w-8 h-8" />
            <h3 className="text-2xl font-semibold">
              Machine Learning Intern
            </h3>
          </div>

          <p className="text-gray-400 mb-4">
            <b>Surfersway Private Ltd., Tirunelveli</b> — 30 Days Internship
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>
              Developed a House Price Prediction model using regression
              techniques.
            </li>
            <li>
              Performed data preprocessing, feature engineering, and model
              evaluation.
            </li>
            <li>
              Worked with real-world datasets to gain practical machine learning
              experience.
            </li>
            <li>
              Applied predictive analytics techniques for data-driven
              decision-making.
            </li>
          </ul>
        </div>

        {/* Infosys Internship */}
        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-lg text-left">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-purple-400 w-8 h-8" />
            <h3 className="text-2xl font-semibold">
              Infosys Springboard Virtual Internship 6.0
            </h3>
          </div>

          <p className="text-gray-400 mb-4">
            <b>Artificial Intelligence Project Development</b>
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>
              Developed an AI-powered Fitness Recommendation System that
              generates personalized workout plans.
            </li>
            <li>
              Utilized React, Flask, Python, MySQL, and Groq API to build the
              application.
            </li>
            <li>
              Designed responsive user interfaces and integrated backend
              services.
            </li>
            <li>
              Successfully deployed the application on Render for public access.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}