"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessagesSquare } from "lucide-react";
import AnimatedBackground from "@/components/landing/animated-background";

export default function AuthCard({
  title,
  subtitle,
  children,
  wide,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-16">
      <AnimatedBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`glass w-full ${wide ? "max-w-xl" : "max-w-md"} rounded-3xl p-8 sm:p-10`}
      >
        <Link href="/" className="mb-8 flex items-center justify-center gap-2 font-display text-lg font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <MessagesSquare size={18} />
          </span>
          Nest
        </Link>
        <h1 className="text-center font-display text-2xl font-bold">{title}</h1>
        <p className="mt-2 text-center text-sm text-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </motion.div>
    </main>
  );
}
