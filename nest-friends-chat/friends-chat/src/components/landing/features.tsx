"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Users,
  ShieldCheck,
  Image as ImageIcon,
  Calendar,
  Award,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Real-time chat",
    desc: "Global rooms, DMs, and groups with reactions, replies, and typing indicators — all instant.",
  },
  {
    icon: Users,
    title: "Friends & groups",
    desc: "Send requests, build your circle, and spin up groups for every project or plan.",
  },
  {
    icon: ImageIcon,
    title: "Rich media",
    desc: "Share photos, video, voice notes, and files without leaving the conversation.",
  },
  {
    icon: Calendar,
    title: "Events & polls",
    desc: "Plan meetups, vote on decisions, and keep everyone on the same page.",
  },
  {
    icon: Award,
    title: "Levels & badges",
    desc: "Earn XP for being active, unlock badges, and climb the community leaderboard.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "Invite-only membership, blocking, and fine-grained privacy controls throughout.",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Everything friends need,
          <span className="gradient-text"> nothing they don&apos;t</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Built for a small circle that wants a home that feels like theirs.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass glass-hover group rounded-2xl p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary shadow-glow transition-transform duration-300 group-hover:scale-110">
              <f.icon size={20} />
            </div>
            <h3 className="mb-2 font-display text-lg font-semibold">{f.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
