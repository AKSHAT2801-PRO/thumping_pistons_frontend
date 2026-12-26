# Thumping Pistons website

React + Vite. Koi database ya login nahi hai, isliye kisi bhi free host par chal jaayegi.

## Chalana

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # taiyaar site "dist" folder mein
```

Node 20.19 ya usse naya chahiye.

## Content badalna: `src/data/data.js`

Saari bikes, comparisons aur links isi ek file mein hain.

- **Nayi bike:** `BIKES` mein koi block copy karo, naya `id` do, values badlo. Value pata nahi ho to `null` likho, site par "Not confirmed" dikhega.
- **Naya comparison:** `COMPARISONS` mein sabse upar block jodo. `a` aur `b` bike ke `id` hain. `youtube` mein /shorts/ ke baad ka code, `instagram` mein /reel/ ke baad ka code.
- **Price update:** bike ka `price` / `onRoad` badlo, aur `SITE.numbersChecked` mein mahina.
- **RTX 300 vs V-Strom SX** pehle se bhara hai par chhupa hai. Reel post hone par dono links aur date daalo, phir `published: true` karo.

## Bike ki photo lagana

Photo ko `src/assets/bikes/` mein bike ke `id` naam se rakho, jaise `guerrilla-450.png`. Drawing ki jagah photo apne aap aa jaayegi. Transparent PNG, daayein (right) taraf muh wali sabse achhi lagegi.

## Host karna

- **Vercel / Netlify:** repo connect karo. Build command `npm run build`, output folder `dist`. Page links ke liye `vercel.json` aur `public/_redirects` pehle se hain.
- **GitHub Pages:** `vite.config.js` mein `base: '/repo-name/'` karo, aur build ke baad `dist/index.html` ki copy `dist/404.html` naam se rakho.

## Kaunsi cheez kahan hai

| Folder | Kya hai |
|---|---|
| `src/data` | Saara content, aur use dikhane ke formulas (`helpers.js`) |
| `src/pages` | Home, Compare, Bikes, Bike detail, About |
| `src/components` | Logo reveal, bike drawings, cards, compare tool, menu |
| `src/components/Frozen.jsx` | Locked button (Shop, 1 v more, Write your experience) |
| `src/styles/base.css` | Colours (dark aur light), font, glass |
| `src/assets/fonts` | Thumping Tachometer Regular aur Bold |
| `public/thumping-pistons-logo.svg` | Logo ka vector version |
