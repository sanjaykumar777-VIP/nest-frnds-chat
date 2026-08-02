"use client";

import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
  or,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FriendRequest, UserProfile } from "@/types";

export function useFriends(uid: string | undefined) {
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [requests, setRequests] = useState<FriendRequest[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snap) => {
      setAllUsers(snap.docs.map((d) => d.data() as UserProfile));
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "friendRequests"),
      or(where("fromUid", "==", uid), where("toUid", "==", uid))
    );
    const unsub = onSnapshot(q, (snap) => {
      setRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as FriendRequest));
    });
    return unsub;
  }, [uid]);

  const sendRequest = async (fromUid: string, toUid: string) => {
    await addDoc(collection(db, "friendRequests"), {
      fromUid,
      toUid,
      status: "pending",
      createdAt: serverTimestamp(),
    });
  };

  const respondRequest = async (id: string, status: "accepted" | "rejected") => {
    await updateDoc(doc(db, "friendRequests", id), { status });
  };

  const friends = allUsers.filter((u) =>
    requests.some(
      (r) =>
        r.status === "accepted" &&
        ((r.fromUid === uid && r.toUid === u.uid) || (r.toUid === uid && r.fromUid === u.uid))
    )
  );

  const incoming = requests.filter((r) => r.toUid === uid && r.status === "pending");
  const outgoing = requests.filter((r) => r.fromUid === uid && r.status === "pending");

  const statusWith = (otherUid: string) => {
    const r = requests.find(
      (r) => (r.fromUid === uid && r.toUid === otherUid) || (r.toUid === uid && r.fromUid === otherUid)
    );
    if (!r) return "none" as const;
    if (r.status === "accepted") return "friends" as const;
    if (r.status === "pending") return r.fromUid === uid ? ("outgoing" as const) : ("incoming" as const);
    return "none" as const;
  };

  return { allUsers, friends, incoming, outgoing, sendRequest, respondRequest, statusWith };
}
