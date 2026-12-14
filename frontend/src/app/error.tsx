"use client";

import { Button } from "@headlessui/react";
import Link from "next/link";
import { useEffect } from "react";
import { EmptyState, primaryButtonClass } from "@/components/empty-state";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState
      eyebrow="Something went wrong"
      title="We couldn't load this page"
      actions={
        <>
          <Button onClick={() => retry()} className={primaryButtonClass}>
            Try again
          </Button>
          <Link
            href="/"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 ring-1 ring-slate-300 ring-inset hover:bg-slate-100"
          >
            Back to the map
          </Link>
        </>
      }
    >
      <p>The bathing water service may be unavailable. Please try again in a moment.</p>
    </EmptyState>
  );
}
