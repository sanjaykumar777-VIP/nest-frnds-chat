"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reply, Pencil, Trash2, Pin, SmilePlus, Check, X } from "lucide-react";
import { Message } from "@/types";
import { formatTime, initials } from "@/lib/utils";

const QUICK_REACTIONS = ["👍", "❤️", "😂", "🔥", "😮", "🙌"];

export default function MessageBubble({
  message,
  isOwn,
  currentUid,
  onReply,
  onDelete,
  onEdit,
  onReact,
  onPin,
}: {
  message: Message;
  isOwn: boolean;
  currentUid: string;
  onReply: (m: Message) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onReact: (m: Message, emoji: string) => void;
  onPin: (m: Message) => void;
}) {
  const [hovering, setHovering] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(message.text);

  const saveEdit = () => {
    if (draft.trim() && draft !== message.text) onEdit(message.id, draft.trim());
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setShowPicker(false);
      }}
      className={`group flex gap-3 px-4 py-2 hover:bg-white/[0.03] ${isOwn ? "flex-row-reverse" : ""}`}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-primary text-xs font-bold">
        {message.senderPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={message.senderPhoto} alt={message.senderName} className="h-full w-full object-cover" />
        ) : (
          initials(message.senderName)
        )}
      </div>

      <div className={`relative max-w-[75%] ${isOwn ? "items-end text-right" : "items-start"} flex flex-col`}>
        <div className={`mb-1 flex items-baseline gap-2 text-xs text-muted ${isOwn ? "flex-row-reverse" : ""}`}>
          <span className="font-semibold text-white/90">{message.senderName}</span>
          <span>{formatTime(new Date(message.createdAt))}</span>
          {message.editedAt && <span className="italic">(edited)</span>}
        </div>

        {message.replyTo && (
          <div className="mb-1 rounded-lg border-l-2 border-primary bg-white/5 px-2 py-1 text-xs text-muted">
            Replying to a message
          </div>
        )}

        <div
          className={`glass rounded-2xl px-4 py-2.5 text-sm ${
            isOwn ? "bg-gradient-primary/20 border-primary/30" : ""
          }`}
        >
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                className="w-full rounded-lg bg-white/5 px-2 py-1 text-sm outline-none"
              />
              <button onClick={saveEdit} className="text-accent"><Check size={14} /></button>
              <button onClick={() => setEditing(false)} className="text-red-400"><X size={14} /></button>
            </div>
          ) : (
            <p className="whitespace-pre-wrap break-words">{message.text}</p>
          )}

          {message.attachmentUrl && message.attachmentType === "image" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={message.attachmentUrl} alt="attachment" className="mt-2 max-h-64 rounded-xl object-cover" />
          )}
        </div>

        {message.reactions && Object.keys(message.reactions).length > 0 && (
          <div className={`mt-1 flex flex-wrap gap-1 ${isOwn ? "justify-end" : ""}`}>
            {Object.entries(message.reactions)
              .filter(([, uids]) => uids.length > 0)
              .map(([emoji, uids]) => (
                <button
                  key={emoji}
                  onClick={() => onReact(message, emoji)}
                  className={`rounded-full border px-2 py-0.5 text-xs transition-colors ${
                    uids.includes(currentUid)
                      ? "border-primary/50 bg-primary/20"
                      : "border-border bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {emoji} {uids.length}
                </button>
              ))}
          </div>
        )}

        {hovering && !editing && (
          <div className={`absolute -top-4 flex items-center gap-1 rounded-full border border-border bg-surface px-1.5 py-1 shadow-glass ${isOwn ? "right-0" : "left-0"}`}>
            <button onClick={() => setShowPicker((s) => !s)} className="rounded p-1 text-muted hover:text-white" title="React">
              <SmilePlus size={14} />
            </button>
            <button onClick={() => onReply(message)} className="rounded p-1 text-muted hover:text-white" title="Reply">
              <Reply size={14} />
            </button>
            <button onClick={() => onPin(message)} className="rounded p-1 text-muted hover:text-white" title="Pin">
              <Pin size={14} />
            </button>
            {isOwn && (
              <>
                <button onClick={() => setEditing(true)} className="rounded p-1 text-muted hover:text-white" title="Edit">
                  <Pencil size={14} />
                </button>
                <button onClick={() => onDelete(message.id)} className="rounded p-1 text-muted hover:text-red-400" title="Delete">
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        )}

        {showPicker && (
          <div className={`absolute top-6 z-10 flex gap-1 rounded-xl border border-border bg-surface p-2 shadow-glass ${isOwn ? "right-0" : "left-0"}`}>
            {QUICK_REACTIONS.map((e) => (
              <button
                key={e}
                onClick={() => {
                  onReact(message, e);
                  setShowPicker(false);
                }}
                className="text-lg transition-transform hover:scale-125"
              >
                {e}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
