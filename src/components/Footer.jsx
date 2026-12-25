const GH = 'https://github.com/monaserr'
const LI = 'https://www.linkedin.com/in/mohamed-nasser-9588a533b'
const GithubIcon = () => (<svg viewBox="0 0 16 16" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>)
const LinkedinIcon = () => (<svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>)
const Socials = ({brand, btn}) => (<div className="mt-6 flex gap-3">
  {[[GH,'GitHub',<GithubIcon key="g"/>],[LI,'LinkedIn',<LinkedinIcon key="l"/>]].map(([href,label,icon])=>(
    <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${brand} on ${label}`} className={btn}>{icon}</a>))}
  <button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className={btn}>↑</button>
</div>)
const Col = ({col, hCls, aCls, bar}) => (<nav aria-label={col.h}><h4 className={hCls}>{bar}{col.h}</h4>
  <ul className="mt-5 space-y-3 text-sm font-semibold">{col.items.map(([label,href])=>(
    <li key={label}><a href={href} className={aCls}>{label}</a></li>))}</ul></nav>)
const ShieldIcon=()=>(<svg viewBox="0 0 24 24" className="h-9 w-9 fill-none stroke-cyan-400" strokeWidth="1.8" aria-hidden="true"><path strokeLinejoin="round" d="M12 3l7 2.6v5.2c0 4.6-3 8.4-7 10.2-4-1.8-7-5.6-7-10.2V5.6L12 3Z"/><path strokeLinecap="round" strokeLinejoin="round" d="m9 11.6 2.1 2.1L15.4 9.4"/></svg>)
const COLUMNS=[
 {h:'Product',items:[['URL checker','#checker'],['Real results','#results'],['How it works','#how'],['Check a URL','#checker']]},
 {h:'The model',items:[['SVM + combined features','#results'],['81 numeric features','#how'],['100 URL-text features','#how'],['11,255 sites evaluated','#results']]},
]
export default function Footer(){return(
<footer className="relative overflow-hidden border-t border-cyan-400/20 bg-[#04070f] text-slate-400">
 <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/3 h-64 w-[32rem] rounded-full bg-cyan-500/10 blur-3xl"/>
 <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-10 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
  <div>
   <button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className="group flex items-center gap-3 text-left" aria-label="Phishing Classifier — back to top">
    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-400/40 bg-cyan-400/10 transition duration-300 group-hover:bg-cyan-400/25"><ShieldIcon/></span>
    <span className="display text-xl font-bold text-white">Phishing<span className="text-cyan-400">Classifier</span></span></button>
   <p className="mt-4 max-w-xs font-semibold leading-7">Machine-learning detection of phishing websites — an SVM over 181 combined numeric and URL-text features.</p>
   <p className="mt-4 text-xs font-bold uppercase tracking-[.25em] text-cyan-400/80">Demo checker is a rule-based preview, not the trained SVM</p>
   <Socials brand="Phishing Classifier" btn="grid h-11 w-11 place-items-center rounded-full border border-white/15 font-bold text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400 hover:text-black"/>
  </div>
  {COLUMNS.map(col=><Col key={col.h} col={col} hCls="text-sm font-bold uppercase tracking-[.25em] text-cyan-300"
    aCls="inline-block text-base transition duration-300 hover:translate-x-1.5 hover:text-cyan-300"/>)}
  <div>
   <h4 className="text-sm font-bold uppercase tracking-[.25em] text-cyan-300">Real results</h4>
   <ul className="mt-5 space-y-3 font-semibold">
    {[['96.46%','test F1 score'],['96.69%','cross-validation F1'],['33 FP · 45 FN','on the held-out set']].map(([n,l])=>(
     <li key={n}><span className="display text-lg font-bold text-cyan-300">{n}</span> <span className="text-slate-500">— {l}</span></li>))}
   </ul>
   <a href="#checker" className="mt-6 inline-block rounded-full bg-cyan-400 px-6 py-3 font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-white">Check a URL</a>
  </div>
 </div>
 <div className="relative border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center font-semibold sm:flex-row sm:px-6 sm:text-left">
  <p>© {new Date().getFullYear()} Phishing Classifier — ML website detection project.</p>
  <p>Powered by <a href={LI} target="_blank" rel="noreferrer" className="font-bold uppercase tracking-wider text-cyan-300 underline decoration-cyan-400/60 decoration-2 underline-offset-4 transition hover:text-white">MNX</a></p>
 </div></div>
</footer>)}
