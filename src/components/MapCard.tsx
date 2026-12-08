import { site } from "@/lib/site";

export default function MapCard({ className }: { className?: string }) {
  return (
    <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={className}
      aria-label="Open a map of Pump Lane, Hayes UB3 3NE">
      <img src="/images/map.svg" alt="" />
    </a>
  );
}
