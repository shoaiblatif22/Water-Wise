import Link from "next/link";
import { EmptyState, primaryButtonClass } from "@/components/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      eyebrow="404"
      title="We couldn't find that page"
      actions={
        <Link href="/" className={primaryButtonClass}>
          Back to the map
        </Link>
      }
    >
      <p>The link may be broken, or the page may have moved.</p>
    </EmptyState>
  );
}
