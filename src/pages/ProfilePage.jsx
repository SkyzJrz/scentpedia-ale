export default function ProfilePage() {
  return (
    <div className="min-h-[calc(100vh-120px)] bg-slate-950 bg-[radial-gradient(circle_at_top,_#1f2937,_#020617)]">
      <main className="max-w-5xl mx-auto px-4 py-6">
        <section className="mb-6">
          <div className="inline-flex px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-[11px] text-pink-200 mb-2">
            Profil Praktikan
          </div>
          <h2 className="text-2xl font-semibold text-slate-50 tracking-tight">
            Profil Praktikan
          </h2>
        </section>

        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-5 md:p-6 flex flex-col md:flex-row gap-5">
          <div className="flex flex-col items-center md:items-start gap-3 md:w-1/3">
            <div className="relative">
              <div className="h-32 w-32 md:h-36 md:w-36 rounded-full overflow-hidden border-4 border-slate-800 shadow-lg shadow-black/50 bg-slate-800">
                <img
                  src="/images/profile.jpg"
                  alt="Foto Profil Praktikan"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 px-2 py-[2px] rounded-full bg-emerald-500 text-[10px] font-semibold text-emerald-950 shadow-md">
                Online
              </span>
            </div>
            <div className="text-xs text-slate-300 text-center md:text-left space-y-1">
              <p className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 inline-block">
                Praktikan PPB
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-4 text-sm text-slate-100">
            <div>
              <h3 className="text-base font-semibold text-slate-50 mb-2">
                Data Identitas
              </h3>
              <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-2">
                <InfoRow label="Nama" value="[Janottama Ale Prrasetyo]" />
                <InfoRow label="NIM" value="[21120123140046]" />
                <InfoRow label="Kelompok" value="[Kelompok 17]" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-3 space-y-1.5">
                <p className="font-semibold text-slate-50 text-sm">
                  Info Aplikasi
                </p>
                <p className="text-slate-300">
                  <span className="font-medium">Judul:</span> ScentPedia
                </p>
                <p className="text-slate-300">
                  <span className="font-medium">Tema:</span> Catalog parfum statis (10 parfum)
                </p>
                <p className="text-slate-300">
                  <span className="font-medium">Teknologi:</span> React, Vite, Tailwind, vite-plugin-pwa
                </p>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-3 space-y-1.5">
                <p className="font-semibold text-slate-50 text-sm">
                  Status PWA
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  <li>Dapat di-install sebagai aplikasi</li>
                  <li>Mendukung mode offline (cache aset statis)</li>
                  <li>Memiliki minimal 3 halaman navigasi</li>
                  <li>Data hanya disimpan di sisi frontend (statis)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <p className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
      <span className="sm:w-28 text-slate-400 text-xs uppercase tracking-wide">
        {label}
      </span>
      <span className="flex-1 font-medium text-slate-50 border-b border-slate-800/70 pb-[2px]">
        {value}
      </span>
    </p>
  )
}
