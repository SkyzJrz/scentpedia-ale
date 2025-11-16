import { perfumes } from '../data/perfumes'

function NotesBlock({ title, notes }) {
  return (
    <div className="border border-slate-100 rounded-lg p-2 bg-slate-50/80">
      <p className="text-[11px] font-semibold text-slate-700">{title}</p>
      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
        {notes.join(', ')}
      </p>
    </div>
  )
}

export default function HomePage() {
  const total = perfumes.length
  const featured = perfumes.slice(0, 3)
  const [mainFeatured, ...otherFeatured] = featured

  return (
    <div className="min-h-[calc(100vh-120px)] bg-slate-950 bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)]">
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg p-5 md:p-6 text-slate-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                ScentPedia
              </h2>
              <p className="text-sm md:text-[15px] text-slate-300 mt-2 max-w-xl">
                Catalog parfum statis dengan gambar dan notes lengkap (top / middle / base).
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Total parfum yang terdaftar saat ini:{' '}
                <span className="font-semibold text-slate-100">
                  {total} parfum
                </span>
              </p>
            </div>
          </div>
        </section>

        {mainFeatured && (
          <section className="bg-gradient-to-br from-emerald-500 via-sky-500 to-indigo-500 rounded-2xl p-[1px] shadow-xl">
            <div className="bg-white rounded-2xl p-4 md:p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Featured Parfums
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tiga parfum pilihan yang tampil di beranda.
                  </p>
                </div>
                <span className="hidden md:inline-flex text-[11px] px-3 py-1 rounded-full bg-slate-900 text-slate-50">
                  Top 3 dari catalog
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3 mt-3">
                <article className="md:col-span-2 flex flex-col md:flex-row gap-4 border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition hover:-translate-y-[2px] bg-slate-50/60">
                  <div className="md:w-1/3">
                    <div className="aspect-[3/4] overflow-hidden rounded-l-xl md:rounded-l-xl md:rounded-r-none bg-slate-100">
                      <img
                        src={mainFeatured.image}
                        alt={mainFeatured.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3 p-3 pr-4 flex flex-col text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base font-semibold text-slate-900">
                        {mainFeatured.name}
                      </h4>
                      <span className="text-[11px] text-slate-500">
                        by {mainFeatured.brand}
                      </span>
                    </div>
                    <p className="text-slate-600 text-xs mt-1 line-clamp-3">
                      {mainFeatured.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3">
                      <NotesBlock title="Top Notes" notes={mainFeatured.topNotes} />
                      <NotesBlock title="Middle Notes" notes={mainFeatured.middleNotes} />
                      <NotesBlock title="Base Notes" notes={mainFeatured.baseNotes} />
                    </div>

                    <p className="text-[11px] text-slate-500 mt-3">
                      Style: <span className="font-medium">{mainFeatured.style}</span>
                      <br />
                      Occasion:{' '}
                      <span className="font-medium">{mainFeatured.occasion}</span>
                    </p>
                  </div>
                </article>

                <div className="flex flex-col gap-3">
                  {otherFeatured.map((p) => (
                    <article
                      key={p.id}
                      className="flex gap-3 border border-slate-100 rounded-xl bg-slate-50/80 hover:bg-slate-100 hover:shadow-md transition shadow-sm hover:-translate-y-[2px]"
                    >
                      <div className="w-20 rounded-l-xl overflow-hidden bg-slate-100 shrink-0">
                        <div className="aspect-[3/4]">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                      <div className="py-2 pr-3 text-xs flex-1 flex flex-col">
                        <h4 className="font-semibold text-slate-900 text-[13px] line-clamp-1">
                          {p.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 mb-1">
                          by {p.brand}
                        </p>
                        <p className="text-[11px] text-slate-600 line-clamp-2">
                          {p.description}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-auto pt-1">
                          Style: {p.style}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
