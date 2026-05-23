import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "General",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setError("Please fill in your name and email.");
      setSuccess(false);
      return;
    }
    setError("");
    setSuccess(true);
  };

  return (
      <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">
      {/* Seksioni kryesor */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="uppercase text-sm tracking-widest text-[#c47a3f] mb-3">
          Visit
        </p>
        <h1 className="text-5xl font-serif font-semibold mb-4">
          One café. <span className="text-[#c47a3f]">Always warm.</span>
        </h1>
        <p className="text-[#7b4a2a] text-lg mb-10">
          14 Linden Ave, 10115 Berlin. Two minutes from Rosenthaler Platz.
        </p>

        {/* Layout me foto dhe orar */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Foto e kafenesë */}
          <img
            src="/images/cafe-interior.jpg"
            alt="Café interior"
            className="rounded-2xl w-full h-[420px] object-cover"
          />

          {/* Orari dhe kontaktet */}
          <div className="bg-[#f3e8d3] rounded-2xl p-8 border border-[#e5d8c9]">
            <h2 className="text-2xl font-serif font-semibold mb-6">
              Opening hours
            </h2>
            <div className="space-y-3 text-[#4b2a1a]">
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Monday – Friday</p>
                <p className="font-semibold">7:00 – 19:00</p>
              </div>
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Saturday</p>
                <p className="font-semibold">8:00 – 18:00</p>
              </div>
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Sunday</p>
                <p className="font-semibold">8:00 – 16:00</p>
              </div>
            </div>

            <h2 className="text-2xl font-serif font-semibold mt-8 mb-4">
              Get in touch
            </h2>
            <div className="space-y-2 text-[#7b4a2a] text-lg">
              <p>
                Café · <span className="font-medium">+49 30 1234 5678</span>
              </p>
              <p>
                Wholesale ·{" "}
                <span className="font-medium">wholesale@brewhaus.coffee</span>
              </p>
              <p>
                Press · <span className="font-medium">press@brewhaus.coffee</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-start">
      {/* Teksti majtas */}
      <div>
        <h2 className="text-4xl font-serif font-semibold mb-4">Drop us a note.</h2>
        <p className="text-[#7b4a2a] text-lg leading-relaxed">
          Questions about wholesale, private events, or your subscription — we
          usually reply within a day.
        </p>
      </div>

      {/* Forma djathtas */}
      <div className="bg-[#f3e8d3] rounded-2xl p-8 border border-[#e5d8c9] shadow-md hover:shadow-lg transition-shadow duration-300">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Emri dhe Email */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#4b2a1a] mb-2 font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-lg border ${
                  error && !formData.name ? "border-red-500" : "border-[#e5d8c9]"
                } bg-[#f8f0e6] p-3 focus:outline-none focus:ring-2 focus:ring-[#c47a3f] transition-all duration-200`}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-[#4b2a1a] mb-2 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full rounded-lg border ${
                  error && !formData.email ? "border-red-500" : "border-[#e5d8c9]"
                } bg-[#f8f0e6] p-3 focus:outline-none focus:ring-2 focus:ring-[#c47a3f] transition-all duration-200`}
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Tema */}
          <div>
            <label className="block text-[#4b2a1a] mb-2 font-medium">Topic</label>
            <select
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#e5d8c9] bg-[#f8f0e6] p-3 focus:outline-none focus:ring-2 focus:ring-[#c47a3f] transition-all duration-200"
            >
              <option>General</option>
              <option>Wholesale</option>
              <option>Private events</option>
              <option>Subscription</option>
            </select>
          </div>

          {/* Mesazhi */}
          <div>
            <label className="block text-[#4b2a1a] mb-2 font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className="w-full rounded-lg border border-[#e5d8c9] bg-[#f8f0e6] p-3 focus:outline-none focus:ring-2 focus:ring-[#c47a3f] transition-all duration-200"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* Error ose sukses */}
          {error && <p className="text-red-600 font-medium">{error}</p>}
          {success && (
            <p className="text-[#4b2a1a] font-medium animate-fade-in">
              Thanks — we’ll be in touch ☕
            </p>
          )}

          {/* Butoni */}
          <button
            type="submit"
            className={`w-full py-3 rounded-full font-semibold transition-colors duration-300 ${
              success
                ? "bg-[#c47a3f] text-[#f8f0e6]"
                : "bg-[#4b2a1a] text-[#f8f0e6] hover:bg-[#3a2115]"
            }`}
          >
            {success ? "Thanks — we’ll be in touch ☕" : "Send message"}
          </button>
        </form>
      </div>
    </section>
    </div>
  );
};

export default ContactForm;
