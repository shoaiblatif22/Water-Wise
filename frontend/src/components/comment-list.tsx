import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { formatDateTime } from "@/lib/format";
import type { Comment } from "@/lib/types";

export type CommentListStatus = "loading" | "error" | "ready";

export function CommentList({ status, comments }: { status: CommentListStatus; comments: Comment[] }) {
  if (status === "loading") {
    return (
      <div role="status" aria-label="Loading comments" className="space-y-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200/70" />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <p role="alert" className="rounded-2xl bg-rose-50 p-6 text-sm text-rose-800 ring-1 ring-rose-200">
        We couldn&apos;t load the comments right now. Please refresh the page to try again.
      </p>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center">
        <ChatBubbleLeftRightIcon aria-hidden="true" className="size-10 text-slate-300" />
        <p className="mt-3 font-medium text-slate-900">No comments yet</p>
        <p className="mt-1 text-sm text-slate-500">Be the first to share how your swim went.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </ul>
  );
}

function CommentCard({ comment }: { comment: Comment }) {
  const author = comment.author?.trim() || "Anonymous";
  return (
    <li className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-800"
        >
          {author.charAt(0).toUpperCase()}
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">{author}</p>
          <p className="text-xs text-slate-500">
            <time dateTime={comment.createdAt}>{formatDateTime(comment.createdAt)}</time>
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm/6 whitespace-pre-line text-slate-700">{comment.content}</p>
    </li>
  );
}
