import { VisitorEvents, eventsMetadata } from "@/components/visitor-events";

export const metadata = eventsMetadata("es");
export const revalidate = 3600;

export default function SpanishEventsPage() {
  return <VisitorEvents locale="es" />;
}
