"use client";

import { useEffect, useRef, useState } from "react";
import { doc, setDoc, deleteDoc, collection, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function useTyping(channel: string, uid: string, displayName: string) {
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const ref = collection(db, "channels", channel, "typing");
    const unsub = onSnapshot(ref, (snap) => {
      const now = Date.now();
      const names = snap.docs
        .filter((d) => d.id !== uid)
        .filter((d) => {
          const ts = d.data().updatedAt?.toMillis?.() ?? 0;
          return now - ts < 5000;
        })
        .map((d) => d.data().name as string);
      setTypingUsers(names);
    });
    return unsub;
  }, [channel, uid]);

  const notifyTyping = async () => {
    await setDoc(doc(db, "channels", channel, "typing", uid), {
      name: displayName,
      updatedAt: serverTimestamp(),
    });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      await deleteDoc(doc(db, "channels", channel, "typing", uid)).catch(() => {});
    }, 4000);
  };

  return { typingUsers, notifyTyping };
}
