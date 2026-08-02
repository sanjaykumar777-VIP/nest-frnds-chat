# Nest — Friends Community Chat Platform

A dark, glassmorphic, premium-feel private community chat app. Built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Firebase
(Auth, Firestore, Storage).

## What's built and working

- **Landing page** — hero, features, community stats, testimonials, FAQ, footer,
  animated gradient blobs, glass cards.
- **Auth** — email/password signup (name, username, email, password, DOB,
  country, bio, avatar upload) + login + forgot password + Google & GitHub
  OAuth + email verification + remember-me + validation + toasts.
- **Dashboard shell** — responsive sidebar, top bar with search, notification
  bell, theme toggle, mobile drawer, protected routes.
- **Community chat** (`/dashboard/chat`) — realtime Firestore messages, emoji
  picker, image upload, reply, inline edit, delete, quick-reaction picker,
  pinning, typing indicator, live online-users list, in-page search.
- **Friends** (`/dashboard/friends`) — discover people, send/accept/reject
  requests, friends list, mutual state indicators.
- **Profile** (`/dashboard/profile`) — cover/avatar, editable bio, XP/level/
  badge counters.
- **Settings** (`/dashboard/settings`) — profile summary, privacy toggles,
  notification toggles, password change, account deletion.
- **Notifications** (`/dashboard/notifications`) — live friend-request feed;
  other types shown as labeled, ready-to-wire slots.

## Scaffolded, not yet functional

Private Messages, Groups, Events, and Media Gallery render styled "coming
soon" panels that explain the intended data model and how they'd reuse the
existing chat/friend hooks. None of these have live Firestore reads/writes
yet. There's also no Admin Panel, polls, voice notes, video, XP-awarding
logic, or PWA config — the brief for this project is essentially a full
SaaS product, and this pass focused on a solid, working core rather than
shallow stubs of every item on the list.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your Firebase config
npm run dev
```

Open http://localhost:3000.

### Firebase setup

1. Create a project at https://console.firebase.google.com.
2. Add a Web app and copy the config values into `.env.local`.
3. Enable **Authentication** → Sign-in methods: Email/Password, Google, GitHub.
   - For GitHub, you'll also need a GitHub OAuth App with the callback URL
     Firebase gives you.
4. Enable **Firestore Database** (production mode) and **Storage**.
5. Deploy the included rules:
   ```bash
   firebase deploy --only firestore:rules,storage:rules
   ```
   (or paste `firestore.rules` / `storage.rules` into the console).

## Data model (Firestore)

| Collection | Shape | Notes |
|---|---|---|
| `users/{uid}` | `UserProfile` (see `src/types`) | Created on signup/OAuth login |
| `messages/{id}` | `Message` | `channel: "global"` for community chat; reuse the pattern with `channel: "dm/{uidA}_{uidB}"` or `"groups/{groupId}"` |
| `channels/{channelId}/typing/{uid}` | `{ name, updatedAt }` | Auto-expires client-side after 5s of inactivity |
| `friendRequests/{id}` | `FriendRequest` | `status: pending \| accepted \| rejected` |
| `notifications/{id}` | `Notification` | Scaffolded type, not yet auto-created by triggers |

Full field-level types live in `src/types/index.ts`.

## Project structure

```
src/
  app/
    page.tsx                 # Landing page
    login/, signup/, forgot-password/
    dashboard/
      layout.tsx              # Sidebar + topbar + auth guard
      page.tsx                 # Overview
      chat/                     # Community chat
      friends/, profile/, settings/, notifications/
      messages/, groups/, events/, media/   # Scaffolded panels
  components/
    landing/   auth/   dashboard/   chat/
  hooks/
    use-messages.ts  use-friends.ts  use-online-users.ts  use-typing.ts
  lib/
    firebase.ts   auth-context.tsx   utils.ts
  types/
```

## Extending this

- **Private Messages / Groups**: both can reuse `useMessages` — it already
  takes a `channel` string, so `dm/{sortedUids}` or `groups/{groupId}` work
  without touching the hook.
- **Notifications on events** (new friend request, mention, reply): add a
  Cloud Function that writes to `notifications/{id}` whenever the relevant
  document is created — the UI reads live from that collection already.
- **XP / leveling**: increment `xp` on the user doc from a Cloud Function
  triggered on message sends, then derive `level` from thresholds.
- **Admin panel**: gate a new `/dashboard/admin` route on a `role: "admin"`
  field on the user doc, and add matching Firestore rules.

## Tech stack

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Firebase (Auth,
Firestore, Storage) · Zustand (available, not yet used) · emoji-picker-react
· lucide-react · react-hot-toast
