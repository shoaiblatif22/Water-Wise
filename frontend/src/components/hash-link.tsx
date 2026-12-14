"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type HashLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  /** The id of the element to scroll to, without the leading `#` */
  targetId: string;
};

/**
 * A link to a section of the current page.
 *
 * A plain `<a href="#…">` adds a history entry that the Next.js router ignores, so Back from the
 * next page needs two presses. A `Link` fixes that, but Next.js only scrolls when the hash changes,
 * so clicking it again while the URL already ends in that hash did nothing. This scrolls every time.
 */
export function HashLink({ targetId, onClick, ...props }: HashLinkProps) {
  return (
    <Link
      {...props}
      href={`#${targetId}`}
      onClick={(event) => {
        onClick?.(event);
        document.getElementById(targetId)?.scrollIntoView();
      }}
    />
  );
}
