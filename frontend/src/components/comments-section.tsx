"use client";

import { useEffect, useState } from "react";
import { fetchComments } from "@/lib/api";
import type { Comment } from "@/lib/types";
import { CommentForm } from "./comment-form";
import { CommentList, type CommentListStatus } from "./comment-list";

export function CommentsSection({ eubwid }: { eubwid: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [status, setStatus] = useState<CommentListStatus>("loading");
  // Bumped after a comment is posted, to fetch the comments again.
  const [reloads, setReloads] = useState(0);

  useEffect(() => {
    let ignore = false;
    fetchComments(eubwid).then(
      (data) => {
        if (ignore) return;
        setComments(data);
        setStatus("ready");
      },
      (error: unknown) => {
        if (ignore) return;
        console.error("Error fetching comments:", error);
        setStatus("error");
      },
    );
    return () => {
      ignore = true;
    };
  }, [eubwid, reloads]);

  return (
    <section aria-labelledby="comments-heading" className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <h2 id="comments-heading" className="text-2xl font-semibold tracking-tight text-slate-900">
          Comments
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Been for a dip? Let other swimmers know about the conditions, the water temperature or the best place to get in.
        </p>
        <div className="mt-6">
          <CommentForm eubwid={eubwid} onPosted={() => setReloads((count) => count + 1)} />
        </div>
      </div>
      <div className="lg:col-span-3">
        <CommentList status={status} comments={comments} />
      </div>
    </section>
  );
}
