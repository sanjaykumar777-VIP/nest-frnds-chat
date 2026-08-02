import { CalendarDays } from "lucide-react";
import ComingSoon from "@/components/dashboard/coming-soon";

export default function EventsPage() {
  return (
    <ComingSoon
      icon={CalendarDays}
      title="Events"
      description="Plan meetups, track RSVPs, and send reminders to the whole community."
      bullets={[
        "An events collection with title, date, location, hostUid, attendeeUids",
        "RSVP toggle updates attendeeUids the same way friend requests update status",
        "Reminders can be scheduled with a Cloud Function on a cron trigger",
      ]}
    />
  );
}
