import Link from 'next/link';

export default function Home() {
  return (
    // "Stone-50" provides that warm, classical paper texture background
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-emerald-900 selection:text-white flex flex-col">
      
      {/* --- Navigation --- */}
      <nav className="w-full py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          {/* A simple, elegant logo mark */}
          <div className="w-8 h-8 bg-emerald-900 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl">
            V
          </div>
          <span className="text-2xl font-serif font-bold text-emerald-950 tracking-tight">
            VitaMeal
          </span>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 text-center">
        
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          {/* Decorative element */}
          <div className="flex justify-center mb-6">
            <span className="h-px w-16 bg-emerald-900/30"></span>
          </div>

          <h1 className="font-serif text-6xl md:text-8xl text-emerald-950 leading-[1.1]">
            Nourish with <br />
            <span className="italic text-emerald-800">Intelligence.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
            The confluence of culinary arts and artificial intelligence. <br className="hidden md:block" />
            Personalized nutrition, elevated to a science.
          </p>

          <div className="pt-10 pb-16">
            <Link
              href="/chat"
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-emerald-900 text-stone-50 text-lg font-serif italic rounded-full transition-all hover:bg-emerald-800 hover:shadow-xl hover:-translate-y-1"
            >
              Begin Your Journey
              {/* Strictly sized icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* --- Classical Cards Section --- */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full border-t border-stone-200 pt-20">
          
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center p-6 space-y-4">
            <div className="p-4 rounded-full bg-stone-100 mb-2">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#064e3b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-emerald-950">Analysis</h3>
            <p className="text-stone-600 leading-relaxed">
              Instantaneous breakdown of macronutrients from a single photograph of your meal.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center p-6 space-y-4 md:border-l md:border-r border-stone-200">
            <div className="p-4 rounded-full bg-stone-100 mb-2">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#064e3b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-emerald-950">Curation</h3>
            <p className="text-stone-600 leading-relaxed">
              Bespoke recipes curated to align with your biological needs and pantry availability.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center p-6 space-y-4">
            <div className="p-4 rounded-full bg-stone-100 mb-2">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#064e3b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-emerald-950">Wisdom</h3>
            <p className="text-stone-600 leading-relaxed">
              An evolving intelligence that learns your preferences to serve you better over time.
            </p>
          </div>

        </div>
      </main>

      {/* --- Minimal Footer --- */}
      <footer className="py-12 text-center">
        <p className="font-serif text-emerald-900/60 text-sm italic">
          2026 — VitaMeal Intelligence
        </p>
      </footer>
    </div>
  );
}