"use client";

import { useRef, useState } from "react";
import { Send, Smile, ImagePlus, X, Loader2 } from "lucide-react";
import EmojiPicker, { Theme } from "emoji-picker-react";
import { Message } from "@/types";

export default function MessageInput({
  onSend,
  replyingTo,
  onCancelReply,
  onTyping,
  uploading,
}: {
  onSend: (text: string, imageFile?: File) => void;
  replyingTo: Message | null;
  onCancelReply: () => void;
  onTyping: () => void;
  uploading: boolean;
}) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!text.trim() && !imageFile) return;
    onSend(text.trim(), imageFile || undefined);
    setText("");
    setImageFile(null);
    setShowEmoji(false);
  };

  return (
    <div className="border-t border-border bg-card/60 p-3 backdrop-blur-xl sm:p-4">
      {replyingTo && (
        <div className="mb-2 flex items-center justify-between rounded-lg border-l-2 border-primary bg-white/5 px-3 py-1.5 text-xs">
          <span className="text-muted">
            Replying to <span className="text-white">{replyingTo.senderName}</span>: {replyingTo.text.slice(0, 60)}
          </span>
          <button onClick={onCancelReply}><X size={14} className="text-muted hover:text-white" /></button>
        </div>
      )}

      {imageFile && (
        <div className="mb-2 flex items-center gap-2 rounded-lg border border-border bg-white/5 px-3 py-1.5 text-xs">
          <span className="text-muted">📎 {imageFile.name}</span>
          <button onClick={() => setImageFile(null)}><X size={14} className="text-muted hover:text-white" /></button>
        </div>
      )}

      <div className="relative flex items-end gap-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 rounded-xl border border-border bg-white/5 p-2.5 text-muted transition-colors hover:text-white"
          title="Attach image"
        >
          <ImagePlus size={18} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
        />

        <div className="relative flex-1">
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onTyping();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Message the community..."
            rows={1}
            className="input-glass max-h-32 min-h-[46px] resize-none py-3"
          />
        </div>

        <button
          onClick={() => setShowEmoji((s) => !s)}
          className="shrink-0 rounded-xl border border-border bg-white/5 p-2.5 text-muted transition-colors hover:text-white"
          title="Emoji"
        >
          <Smile size={18} />
        </button>

        <button
          onClick={handleSend}
          disabled={uploading}
          className="shrink-0 rounded-xl bg-gradient-primary p-3 text-white shadow-glow transition-transform hover:scale-105 disabled:opacity-60"
        >
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        </button>

        {showEmoji && (
          <div className="absolute bottom-16 right-0 z-20">
            <EmojiPicker
              theme={Theme.DARK}
              onEmojiClick={(e) => setText((t) => t + e.emoji)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
