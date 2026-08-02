"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { UserPlus, Check, X, Users } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useFriends } from "@/hooks/use-friends";
import { initials } from "@/lib/utils";

export default function FriendsPage() {
  const { user } = useAuth();
  const { allUsers, friends, incoming, sendRequest, respondRequest, statusWith } = useFriends(user?.uid);
  const [tab, setTab] = useState<"discover" | "friends" | "requests">("friends");
  const [search, setSearch] = useState("");

  const others = allUsers.filter((u) => u.uid !== user?.uid);
  const filtered = others.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold">Friends</h1>
      <p className="mt-1 text-muted">Manage your circle and discover new people.</p>

      <div className="mt-6 flex gap-2">
        {[
          { key: "friends", label: `Friends (${friends.length})` },
          { key: "requests", label: `Requests (${incoming.length})` },
          { key: "discover", label: "Discover" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? "bg-gradient-primary shadow-glow" : "bg-white/5 text-muted hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "discover" && (
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search people..."
          className="input-glass mt-5"
        />
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {tab === "friends" &&
          (friends.length === 0 ? (
            <EmptyState icon={Users} text="No friends yet — head to Discover to find people." />
          ) : (
            friends.map((f, i) => <PersonCard key={f.uid} user={f} index={i} />)
          ))}

        {tab === "requests" &&
          (incoming.length === 0 ? (
            <EmptyState icon={UserPlus} text="No pending friend requests." />
          ) : (
            incoming.map((r, i) => {
              const from = allUsers.find((u) => u.uid === r.fromUid);
              if (!from) return null;
              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar user={from} />
                    <div>
                      <p className="text-sm font-semibold">{from.fullName}</p>
                      <p className="text-xs text-muted">@{from.username}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => respondRequest(r.id, "accepted")}
                      className="rounded-lg bg-accent/20 p-2 text-accent hover:bg-accent/30"
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => respondRequest(r.id, "rejected")}
                      className="rounded-lg bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </motion.div>
              );
            })
          ))}

        {tab === "discover" &&
          (filtered.length === 0 ? (
            <EmptyState icon={UserPlus} text="No one matches your search." />
          ) : (
            filtered.map((u, i) => {
              const status = statusWith(u.uid);
              return (
                <motion.div
                  key={u.uid}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar user={u} />
                    <div>
                      <p className="text-sm font-semibold">{u.fullName}</p>
                      <p className="text-xs text-muted">@{u.username}</p>
                    </div>
                  </div>
                  {status === "none" && (
                    <button
                      onClick={() => user && sendRequest(user.uid, u.uid)}
                      className="btn-ghost !px-3 !py-1.5 text-xs"
                    >
                      <UserPlus size={14} /> Add
                    </button>
                  )}
                  {status === "outgoing" && <span className="text-xs text-muted">Pending</span>}
                  {status === "incoming" && <span className="text-xs text-accent">Respond in Requests</span>}
                  {status === "friends" && <span className="text-xs text-accent">Friends</span>}
                </motion.div>
              );
            })
          ))}
      </div>
    </div>
  );
}

function Avatar({ user }: { user: { fullName: string; photoURL?: string } }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-primary text-xs font-bold">
      {user.photoURL ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.photoURL} alt={user.fullName} className="h-full w-full object-cover" />
      ) : (
        initials(user.fullName)
      )}
    </div>
  );
}

function PersonCard({ user, index }: { user: { uid: string; fullName: string; username: string; photoURL?: string }; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="glass glass-hover flex items-center gap-3 rounded-2xl p-4"
    >
      <Avatar user={user} />
      <div>
        <p className="text-sm font-semibold">{user.fullName}</p>
        <p className="text-xs text-muted">@{user.username}</p>
      </div>
    </motion.div>
  );
}

function EmptyState({ icon: Icon, text }: { icon: typeof Users; text: string }) {
  return (
    <div className="glass col-span-full flex flex-col items-center gap-3 rounded-2xl p-10 text-center">
      <Icon size={28} className="text-muted" />
      <p className="text-sm text-muted">{text}</p>
    </div>
  );
}
