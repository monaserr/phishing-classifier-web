# Phishing Classifier

Project site for an ML phishing-website classifier, with an interactive URL
checker.

**Real model results** (from the project notebook): SVM on the combined feature
set — 81 scaled numeric + 100 URL-text = 181 features — over 11,255 websites.
F1 96.69% cross-validation, 96.46% on the held-out test set, with 33 false
positives and 45 false negatives.

**Honest framing:** the in-browser checker is a rule-based preview of URL shape
(IP hosts, punycode, brand impersonation, risky TLDs, …). It is *not* the
trained SVM and does not reproduce its scores — it demonstrates the family of
signals the model learns from.

Built by Mohamed Nasser (GitHub: monaserr) as part of a university ML team project.

## Stack
React 18 + Vite 5 + Tailwind CSS 3. Photos from Unsplash, downloaded locally
into `public/images/` (see `public/images/CREDITS.md`) — no hotlinks.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build   # output in dist/, base './'
```
