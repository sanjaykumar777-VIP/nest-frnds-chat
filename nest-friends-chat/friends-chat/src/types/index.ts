export interface UserProfile {
  uid: string;
  fullName: string;
  username: string;
  email: string;
  photoURL?: string;
  country?: string;
  bio?: string;
  dob?: string;
  status?: "online" | "offline" | "away";
  createdAt: number;
  xp?: number;
  level?: number;
  badges?: string[];
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  senderPhoto?: string;
  createdAt: number;
  channel: string;
  replyTo?: string | null;
  editedAt?: number | null;
  reactions?: Record<string, string[]>;
  attachmentUrl?: string | null;
  attachmentType?: "image" | "video" | "file" | null;
}

export interface FriendRequest {
  id: string;
  fromUid: string;
  toUid: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: number;
}

export interface Notification {
  id: string;
  type: "friend_request" | "mention" | "reply" | "message" | "event" | "announcement";
  fromUid?: string;
  text: string;
  read: boolean;
  createdAt: number;
}
