"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventType: "",
    eventDate: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Here you would typically send the data to a backend service
    alert("Thank you for your inquiry! We'll get back to you soon.");
    setFormData({ name: "", email: "", eventType: "", eventDate: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-playfair font-bold mb-4">
            Let's Create <span className="text-brand-green">Something Amazing</span>
          </h2>
          <p className="text-xl text-brand-white/70">
            Ready to capture your special moments? Get in touch with us today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="px-6 py-4 bg-brand-dark border border-brand-green/30 rounded-lg focus:outline-none focus:border-brand-green text-brand-white placeholder-brand-white/50 transition-all"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-6 py-4 bg-brand-dark border border-brand-green/30 rounded-lg focus:outline-none focus:border-brand-green text-brand-white placeholder-brand-white/50 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
              className="px-6 py-4 bg-brand-dark border border-brand-green/30 rounded-lg focus:outline-none focus:border-brand-green text-brand-white transition-all"
            >
              <option value="">Select Event Type</option>
              <option value="wedding">Wedding</option>
              <option value="corporate">Corporate Event</option>
              <option value="festival">Festival</option>
              <option value="graduation">Graduation</option>
              <option value="birthday">Birthday Party</option>
              <option value="other">Other</option>
            </select>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
              className="px-6 py-4 bg-brand-dark border border-brand-green/30 rounded-lg focus:outline-none focus:border-brand-green text-brand-white transition-all"
            />
          </div>

          <textarea
            name="message"
            placeholder="Tell us about your event..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-6 py-4 bg-brand-dark border border-brand-green/30 rounded-lg focus:outline-none focus:border-brand-green text-brand-white placeholder-brand-white/50 transition-all resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full px-8 py-4 bg-brand-green text-brand-black font-bold rounded-lg hover:bg-brand-green hover:text-brand-black transition-all hover:shadow-lg hover:shadow-brand-green/50"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
