import { useState } from 'react'

const BRANDS = ['paypal','apple','microsoft','google','amazon','facebook','instagram','netflix','bank','visa','outlook','office365']
const SUSPICIOUS_TLD = ['zip','mov','xyz','top','click','link','gq','tk','ml','cf','work','support']

export function analyseUrl(raw) {
  const signals = []
  let url
  try { url = new URL(raw.includes('://') ? raw : 'https://' + raw) }
  catch { return null }
  const host = url.hostname.toLowerCase()
  const full = raw.toLowerCase()
  let score = 0
  const add = (points, label, detail) => { score += points; signals.push({ points, label, detail }) }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add(30, 'IP address host', 'Legitimate sites rarely use a raw IP address.')
  if (host.includes('xn--')) add(25, 'Punycode domain', 'Encoded characters can imitate a real brand name.')
  if (host.split('.').length >= 4) add(15, 'Many subdomains', 'Extra subdomains are often used to bury the real domain.')
  if ((host.match(/-/g) || []).length >= 2) add(10, 'Hyphen-heavy domain', 'Multiple hyphens are a common impersonation trick.')
  if (host.length > 28) add(10, 'Very long domain', 'Long domains hide the meaningful part of the address.')
  const tld = host.split('.').pop()
  if (SUSPICIOUS_TLD.includes(tld)) add(15, `Risky TLD (.${tld})`, 'This extension is heavily abused by phishing kits.')
  const brandInSub = BRANDS.find(b => host.includes(b) && !host.startsWith(b + '.') && !host.includes('.' + b + '.'))
  if (brandInSub) add(30, `Brand name in domain (“${brandInSub}”)`, 'The brand appears, but not as the actual registered domain.')
  if (full.includes('@')) add(25, '@ symbol in URL', 'Everything before @ is ignored by the browser — a classic disguise.')
  if (url.protocol === 'http:') add(10, 'No HTTPS', 'The connection is not encrypted.')
  if (/\d{4,}/.test(host)) add(8, 'Long number string', 'Random digit runs suggest an auto-generated domain.')
  if (['login','verify','secure','account','update','confirm','signin','wallet'].some(w => full.includes(w)) && score > 0)
    add(12, 'Urgency keywords', 'Words like “verify” and “secure” pressure you to act fast.')
  if (raw.length > 90) add(8, 'Very long URL', 'Length is used to push the real destination off-screen.')
  if (!signals.length) signals.push({ points:0, label:'No shape red flags', detail:'Nothing suspicious in the URL structure itself.' })
  score = Math.min(100, score)
  const verdict = score >= 50 ? 'Likely phishing' : score >= 25 ? 'Suspicious' : 'Looks clean'
  return { score, verdict, signals, host }
}

export default function UrlChecker() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const check = e => {
    e.preventDefault()
    const r = analyseUrl(input.trim())
    if (!r) { setError('That does not look like a valid URL.'); setResult(null); return }
    setError(''); setResult(r)
  }
  const colour = !result ? '' : result.score >= 50 ? 'text-red-400' : result.score >= 25 ? 'text-amber-400' : 'text-emerald-400'
  const barColour = !result ? '' : result.score >= 50 ? 'bg-red-500' : result.score >= 25 ? 'bg-amber-400' : 'bg-emerald-400'
  return (
    <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 sm:p-8 backdrop-blur">
      <h3 className="text-2xl font-bold">Try the URL checker</h3>
      <p className="text-slate-400 mt-2 leading-relaxed">
        Instant preview based on <strong className="text-slate-200">URL shape rules</strong> — the same
        family of signals the model learns from. This preview is <strong className="text-amber-300">not</strong> the
        trained SVM itself; the real model scores 181 features per site.
      </p>
      <form onSubmit={check} className="flex flex-col sm:flex-row gap-3 mt-6">
        <input value={input} onChange={e => setInput(e.target.value)} required
          placeholder="Paste a URL, e.g. paypal-secure-login.xyz/verify"
          className="flex-1 min-w-0 bg-black/40 border border-white/15 rounded-full px-5 py-3.5 font-medium outline-none focus:border-cyan-400 placeholder:text-slate-500" />
        <button className="bg-cyan-400 text-black font-bold px-8 py-3.5 rounded-full hover:bg-white transition shrink-0">Analyse</button>
      </form>
      <div className="flex flex-wrap gap-2 mt-4">
        {['https://www.google.com','http://paypal-secure-login-verify.xyz/account','http://192.168.10.4/login'].map(u => (
          <button key={u} onClick={() => { setInput(u); setResult(analyseUrl(u)); setError('') }}
            className="text-xs font-semibold bg-white/5 border border-white/10 rounded-full px-3 py-1.5 hover:border-cyan-400 transition break-all text-left">{u}</button>))}
      </div>
      {error && <p className="text-red-400 font-semibold mt-4">{error}</p>}
      {result && (
        <div className="mt-7 reveal" key={result.host + result.score}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <p className={`text-3xl font-bold ${colour}`}>{result.verdict}</p>
            <p className="font-bold text-slate-300">Risk score: {result.score}/100</p>
          </div>
          <div className="h-3 bg-white/10 rounded-full mt-3 overflow-hidden">
            <div className={`bar h-full rounded-full ${barColour}`} style={{ width: `${Math.max(4, result.score)}%` }} />
          </div>
          <ul className="mt-5 space-y-2.5">
            {result.signals.map(s => (
              <li key={s.label} className="flex gap-3 bg-black/30 border border-white/5 rounded-2xl px-4 py-3">
                <span className={`font-bold shrink-0 ${s.points ? 'text-amber-300' : 'text-emerald-400'}`}>
                  {s.points ? `+${s.points}` : '✓'}</span>
                <span><strong className="text-slate-100">{s.label}.</strong>{' '}
                  <span className="text-slate-400">{s.detail}</span></span>
              </li>))}
          </ul>
        </div>)}
    </div>
  )
}
