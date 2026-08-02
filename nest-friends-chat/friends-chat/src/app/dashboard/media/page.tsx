import { Images } from "lucide-react";
import ComingSoon from "@/components/dashboard/coming-soon";

export default function MediaPage() {
  return (
    <ComingSoon
      icon={Images}
      title="Media Gallery"
      description="Every photo and video shared across chats and groups, organized in one searchable place."
      bullets={[
        "Index attachmentUrl from messages into a media collection on write",
        "A Cloud Function trigger on message create keeps the index in sync",
        "Filter by channel, sender, or date using the same query patterns as chat",
      ]}
    />
  );
}
