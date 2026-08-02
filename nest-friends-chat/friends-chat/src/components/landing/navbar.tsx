"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessagesSquare } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-border bg-card px-5 py-3 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <MessagesSquare size={18} />
          </span>
          Nest
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#stats" className="transition-colors hover:text-white">
            Community
          </a>
          <a href="#testimonials" className="transition-colors hover:text-white">
            Stories
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-medium text-muted transition-colors hover:text-white sm:block">
            Login
          </Link>
          <Link href="/signup" className="btn-primary !px-5 !py-2.5 text-sm">
            Join Community
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
