"use client";

import { UserProfile } from "@/types";
import { initials } from "@/lib/utils";

export default function OnlineUsers({ users }: { users: UserProfile[] }) {
  return (
    <aside className="hidden w-64 shrink-0 border-l border-border bg-card/40 p-4 backdrop-blur-xl xl:block">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
        Online — {users.length}
      </p>
      <div className="space-y-2">
        {users.length === 0 && (
          <p className="text-xs text-muted">No one else is online right now.</p>
        )}
        {users.map((u) => (
          <div key={u.uid} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-white/5">
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-primary text-xs font-bold">
              {u.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={u.photoURL} alt={u.fullName} className="h-full w-full object-cover" />
              ) : (
                initials(u.fullName)
              )}
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-green-400" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{u.fullName}</p>
              <p className="truncate text-xs text-muted">@{u.username}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
