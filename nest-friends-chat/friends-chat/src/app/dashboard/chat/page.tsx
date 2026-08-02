"use client";

import { useEffect, useRef, useState } from "react";
import { Pin, Search, X } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, setDoc } from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { useMessages } from "@/hooks/use-messages";
import { useOnlineUsers } from "@/hooks/use-online-users";
import { useTyping } from "@/hooks/use-typing";
import MessageBubble from "@/components/chat/message-bubble";
import MessageInput from "@/components/chat/message-input";
import OnlineUsers from "@/components/chat/online-users";
import { Message } from "@/types";

const CHANNEL = "global";

export default function CommunityChatPage() {
  const { user } = useAuth();
  const { messages, sendMessage, editMessage, deleteMessage, toggleReaction } = useMessages(CHANNEL);
  const onlineUsers = useOnlineUsers();
  const { typingUsers, notifyTyping } = useTyping(
    CHANNEL,
    user?.uid || "anon",
    user?.displayName || "Someone"
  );

  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [uploading, setUploading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    setDoc(doc(db, "users", user.uid), { status: "online" }, { merge: true }).catch(() => {});
    const handleUnload = () => {
      setDoc(doc(db, "users", user.uid), { status: "offline" }, { merge: true }).catch(() => {});
    };
    window.addEventListener("beforeunload", handleUnload);
    return () => {
      handleUnload();
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = async (text: string, imageFile?: File) => {
    if (!user) return;
    let attachmentUrl: string | null = null;
    let attachmentType: "image" | null = null;

    if (imageFile) {
      setUploading(true);
      try {
        const fileRef = ref(storage, `chat-media/${CHANNEL}/${Date.now()}-${imageFile.name}`);
        await uploadBytes(fileRef, imageFile);
        attachmentUrl = await getDownloadURL(fileRef);
        attachmentType = "image";
      } finally {
        setUploading(false);
      }
    }

    await sendMessage({
      text,
      senderId: user.uid,
      senderName: user.displayName || "Member",
      senderPhoto: user.photoURL || "",
      channel: CHANNEL,
      replyTo: replyingTo?.id || null,
      reactions: {},
      attachmentUrl,
      attachmentType,
    });
    setReplyingTo(null);
  };

  const handlePin = async (m: Message) => {
    await updateDoc(doc(db, "messages", m.id), { pinned: true }).catch(() => {});
  };

  const pinned = messages.filter((m) => (m as unknown as { pinned?: boolean }).pinned);
  const visibleMessages = searchTerm
    ? messages.filter((m) => m.text.toLowerCase().includes(searchTerm.toLowerCase()))
    : messages;

  return (
    <div className="flex h-[calc(100vh-64px)]">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-semibold"># community-chat</h1>
            <p className="text-xs text-muted">{onlineUsers.length} online</p>
          </div>
          <button
            onClick={() => setSearchOpen((s) => !s)}
            className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
        </div>

        {searchOpen && (
          <div className="border-b border-border px-4 py-2 sm:px-6">
            <input
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search messages..."
              className="input-glass"
            />
          </div>
        )}

        {pinned.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto border-b border-border bg-white/[0.02] px-4 py-2 text-xs text-muted sm:px-6">
            <Pin size={12} className="shrink-0 text-accent" />
            {pinned.map((m) => (
              <span key={m.id} className="shrink-0 rounded-full border border-border px-2 py-0.5">
                {m.senderName}: {m.text.slice(0, 40)}
              </span>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-3">
          {visibleMessages.length === 0 && (
            <p className="px-6 py-10 text-center text-sm text-muted">
              No messages yet — say hi to your community 👋
            </p>
          )}
          {visibleMessages.map((m) => (
            <MessageBubble
              key={m.id}
              message={m}
              isOwn={m.senderId === user?.uid}
              currentUid={user?.uid || ""}
              onReply={setReplyingTo}
              onDelete={deleteMessage}
              onEdit={editMessage}
              onReact={(msg, emoji) => toggleReaction(msg, emoji, user?.uid || "")}
              onPin={handlePin}
            />
          ))}
          {typingUsers.length > 0 && (
            <p className="animate-pulse px-6 py-1 text-xs text-muted">
              {typingUsers.join(", ")} {typingUsers.length === 1 ? "is" : "are"} typing...
            </p>
          )}
          <div ref={bottomRef} />
        </div>

        <MessageInput
          onSend={handleSend}
          replyingTo={replyingTo}
          onCancelReply={() => setReplyingTo(null)}
          onTyping={notifyTyping}
          uploading={uploading}
        />
      </div>

      <OnlineUsers users={onlineUsers} />
    </div>
  );
}
