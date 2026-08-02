"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { updatePassword, deleteUser } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Loader2, AlertTriangle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { auth } from "@/lib/firebase";

const TABS = ["Profile", "Privacy", "Notifications", "Security", "Theme & Language"] as const;

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-none">
      <span className="text-sm">{label}</span>
      <button
        onClick={() => setOn((o) => !o)}
        className={`h-6 w-11 rounded-full transition-colors ${on ? "bg-gradient-primary" : "bg-white/10"}`}
      >
        <span
          className={`block h-5 w-5 translate-x-0.5 rounded-full bg-white transition-transform ${
            on ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Profile");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const changePassword = async () => {
    if (!auth.currentUser || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setSaving(true);
    try {
      await updatePassword(auth.currentUser, newPassword);
      toast.success("Password updated");
      setNewPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't update password. Try logging in again first.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!auth.currentUser) return;
    setSaving(true);
    try {
      await deleteUser(auth.currentUser);
      toast.success("Account deleted");
      router.push("/");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't delete account. Try logging in again first.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold">Settings</h1>
      <p className="mt-1 text-muted">Manage your account, privacy, and preferences.</p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-gradient-primary shadow-glow" : "bg-white/5 text-muted hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="glass mt-6 rounded-2xl p-6">
        {tab === "Profile" && (
          <div className="space-y-4 text-sm">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">Email</label>
              <input disabled value={user?.email || ""} className="input-glass opacity-60" />
            </div>
            <p className="text-xs text-muted">
              Update your name, bio, and photo from the <span className="text-white">Profile</span> page.
            </p>
          </div>
        )}

        {tab === "Privacy" && (
          <div>
            <Toggle label="Show my online status" defaultOn />
            <Toggle label="Allow friend requests from anyone" defaultOn />
            <Toggle label="Show my profile in Discover" defaultOn />
            <Toggle label="Allow mentions from non-friends" />
          </div>
        )}

        {tab === "Notifications" && (
          <div>
            <Toggle label="Friend requests" defaultOn />
            <Toggle label="Mentions & replies" defaultOn />
            <Toggle label="Direct messages" defaultOn />
            <Toggle label="Community announcements" defaultOn />
            <Toggle label="Event reminders" />
          </div>
        )}

        {tab === "Security" && (
          <div className="space-y-6">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">New password</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-glass"
                />
                <button onClick={changePassword} disabled={saving} className="btn-primary shrink-0 !px-5 text-sm disabled:opacity-60">
                  {saving ? <Loader2 size={16} className="animate-spin" /> : "Update"}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
              <div className="mb-2 flex items-center gap-2 text-red-400">
                <AlertTriangle size={16} />
                <p className="text-sm font-semibold">Delete account</p>
              </div>
              <p className="mb-3 text-xs text-muted">This permanently removes your account. This can&apos;t be undone.</p>
              {confirmDelete ? (
                <div className="flex gap-2">
                  <button onClick={handleDelete} disabled={saving} className="rounded-lg bg-red-500 px-4 py-2 text-xs font-semibold disabled:opacity-60">
                    Confirm delete
                  </button>
                  <button onClick={() => setConfirmDelete(false)} className="btn-ghost !px-4 !py-2 text-xs">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(true)} className="rounded-lg border border-red-500/40 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10">
                  Delete my account
                </button>
              )}
            </div>
          </div>
        )}

        {tab === "Theme & Language" && (
          <div className="space-y-4 text-sm">
            <p className="text-muted">Nest is dark-mode by design. More themes are on the way.</p>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">Language</label>
              <select className="input-glass">
                <option className="bg-surface">English</option>
                <option className="bg-surface">Español</option>
                <option className="bg-surface">Français</option>
                <option className="bg-surface">हिन्दी</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
