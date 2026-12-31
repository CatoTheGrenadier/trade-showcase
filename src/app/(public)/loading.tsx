export default function PublicLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
      <div className="h-3 w-28 rounded bg-emerald-100" />
      <div className="mt-3 h-9 w-2/3 max-w-md rounded-lg bg-slate-200" />
      <div className="mt-3 h-4 w-full max-w-2xl rounded bg-slate-200/80" />

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="aspect-[4/3] bg-slate-100" />
            <div className="p-5 space-y-3">
              <div className="h-5 w-4/5 rounded bg-slate-200" />
              <div className="h-3.5 w-full rounded bg-slate-100" />
              <div className="h-3.5 w-2/3 rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
