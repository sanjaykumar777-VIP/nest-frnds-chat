"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  User,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider, githubProvider } from "@/lib/firebase";
import { UserProfile } from "@/types";

interface SignupData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  dob: string;
  country: string;
  bio: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signup: (data: SignupData) => Promise<void>;
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithGithub: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function createUserDoc(user: User, extra?: Partial<UserProfile>) {
  const profile: UserProfile = {
    uid: user.uid,
    fullName: extra?.fullName || user.displayName || "New Member",
    username:
      extra?.username || user.email?.split("@")[0] || `user${user.uid.slice(0, 6)}`,
    email: user.email || "",
    photoURL: user.photoURL || "",
    country: extra?.country || "",
    bio: extra?.bio || "",
    dob: extra?.dob || "",
    status: "online",
    createdAt: Date.now(),
    xp: 0,
    level: 1,
    badges: [],
  };
  await setDoc(
    doc(db, "users", user.uid),
    {
      ...profile,
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const signup = async (data: SignupData) => {
    const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
    await updateProfile(cred.user, { displayName: data.fullName });
    await createUserDoc(cred.user, data);
    await sendEmailVerification(cred.user);
  };

  const login = async (email: string, password: string, rememberMe: boolean) => {
    await setPersistence(
      auth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence
    );
    await signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await createUserDoc(cred.user);
  };

  const loginWithGithub = async () => {
    const cred = await signInWithPopup(auth, githubProvider);
    await createUserDoc(cred.user);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, signup, login, loginWithGoogle, loginWithGithub, resetPassword, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
