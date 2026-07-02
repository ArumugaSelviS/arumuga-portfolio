import React from "react";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-gray-900 to-black text-white text-center"
    >
      <h2 className="text-4xl font-bold text-purple-400 mb-8">
        Contact Me
      </h2>

      <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
        Feel free to reach out for project collaborations, internships,
        technical discussions, or exciting opportunities in Artificial
        Intelligence, Data Science, and Software Development. I am always
        eager to learn, connect, and contribute.
      </p>

      {/* Contact Info Section */}
      <div className="max-w-4xl mx-auto bg-gray-800/60 p-8 rounded-2xl shadow-lg backdrop-blur-md grid md:grid-cols-3 gap-8">
        {/* Phone */}
        <div className="flex flex-col items-center md:items-start">
          <Phone className="text-purple-400 w-10 h-10 mb-2" />
          <h3 className="text-xl font-semibold">Phone</h3>
          <p className="text-gray-400 mt-1">
            +91 82202 14043
          </p>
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
          <h3 className="text-xl font-semibold">Location</h3>
          <p className="text-gray-400 mt-1 leading-relaxed">
            Tirunelveli,
            <br />
            Tamil Nadu,
            <br />
            India
          </p>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-10 flex justify-center gap-6">
        <a
          href="https://www.linkedin.com/in/arumuga-selvi-s-21320336b"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-full transition"
        >
          <Linkedin className="w-5 h-5" />
          <span>LinkedIn</span>
        </a>
      </div>

      {/* Map Section */}
      {/* Map Section */}
<div className="mt-12 max-w-4xl mx-auto">
  <iframe
    title="Sivanthipatti Map"
    src="https://maps.google.com/maps?q=Sivanthipatti%20Tirunelveli%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="300"
    style={{
      border: "none",
      borderRadius: "1rem",
      filter: "grayscale(20%) brightness(90%)",
    }}
    loading="lazy"
  ></iframe>
</div>

      <p className="text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Arumuga Selvi S | All Rights Reserved
      </p>
    </section>
  );
}