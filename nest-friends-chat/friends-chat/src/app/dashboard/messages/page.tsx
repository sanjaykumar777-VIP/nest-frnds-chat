import { Mail } from "lucide-react";
import ComingSoon from "@/components/dashboard/coming-soon";

export default function MessagesPage() {
  return (
    <ComingSoon
      icon={Mail}
      title="Private Messages"
      description="One-to-one conversations with read receipts, typing status, and media sharing — scaffolded and ready to wire up."
      bullets={[
        "Reuses the useMessages pattern with a per-conversation channel id",
        "Read receipts via a lastRead timestamp on each conversation doc",
        "Typing status reuses the existing useTyping hook",
        "Voice notes upload to Storage the same way chat images do",
      ]}
    />
  );
}
