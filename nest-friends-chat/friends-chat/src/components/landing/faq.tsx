"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is this really invite-only?",
    a: "Yes. Membership requires signing up with an account, and community admins can manage access, mute, or ban members as needed.",
  },
  {
    q: "Can I use it on my phone?",
    a: "The whole experience is mobile-first and responsive, so it works great in any browser on any device.",
  },
  {
    q: "What happens to my data?",
    a: "Your messages and media are stored securely in Firebase with rules that restrict access to community members only.",
  },
  {
    q: "Can I create private groups?",
    a: "Yes — create groups, invite specific friends, assign admins, and manage everything from the group settings.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Questions, answered</h2>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="glass overflow-hidden rounded-2xl">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-6 py-4 text-left font-medium"
            >
              {f.q}
              <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown size={18} className="text-muted" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
