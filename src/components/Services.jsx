import React from "react";

const cards = [
  { title: "Web Development", text: "Responsive websites using React, Tailwind and modern tooling." },
  { title: "AI & Data Science", text: "Data analysis and ML models for real-world problems." },
  { title: "UI/UX Design", text: "Designing clear and accessible interfaces." },
  { title: "Programming", text: "C / C++ / Python  and Data Structures algorithms." }
];

export default function Services() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-purple-300 text-center mb-8">Skills</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="card p-6">
              <h3 className="text-xl font-bold text-white mb-2">{c.title}</h3>
              <p className="text-gray-300">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
