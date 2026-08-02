import { UsersRound } from "lucide-react";
import ComingSoon from "@/components/dashboard/coming-soon";

export default function GroupsPage() {
  return (
    <ComingSoon
      icon={UsersRound}
      title="Groups"
      description="Create groups, invite friends, assign admins, and run polls and announcements — the chat engine underneath is already built."
      bullets={[
        "A groups collection holding name, avatar, description, memberUids, adminUids",
        "Group chat reuses useMessages with channel = groups/{groupId}",
        "Polls store options and a votes map, same reaction-toggle pattern as messages",
        "Admin actions gate on adminUids.includes(uid) in Firestore rules",
      ]}
    />
  );
}
