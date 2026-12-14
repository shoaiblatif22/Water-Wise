import Link from "next/link";
import { EmptyState, primaryButtonClass } from "@/components/empty-state";

export default function BathingWaterNotFound() {
  return (
    <EmptyState
      eyebrow="Bathing water not found"
      title="We couldn't find that bathing water"
      actions={
        <Link href="/" className={primaryButtonClass}>
          Find another on the map
        </Link>
      }
    >
      <p>It may no longer be a designated bathing water, or the link may be wrong.</p>
    </EmptyState>
  );
}
