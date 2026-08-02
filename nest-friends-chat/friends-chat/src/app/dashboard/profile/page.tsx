"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { Pencil, Save, Calendar, Globe, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import { UserProfile } from "@/types";
import { initials } from "@/lib/utils";

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, "users", user.uid)).then((snap) => {
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setProfile(data);
        setBio(data.bio || "");
      }
    });
  }, [user]);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, "users", user.uid), { bio });
      setProfile((p) => (p ? { ...p, bio } : p));
      setEditing(false);
      toast.success("Profile updated");
    } catch {
      toast.error("Couldn't save changes");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-3xl">
        <div className="h-36 bg-gradient-mesh bg-surface sm:h-48" style={{ backgroundColor: "#111116" }} />
        <div className="glass -mt-12 rounded-b-3xl rounded-t-none p-6 sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-background bg-gradient-primary text-2xl font-bold shadow-glow">
                {user?.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.photoURL} alt="avatar" className="h-full w-full object-cover" />
                ) : (
                  initials(user?.displayName || "User")
                )}
              </div>
              <div>
                <h1 className="font-display text-xl font-bold">{user?.displayName || "Member"}</h1>
                <p className="text-sm text-muted">@{profile?.username}</p>
              </div>
            </div>
            <button
              onClick={() => (editing ? save() : setEditing(true))}
              disabled={saving}
              className="btn-ghost !px-4 !py-2 text-sm disabled:opacity-60"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : editing ? <Save size={14} /> : <Pencil size={14} />}
              {editing ? "Save" : "Edit profile"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted">
            {profile?.country && (
              <span className="flex items-center gap-1.5"><Globe size={14} /> {profile.country}</span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar size={14} /> Joined recently
            </span>
          </div>

          <div className="mt-6">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Bio</h2>
            {editing ? (
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="input-glass min-h-[90px] resize-none"
                maxLength={160}
              />
            ) : (
              <p className="text-sm leading-relaxed text-white/90">
                {profile?.bio || "No bio yet."}
              </p>
            )}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6 text-center">
            <div>
              <p className="font-display text-xl font-bold">{profile?.xp ?? 0}</p>
              <p className="text-xs text-muted">XP</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold">{profile?.level ?? 1}</p>
              <p className="text-xs text-muted">Level</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold">{profile?.badges?.length ?? 0}</p>
              <p className="text-xs text-muted">Badges</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
