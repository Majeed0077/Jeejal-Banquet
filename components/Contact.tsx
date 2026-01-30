"use client";

import { useState } from "react";
import SectionTitle from "./SectionTitle";

const MAP_COORDS = "27.328643872532513,68.02554965402294";
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_COORDS}&output=embed`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.guests) {
      setMessage("Please fill in all fields to continue.");
      return;
    }
    setMessage("Thank you! Your inquiry has been received. We will contact you shortly.");
    setForm({ name: "", phone: "", date: "", guests: "" });
  };

  return (
    <section id="contact" className="section-padding py-12 bg-transparent">
      <div className="container-wide">
        <SectionTitle
          title="Get in Touch"
          subtitle="Reserve your date or request a personalized quote from our team."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card">
            <div className="relative h-[220px] w-full sm:h-[260px] lg:h-[300px]">
              <iframe
                src={MAP_EMBED_URL}
                title="Sindh Hall Location"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {/* <div className="ajrak-strip absolute bottom-0 left-0 right-0 h-8" aria-hidden="true" /> */}
            </div>
          </div>

          <div className="flex h-full flex-col rounded-xl bg-white px-6 py-6 shadow-card">
            <h3 className="font-display text-lg text-maroon">Contact Details</h3>
            <ul className="mt-4 space-y-4 text-sm text-ink/80">
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6.6 10.8c1.2 2.3 3.1 4.2 5.4 5.4l1.8-1.8c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1v2.8c0 .6-.4 1-1 1C10.5 20.5 3.5 13.5 3.5 5.9c0-.6.4-1 1-1h2.8c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>Call Us: 0312-3456789</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2a10 10 0 0 0-8.4 15.4L2 22l4.8-1.4A10 10 0 1 0 12 2zm5.6 14.5c-.2.5-1.3 1-1.8 1-.5.1-1.2.2-2-.1-.5-.2-1.1-.4-1.9-.9-3.3-1.9-5.4-4.7-5.6-5-.2-.3-1.3-1.7-1.3-3.2 0-1.5.8-2.2 1.1-2.5.3-.3.7-.4 1-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.5 1.1 2.7.1.2.1.5 0 .8-.1.3-.2.5-.4.8-.2.2-.4.5-.2.8.2.3.9 1.5 1.9 2.4 1.3 1.2 2.3 1.6 2.6 1.8.3.2.6.1.8-.1.2-.2.9-1.1 1.1-1.4.2-.3.5-.2.8-.1.3.1 1.9.9 2.2 1.1.3.1.5.2.6.4.1.2.1.5 0 .9z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>WhatsApp: 0312-3456789</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>Location: Town, Sindh, Pakistan</span>
              </li>
            </ul>
            <div className="mt-auto pt-6">
              <div className="h-[3px] w-full bg-gold" aria-hidden="true" />
              <div className="h-[2px] w-full bg-maroon" aria-hidden="true" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex h-full flex-col rounded-xl bg-white px-6 py-6 shadow-card">
            <div className="grid gap-4">
              <input
                className="focus-ring h-11 rounded-lg border border-gold/40 px-4 text-sm"
                placeholder="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                aria-label="Name"
              />
              <input
                className="focus-ring h-11 rounded-lg border border-gold/40 px-4 text-sm"
                placeholder="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                aria-label="Phone Number"
              />
              <div className="relative">
                <input
                  className="focus-ring h-11 w-full rounded-lg border border-gold/40 px-4 pr-10 text-sm"
                  placeholder="Event Date"
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  aria-label="Event Date"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-maroon/70" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 2h2v2h6V2h2v2h3v18H4V4h3V2zm13 8H4v10h16V10zm-4-6H8v2h8V4z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </div>
              <input
                className="focus-ring h-11 rounded-lg border border-gold/40 px-4 text-sm"
                placeholder="Number of Guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                aria-label="Number of Guests"
              />
            </div>
            <button
              type="submit"
              className="focus-ring mt-5 w-full rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-ivory shadow-soft"
            >
              Send Inquiry
            </button>
            {message && (
              <p className="mt-3 text-xs font-semibold text-maroon" role="status">
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
