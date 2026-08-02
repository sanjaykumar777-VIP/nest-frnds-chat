"use client";

import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Message } from "@/types";

export function useMessages(channel: string, messageLimit = 100) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      where("channel", "==", channel),
      orderBy("createdAt", "asc"),
      limit(messageLimit)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: Message[] = snap.docs.map((d) => {
          const data = d.data();
          const createdAt =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          return { id: d.id, ...data, createdAt } as Message;
        });
        setMessages(list);
        setLoading(false);
      },
      () => setLoading(false)
    );

    return unsub;
  }, [channel, messageLimit]);

  const sendMessage = async (payload: Omit<Message, "id" | "createdAt">) => {
    await addDoc(collection(db, "messages"), {
      ...payload,
      createdAt: serverTimestamp(),
    });
  };

  const editMessage = async (id: string, text: string) => {
    await updateDoc(doc(db, "messages", id), { text, editedAt: serverTimestamp() });
  };

  const deleteMessage = async (id: string) => {
    await deleteDoc(doc(db, "messages", id));
  };

  const toggleReaction = async (message: Message, emoji: string, uid: string) => {
    const reactions = { ...(message.reactions || {}) };
    const users = new Set(reactions[emoji] || []);
    if (users.has(uid)) users.delete(uid);
    else users.add(uid);
    reactions[emoji] = Array.from(users);
    await updateDoc(doc(db, "messages", message.id), { reactions });
  };

  return { messages, loading, sendMessage, editMessage, deleteMessage, toggleReaction };
}
