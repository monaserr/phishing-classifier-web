import Footer from './components/Footer.jsx'
import UrlChecker from './components/UrlChecker.jsx'

const STATS = [
  ['96.69%', 'F1 score — cross-validation'],
  ['96.46%', 'F1 score — held-out test set'],
  ['11,255', 'Websites in the dataset'],
  ['181', 'Features scored per site'],
]
const PIPELINE = [
  ['Collect', '11,255 labelled websites — phishing and legitimate.'],
  ['Extract', '81 scaled numeric features plus 100 features from the URL text itself.'],
  ['Compare', 'Four classifiers trained and cross-validated on equal footing.'],
  ['Select', 'SVM on the combined feature set wins, and ships as the final model.'],
]

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#070b14]/85 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <a href="#" className="font-bold text-lg display">🛡 Phishing<span className="text-cyan-400">Classifier</span></a>
          <nav className="hidden md:flex gap-8 font-semibold text-slate-400">
            <a href="#checker" className="hover:text-cyan-300">Checker</a>
            <a href="#results" className="hover:text-cyan-300">Results</a>
            <a href="#how" className="hover:text-cyan-300">How it works</a>
          </nav>
          <a href="#checker" className="bg-cyan-400 text-black font-bold px-5 py-2.5 rounded-full hover:bg-white transition shrink-0">Check a URL</a>
        </div>
      </header>

      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute -top-40 left-1/3 w-[32rem] h-[32rem] bg-cyan-500/15 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="inline-block bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-bold px-4 py-1.5 rounded-full text-sm">
              Machine learning · SVM · 181 features</p>
            <h1 className="text-4xl sm:text-6xl font-bold leading-[1.08] mt-6">
              Spot the fake site <span className="text-cyan-400">before</span> it spots you.</h1>
            <p className="text-slate-400 text-lg mt-6 leading-relaxed max-w-lg">
              A classifier trained on 11,255 websites that reads the shape of a URL and the
              structure of a page — and calls phishing with a 96.46% F1 score on unseen sites.</p>
            <div className="flex flex-wrap gap-3 mt-9">
              <a href="#checker" className="bg-cyan-400 text-black font-bold px-7 py-3.5 rounded-full hover:bg-white transition">Try the checker</a>
              <a href="#results" className="border border-white/25 font-bold px-7 py-3.5 rounded-full hover:border-cyan-400 hover:text-cyan-300 transition">See the results</a>
            </div>
          </div>
          <div className="relative reveal">
            <img src="images/hero.jpg" alt="Cybersecurity monitoring screens" className="rounded-[2rem] w-full aspect-[4/3] object-cover" />
            <div className="absolute bottom-5 left-5 bg-black/80 backdrop-blur border border-cyan-400/40 rounded-2xl px-5 py-3">
              <p className="text-2xl font-bold text-cyan-300">96.46% F1</p>
              <p className="text-slate-400 text-sm font-semibold">on the held-out test set</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(([n,l]) => (
            <div key={l} className="bg-white/5 border border-white/10 rounded-3xl p-6 reveal">
              <p className="text-3xl sm:text-4xl font-bold text-cyan-300 display">{n}</p>
              <p className="text-slate-400 font-semibold mt-1">{l}</p>
            </div>))}
        </div>
      </section>

      <section id="checker" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 scroll-mt-24">
        <UrlChecker />
      </section>

      <section id="results" className="bg-white text-slate-900 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-600 font-bold tracking-[.25em] text-sm">REAL RESULTS</p>
            <h2 className="text-4xl sm:text-5xl font-bold mt-3 leading-tight">SVM + combined features wins</h2>
            <p className="text-slate-500 mt-5 leading-relaxed text-lg">
              The winning recipe pairs a Support Vector Machine with the full combined feature
              set — 81 scaled numeric features plus 100 drawn from the URL text, 181 in total.</p>
            <div className="mt-8 space-y-5">
              {[['Cross-validation F1', 96.69], ['Test-set F1', 96.46]].map(([l,v]) => (
                <div key={l}>
                  <div className="flex justify-between font-bold"><span>{l}</span><span>{v}%</span></div>
                  <div className="h-3.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
                    <div className="bar h-full bg-cyan-500 rounded-full" style={{ width: `${v}%` }} /></div>
                </div>))}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-slate-100 rounded-3xl p-5">
                <p className="text-3xl font-bold display">33</p>
                <p className="text-slate-500 font-semibold">False positives — legit sites flagged</p></div>
              <div className="bg-slate-100 rounded-3xl p-5">
                <p className="text-3xl font-bold display">45</p>
                <p className="text-slate-500 font-semibold">False negatives — phishing that slipped through</p></div>
            </div>
          </div>
          <div className="group relative rounded-[2rem] overflow-hidden">
            <img src="images/data.jpg" alt="Analytics dashboard" className="card-img w-full aspect-[4/3] object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="how" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 scroll-mt-16">
        <p className="text-cyan-400 font-bold tracking-[.25em] text-sm">HOW IT WORKS</p>
        <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-10">From raw URLs to a verdict</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PIPELINE.map(([t,d],i) => (
            <div key={t} className="bg-white/5 border border-white/10 rounded-3xl p-7 reveal hover:border-cyan-400/50 transition">
              <p className="text-5xl font-bold text-cyan-400/80 display">0{i+1}</p>
              <h3 className="text-xl font-bold mt-4">{t}</h3>
              <p className="text-slate-400 mt-2 leading-relaxed">{d}</p>
            </div>))}
        </div>
        <div className="grid lg:grid-cols-2 gap-5 mt-5">
          <div className="group relative rounded-[2rem] overflow-hidden min-h-64">
            <img src="images/security.jpg" alt="Security operations" className="card-img absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
            <div className="absolute bottom-0 p-7">
              <h3 className="text-2xl font-bold">81 numeric features</h3>
              <p className="text-slate-300 mt-1">Page and domain measurements, scaled so no single signal dominates.</p>
            </div>
          </div>
          <div className="group relative rounded-[2rem] overflow-hidden min-h-64">
            <img src="images/code.jpg" alt="Code on a screen" className="card-img absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
            <div className="absolute bottom-0 p-7">
              <h3 className="text-2xl font-bold">100 URL-text features</h3>
              <p className="text-slate-300 mt-1">Patterns inside the address itself — where phishing gives itself away first.</p>
            </div>
          </div>
        </div>
        <div className="bg-amber-400/10 border border-amber-400/30 rounded-3xl p-7 mt-5">
          <h3 className="font-bold text-xl text-amber-300">Honest note on the demo</h3>
          <p className="text-slate-300 mt-2 leading-relaxed">
            The checker above is a rule-based preview of URL shape — it runs entirely in your
            browser and is not the trained SVM. The figures on this page (96.69% CV / 96.46% test
            F1, 33 false positives, 45 false negatives) are the real model results from the
            project notebook over 11,255 sites.</p>
        </div>
      </section>
      <Footer />
    </div>
  )
}
