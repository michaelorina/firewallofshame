## Firewall of Shame

A playful, professional password coach. Enter a password, get a witty roast based on patterns or randomness, and instantly generate stronger or themed passwords — all fully client‑side.

![Screenshot placeholder](public/window.png)

### Highlights
- Fully client‑side — no API calls, no data leaves your browser
- Pattern‑aware roasts or randomized quips from a local list
- Generate strong passwords or themed passwords; one‑click copy
- Smooth Framer Motion animations; green glassmorphic UI
- Responsive layout; respects system light/dark theme

### Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS (v4)
- shadcn/ui primitives (button, input, card)
- Framer Motion

---

## Getting Started

Install deps (if needed) and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Build

```bash
npm run build
npm run start
```

### Deploy (Vercel)
1. Push to GitHub
2. Import the repo at https://vercel.com/new
3. Use default Next.js settings. No server dependencies are required.

---

## Usage
1. Type a password and click “Roast Me”
2. Read the roast and entropy indicator
3. Click “Strong Password” or choose a theme and “Themed Password”
4. Use “Copy” to copy the generated password

---

## Project Structure

```
app/
  page.tsx        # Landing with Roast & Generate card
  layout.tsx      # Global layout + background
  globals.css     # Tailwind v4 + theme tokens
components/
  PasswordInput.tsx
  RoastDisplay.tsx
  GenerateButtons.tsx
  CopyButton.tsx
components/ui/    # shadcn/ui primitives
lib/
  roasts.ts       # roast list + selection logic
  passwordUtils.ts# strength estimate + generators + copy helper
```

---

