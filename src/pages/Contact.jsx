import React, { useState } from "react";
import "../App.css"; // pastikan App.css memuat styling Contact
import { AnimatePresence } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact">
      <h1 className="contact-title">
        Contact <span>Me</span>
      </h1>

      <div className="contact-container">
        {/* FORM KONTAK */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nama"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Pesan"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Kirim Pesan</button>
        </form>

        {/* INFO KONTAK */}
        <div className="contact-info">
          <h3>Info Saya</h3>
          <ul>
            <li>
              <strong>Email:</strong> faisCahyo@email.com
            </li>
            <li>
              <strong>Telepon:</strong> +62 812 3456 7890
            </li>
            <li>
              <strong>Instagram:</strong>{" "}
              <a
                href="https://www.instagram.com/_raden113?igsh=MTZxdWlweW1icW5lYQ=="
                target="_blank"
                rel="noopener noreferrer"
              >
                instagram.com/in/faiscahyo
              </a>
            </li>
            <li>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/faiscahyo"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/faiscahyo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;