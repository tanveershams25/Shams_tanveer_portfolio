"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Download } from "lucide-react";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import { site } from "@/data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Ships as a mailto: hand-off — works with zero backend/config. To collect
  // messages directly instead, swap this for a form service (Formspree,
  // Resend, etc.) and POST `form` to it here.
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "—"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="// CONTACT.INIT"
          title="Get in touch"
          description="Open to internships, collaborations, and interesting hardware/software problems."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <a
              href={`mailto:${site.email}`}
              className="panel panel-hover flex items-center gap-3 p-4 text-sm text-ink"
            >
              <Mail size={18} className="text-signal-cyan" /> {site.email}
            </a>
            <a
              href={`https://github.com/${site.githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="panel panel-hover flex items-center gap-3 p-4 text-sm text-ink"
            >
              <Github size={18} className="text-signal-cyan" /> GitHub
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="panel panel-hover flex items-center gap-3 p-4 text-sm text-ink"
            >
              <Linkedin size={18} className="text-signal-cyan" /> LinkedIn
            </a>
            <MagneticButton href={site.resumeUrl} variant="ghost" className="w-full justify-center">
              <Download size={16} /> Download Resume
            </MagneticButton>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="panel space-y-4 p-6 lg:col-span-3"
          >
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs text-ink-muted">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-board-line bg-board px-4 py-2.5 text-sm text-ink outline-none focus-visible:border-signal-cyan"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs text-ink-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-board-line bg-board px-4 py-2.5 text-sm text-ink outline-none focus-visible:border-signal-cyan"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs text-ink-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-lg border border-board-line bg-board px-4 py-2.5 text-sm text-ink outline-none focus-visible:border-signal-cyan"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-signal-cyan px-6 py-3 text-sm font-medium text-board transition-colors hover:bg-signal-cyan/90"
            >
              Send message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
