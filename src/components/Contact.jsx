import React from "react";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-gray-900 to-black text-white text-center"
    >
      <h2 className="text-4xl font-bold text-purple-400 mb-8">Contact Me</h2>

      <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
        Feel free to reach out for collaborations, internships, or any
        exciting opportunities. I'm always open to connect!
      </p>

      {/* Contact Info Section */}
      <div className="max-w-4xl mx-auto bg-gray-800/60 p-8 rounded-2xl shadow-lg backdrop-blur-md grid md:grid-cols-3 gap-8">
        {/* Phone */}
        <div className="flex flex-col items-center md:items-start">
          <Phone className="text-purple-400 w-10 h-10 mb-2" />
          <h3 className="text-xl font-semibold">Phone</h3>
          <p className="text-gray-400 mt-1">+91 87542 34043</p>
        </div>

        {/* Email */}
        <div className="flex flex-col items-center md:items-start">
          <Mail className="text-purple-400 w-10 h-10 mb-2" />
          <h3 className="text-xl font-semibold">Email</h3>
          <a
            href="mailto:arumugaselvis61@gmail.com"
            className="text-gray-400 mt-1 hover:text-purple-300 transition"
          >
            arumugaselvis61@gmail.com
          </a>
        </div>

        {/* Address */}
        <div className="flex flex-col items-center md:items-start">
          <MapPin className="text-purple-400 w-10 h-10 mb-2" />
          <h3 className="text-xl font-semibold">Address</h3>
          <p className="text-gray-400 mt-1 leading-relaxed">
            1/71, Karmeganar Street, <br />
            Sivanthipatti, Tirunelveli, <br />
            Tamil Nadu, India
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-10 flex justify-center gap-6">
        <a
          href="https://www.linkedin.com/in/arumuga-selvi-s-21320336br"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-full transition"
        >
          <Linkedin className="w-5 h-5" />
          <span>LinkedIn</span>
        </a>
      </div>

      {/* Map Section */}
      <div className="mt-12 max-w-4xl mx-auto">
        <iframe
          title="Tirunelveli Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.548139274036!2d77.71383967487333!3d8.713700991357328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04119009ebbf7f%3A0xb0f66d15b88ad63b!2sTirunelveli%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1730909700000!5m2!1sen!2sin"
          width="100%"
          height="300"
          style={{
            border: "none",
            borderRadius: "1rem",
            filter: "grayscale(20%) brightness(90%)",
          }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      <p className="text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Arumuga Selvi S | All Rights Reserved
      </p>
    </section>
  );
}
