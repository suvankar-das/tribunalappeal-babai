# PWA Setup Guide — ট্রাইব্যুনাল অ্যাপিল

## কী কী পরিবর্তন হয়েছে

### নতুন ফাইল
- `client/public/manifest.json` — PWA manifest (app name, icons, theme)
- `client/public/sw.js` — Service Worker (offline support + caching)
- `client/public/icon-192.png` — App icon (192×192)
- `client/public/icon-512.png` — App icon (512×512)

### পরিবর্তিত ফাইল
- `client/public/index.html` — PWA meta tags + install banner যোগ হয়েছে
- `client/src/App.css` — সম্পূর্ণ mobile-first CSS
- `client/src/components/TribunalAppealForm.jsx` — Tab-based mobile UI

## চালানোর পদ্ধতি (আগের মতোই)

```bash
# Root folder থেকে:
npm install
npm run install:all
npm run dev
```

## মোবাইলে PWA ইনস্টল করবেন কীভাবে

### Android (Chrome)
1. Chrome এ `http://your-server-ip:3000` খুলুন
2. নিচে "ইনস্টল করুন" banner দেখা যাবে → ট্যাপ করুন
3. অথবা Chrome menu (⋮) → "Add to Home screen"

### iOS (Safari)
1. Safari এ খুলুন
2. Share button (□↑) → "Add to Home Screen"
3. "যোগ করুন" ট্যাপ করুন

## Production Deploy (LAN/Local Server)

```bash
cd client
npm run build
cd ../server
# .env তে CORS origin সেট করুন
npm start
```

## আইকন কাস্টমাইজ করতে চাইলে
https://favicon.io/favicon-generator/ এ গিয়ে নিজের আইকন বানিয়ে 
`icon-192.png` ও `icon-512.png` replace করুন।
