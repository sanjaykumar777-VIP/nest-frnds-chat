"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2, Upload, User } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import AuthCard from "@/components/auth/auth-card";
import SocialButtons from "@/components/auth/social-buttons";
import { useAuth } from "@/lib/auth-context";
import { auth, db, storage } from "@/lib/firebase";

const COUNTRIES = [
  "United States", "United Kingdom", "India", "Canada", "Australia",
  "Germany", "France", "Brazil", "Japan", "Singapore", "Other",
];

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    dob: "",
    country: "",
    bio: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) next.fullName = "Enter your full name";
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) next.username = "3-20 characters, letters/numbers/underscore";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.password.length < 6) next.password = "At least 6 characters";
    if (form.password !== form.confirmPassword) next.confirmPassword = "Passwords don't match";
    if (!form.dob) next.dob = "Date of birth is required";
    if (!form.country) next.country = "Select your country";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await signup(form);

      if (avatarFile && auth.currentUser) {
        const fileRef = ref(storage, `avatars/${auth.currentUser.uid}`);
        await uploadBytes(fileRef, avatarFile);
        const url = await getDownloadURL(fileRef);
        await updateProfile(auth.currentUser, { photoURL: url });
        await updateDoc(doc(db, "users", auth.currentUser.uid), { photoURL: url });
      }

      toast.success("Account created! Check your email to verify.");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't create your account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Create your account" subtitle="Join the community in under a minute" wide>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white/5">
            {avatarPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarPreview} alt="Avatar preview" className="h-full w-full object-cover" />
            ) : (
              <User size={22} className="text-muted" />
            )}
          </div>
          <label className="btn-ghost cursor-pointer !py-2 text-xs">
            <Upload size={14} /> Upload photo
            <input type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Full name</label>
            <input className="input-glass" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Jordan Lee" />
            {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Username</label>
            <input className="input-glass" value={form.username} onChange={(e) => update("username", e.target.value)} placeholder="jordanlee" />
            {errors.username && <p className="mt-1 text-xs text-red-400">{errors.username}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted">Email</label>
          <input type="email" className="input-glass" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="input-glass pr-11"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Confirm password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="input-glass"
              value={form.confirmPassword}
              onChange={(e) => update("confirmPassword", e.target.value)}
              placeholder="••••••••"
            />
            {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Date of birth</label>
            <input type="date" className="input-glass" value={form.dob} onChange={(e) => update("dob", e.target.value)} />
            {errors.dob && <p className="mt-1 text-xs text-red-400">{errors.dob}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted">Country</label>
            <select className="input-glass" value={form.country} onChange={(e) => update("country", e.target.value)}>
              <option value="" className="bg-surface">Select country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c} className="bg-surface">{c}</option>
              ))}
            </select>
            {errors.country && <p className="mt-1 text-xs text-red-400">{errors.country}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted">Bio</label>
          <textarea
            className="input-glass min-h-[80px] resize-none"
            value={form.bio}
            onChange={(e) => update("bio", e.target.value)}
            placeholder="Tell your friends a bit about yourself"
            maxLength={160}
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
          {loading ? <Loader2 size={18} className="animate-spin" /> : "Create account"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <div className="h-px flex-1 bg-border" />
        or continue with
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialButtons />

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary-light hover:underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
