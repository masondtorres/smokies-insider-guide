import { VisitorEvents, eventsMetadata } from "@/components/visitor-events";

export const metadata = eventsMetadata("en");
export const revalidate = 3600;

export default function EventsPage() {
  return <VisitorEvents locale="en" />;
}
