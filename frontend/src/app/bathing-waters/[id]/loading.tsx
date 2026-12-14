export default function Loading() {
  return (
    <div role="status" aria-label="Loading bathing water" className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-32 rounded bg-slate-200" />
      <div className="mt-8 h-4 w-24 rounded bg-slate-200" />
      <div className="mt-3 h-10 w-72 max-w-full rounded-lg bg-slate-200" />
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-40 rounded-full bg-slate-200" />
        <div className="h-6 w-44 rounded-full bg-slate-200" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="h-36 rounded-2xl bg-slate-200" />
          <div className="h-36 rounded-2xl bg-slate-200" />
        </div>
        <div className="h-80 rounded-2xl bg-slate-200 lg:col-span-3" />
      </div>
    </div>
  );
}
