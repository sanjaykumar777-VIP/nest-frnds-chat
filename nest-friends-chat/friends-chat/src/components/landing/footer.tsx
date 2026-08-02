import Link from "next/link";
import { MessagesSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <MessagesSquare size={16} />
          </span>
          Nest
        </Link>
        <p className="text-sm text-muted">© {new Date().getFullYear()} Nest. Built for friends, by friends.</p>
        <div className="flex gap-5 text-sm text-muted">
          <Link href="/login" className="hover:text-white">Login</Link>
          <Link href="/signup" className="hover:text-white">Sign up</Link>
        </div>
      </div>
    </footer>
  );
}
