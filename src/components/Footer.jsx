import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 border-t border-purple-900 mt-10">
      <div className="max-w-5xl mx-auto text-center text-gray-400">
        © <span id="footer-year">{new Date().getFullYear()}</span> Arumuga Selvi S — Built with React & Tailwind
      </div>
    </footer>
  );
}
