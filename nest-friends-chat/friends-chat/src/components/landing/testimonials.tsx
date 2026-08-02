"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya S.",
    role: "Designer",
    text: "Finally a group chat that doesn't feel like a chore to open. It actually looks like something we'd pay for.",
  },
  {
    name: "Jordan K.",
    role: "Developer",
    text: "We moved our entire friend group here from three different apps. Everything just lives in one place now.",
  },
  {
    name: "Ana R.",
    role: "Photographer",
    text: "The media gallery alone made this worth switching. Our whole trip is organized and searchable.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Loved by close-knit crews</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass glass-hover flex flex-col rounded-2xl p-6"
          >
            <Quote className="mb-4 text-primary" size={22} />
            <p className="mb-6 flex-1 text-sm leading-relaxed text-white/90">&ldquo;{t.text}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold">
                {t.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
