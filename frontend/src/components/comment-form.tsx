"use client";

import { Button, Field, Input, Label, Textarea } from "@headlessui/react";
import { useState, type FormEvent } from "react";
import { postComment } from "@/lib/api";
import { cx } from "@/lib/cx";

type Status = "idle" | "submitting" | "posted" | "error";

const inputClass =
  "mt-2 block w-full rounded-xl border-0 bg-white px-3.5 py-2.5 text-sm text-slate-900 ring-1 ring-slate-300 ring-inset placeholder:text-slate-400 data-focus:ring-2 data-focus:ring-sky-600 data-focus:outline-none";

export function CommentForm({ eubwid, onPosted }: { eubwid: string; onPosted: () => void }) {
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    try {
      await postComment(eubwid, { content: content.trim(), author: author.trim() });
      onPosted();
      setContent("");
      setAuthor("");
      setStatus("posted");
    } catch (error) {
      console.error("Error posting comment:", error);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
      <Field>
        <Label className="text-sm font-medium text-slate-900">Your comment</Label>
        <Textarea
          required
          rows={4}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="It was a lovely swim…"
          className={cx(inputClass, "resize-y")}
        />
      </Field>
      <Field>
        <Label className="text-sm font-medium text-slate-900">
          Your name <span className="font-normal text-slate-500">(optional)</span>
        </Label>
        <Input
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          autoComplete="nickname"
          className={inputClass}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          disabled={status === "submitting" || !content.trim()}
          className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm data-active:bg-sky-800 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-sky-600 data-hover:bg-sky-700"
        >
          {status === "submitting" ? "Posting…" : "Post comment"}
        </Button>
        <p role="status" className={cx("text-sm", status === "error" ? "text-rose-700" : "text-emerald-700")}>
          {status === "posted" && "Thanks! Your comment has been posted."}
          {status === "error" && "Sorry, we couldn't post your comment. Please try again."}
        </p>
      </div>
    </form>
  );
}
