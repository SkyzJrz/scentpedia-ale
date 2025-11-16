export default function Navbar({ currentPage, onNavigate }) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'perfumes', label: 'Parfums' },
    { id: 'notes', label: 'Notes Guide' },
    { id: 'profile', label: 'Profile' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="font-semibold text-lg">ScentPedia</h1>
        <nav className="hidden md:flex gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`px-3 py-1 rounded-full text-sm transition ${
                currentPage === tab.id
                  ? 'bg-white text-slate-900'
                  : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <nav className="md:hidden bg-slate-900 border-t border-slate-800 flex justify-around py-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex-1 text-xs py-1 ${
              currentPage === tab.id ? 'font-semibold text-white' : 'text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
