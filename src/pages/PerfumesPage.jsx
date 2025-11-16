import { perfumes } from '../data/perfumes'

export default function PerfumesPage() {
  return (
    <div className="min-h-[calc(100vh-120px)] bg-slate-950 bg-[radial-gradient(circle_at_top,_#1f2937,_#020617)]">
      <main className="max-w-5xl mx-auto px-4 py-6">
        <section className="mb-6">
          <div className="inline-flex px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/40 text-[11px] text-sky-200 mb-2">
            Catalog Parfum • {perfumes.length} item
          </div>
          <h2 className="text-2xl font-semibold text-slate-50 tracking-tight">
            Daftar Parfum
          </h2>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {perfumes.map((p) => (
            <article
              key={p.id}
              className="group bg-slate-900/80 border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg shadow-black/40 hover:shadow-xl hover:shadow-black/60 transition transform hover:-translate-y-1 flex flex-col"
            >
              <div className="relative overflow-hidden">
                <div className="aspect-[3/4] bg-slate-800">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] text-slate-100 backdrop-blur-sm">
                    {p.brand}
                  </span>
                  <span className="inline-flex px-2 py-1 rounded-full bg-slate-50/10 border border-slate-200/30 text-[10px] text-slate-100 backdrop-blur-sm">
                    {p.style}
                  </span>
                </div>
              </div>

              <div className="p-3.5 flex-1 flex flex-col text-xs text-slate-100">
                <div className="mb-1">
                  <h3 className="font-semibold text-[14px] leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    by {p.brand}
                  </p>
                </div>

                <p className="text-[11px] text-slate-300 mt-1 mb-2">
                  {p.description}
                </p>

                <div className="space-y-1.5 mt-auto">
                  <NotesRow label="Top" notes={p.topNotes} color="emerald" />
                  <NotesRow label="Middle" notes={p.middleNotes} color="sky" />
                  <NotesRow label="Base" notes={p.baseNotes} color="amber" />
                </div>

                <p className="text-[10px] text-slate-400 mt-2 pt-1 border-t border-slate-800">
                  Occasion:{' '}
                  <span className="text-slate-200 font-medium">
                    {p.occasion}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

function NotesRow({ label, notes, color }) {
  const colorClasses = {
    emerald: {
      badge: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/40',
      dot: 'bg-emerald-400',
    },
    sky: {
      badge: 'bg-sky-500/15 text-sky-200 border-sky-500/40',
      dot: 'bg-sky-400',
    },
    amber: {
      badge: 'bg-amber-500/15 text-amber-100 border-amber-500/40',
      dot: 'bg-amber-400',
    },
  }[color] || {
    badge: 'bg-slate-500/15 text-slate-200 border-slate-500/40',
    dot: 'bg-slate-400',
  }

  return (
    <div className="flex items-start gap-1.5">
      <span
        className={`inline-flex items-center gap-1 px-1.5 py-[2px] rounded-full border text-[10px] ${colorClasses.badge}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${colorClasses.dot}`} />
        {label}
      </span>
      <p className="text-[10px] text-slate-300 leading-snug">
        {notes.join(', ')}
      </p>
    </div>
  )
}
