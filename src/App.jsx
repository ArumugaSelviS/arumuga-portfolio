import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import SkillsCertsExp from "./components/SkillsCertsExp"; // ✅ Added
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import StarsCanvas from "./components/StarsCanvas";

export default function App() {
  return (
    <div className="min-h-screen relative">
      {/* 🌌 Animated background */}
      <StarsCanvas />

      {/* 🧭 Navigation Bar */}
      <Navbar />

      <main className="pt-24">
        {/* 🏠 Home / Hero Section */}
        <Hero />

        {/* 👩‍💻 About Section */}
        <About />

        {/* 🧰 Services Section */}
        <Services />

        {/* 💡 Skills, Certifications & Experience Section */}
        <SkillsCertsExp /> {/* 👈 Added here */}

        {/* 🚀 Projects Section */}
        <Projects />

        {/* 📞 Contact Section */}
        <Contact />

        {/* ⚙️ Footer */}
        <Footer />
      </main>
    </div>
  );
}

