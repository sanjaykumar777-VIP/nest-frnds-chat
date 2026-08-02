"use client";

import { motion } from "framer-motion";
import { Bell, AtSign, MessageSquare, CalendarDays, Megaphone } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useFriends } from "@/hooks/use-friends";
import { initials } from "@/lib/utils";

export default function NotificationsPage() {
  const { user } = useAuth();
  const { allUsers, incoming, respondRequest } = useFriends(user?.uid);

  const otherTypes = [
    { icon: AtSign, label: "Mentions", desc: "Get notified when someone @mentions you in chat" },
    { icon: MessageSquare, label: "Replies", desc: "Get notified when someone replies to your message" },
    { icon: CalendarDays, label: "Events", desc: "Reminders for events you're attending" },
    { icon: Megaphone, label: "Announcements", desc: "Community-wide announcements from admins" },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-2">
        <Bell size={22} />
        <h1 className="font-display text-2xl font-bold">Notifications</h1>
      </div>

      {incoming.length > 0 && (
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Friend requests</p>
          <div className="space-y-2">
            {incoming.map((r, i) => {
              const from = allUsers.find((u) => u.uid === r.fromUid);
              if (!from) return null;
              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-primary text-xs font-bold">
                      {from.photoURL ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={from.photoURL} alt={from.fullName} className="h-full w-full object-cover" />
                      ) : (
                        initials(from.fullName)
                      )}
                    </div>
                    <p className="text-sm">
                      <span className="font-semibold">{from.fullName}</span>{" "}
                      <span className="text-muted">sent you a friend request</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => respondRequest(r.id, "accepted")}
                      className="rounded-lg bg-accent/20 px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent/30"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => respondRequest(r.id, "rejected")}
                      className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-muted hover:bg-white/10"
                    >
                      Ignore
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">More notification types</p>
        <p className="mb-4 text-xs text-muted">
          These follow the same Firestore <code className="rounded bg-white/10 px-1">notifications</code> collection
          pattern (see <code className="rounded bg-white/10 px-1">types/index.ts</code>) — wire each trigger up as
          your app grows.
        </p>
        <div className="space-y-2">
          {otherTypes.map((t) => (
            <div key={t.label} className="glass flex items-center gap-3 rounded-2xl p-4 opacity-70">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5">
                <t.icon size={16} className="text-muted" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.label}</p>
                <p className="text-xs text-muted">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
