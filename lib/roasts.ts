export type Roast = {
  id: string;
  text: string;
};

const ROASTS: Roast[] = [
  { id: "short", text: "That password is so short it needs a booster seat." },
  { id: "common", text: "Using 'password'? Bold strategy, Cotton." },
  { id: "sequential", text: "123456? Did you also name your Wi‑Fi 'internet'?" },
  { id: "keyboard", text: "QWERTY? Your keyboard called. It wants its dignity back." },
  { id: "lowercase", text: "No caps, no spice. It's giving plain toast." },
  { id: "numeric", text: "All numbers? That’s a PIN pretending to be a password." },
  { id: "repeat", text: "Repeating characters? Hackers love patterns. Keep feeding them." },
  { id: "leet", text: "L33t speak in 2025? Vintage. Also weak." },
  { id: "date", text: "Birthdays aren’t secrets. Facebook says hi." },
  { id: "weak", text: "I’ve seen CAPTCHA answers tougher than that." },
  { id: "ok", text: "Not the worst… but also not making any hackers sweat." },
  { id: "strong", text: "Now that’s a fortress. Even your future self won’t remember it." },
  { id: "random", text: "Spicy! But is it unique everywhere? Don’t reuse it, chief." },
];

const COMMON_PATTERNS = [
  /password/i,
  /letmein/i,
  /admin/i,
  /welcome/i,
  /iloveyou/i,
  /monkey/i,
  /dragon/i,
];

export function pickRoastFor(password: string): Roast {
  const pwd = password || "";
  const normalized = pwd.trim();

  if (normalized.length === 0) return { id: "weak", text: "Type something first, ghost typer." };
  if (normalized.length < 8) return ROASTS.find(r => r.id === "short")!;
  if (COMMON_PATTERNS.some((re) => re.test(normalized))) return ROASTS.find(r => r.id === "common")!;
  if (/^(?:1234|0123|1111|0000|123456|654321|123123)$/i.test(normalized) || /1234|0123|4321/.test(normalized)) {
    return ROASTS.find(r => r.id === "sequential")!;
  }
  if (/qwerty|asdf|zxcv/i.test(normalized)) return ROASTS.find(r => r.id === "keyboard")!;
  if (/^[a-z]+$/.test(normalized)) return ROASTS.find(r => r.id === "lowercase")!;
  if (/^[0-9]+$/.test(normalized)) return ROASTS.find(r => r.id === "numeric")!;
  if (/(.)\1{2,}/.test(normalized)) return ROASTS.find(r => r.id === "repeat")!;
  if (/[a4@]+|[e3]+|[i1!]+|[o0]+|[s5$]+/i.test(normalized) && normalized.length < 12) return ROASTS.find(r => r.id === "leet")!;
  if (/^(19|20)\d{2}[-/ ]?(0[1-9]|1[0-2])[-/ ]?(0[1-9]|[12]\d|3[01])$/.test(normalized) || /\b(19|20)\d{2}\b/.test(normalized)) {
    return ROASTS.find(r => r.id === "date")!;
  }

  // Very naive strength gauge
  const score = [
    /[a-z]/.test(normalized),
    /[A-Z]/.test(normalized),
    /\d/.test(normalized),
    /[^\w]/.test(normalized),
    normalized.length >= 12,
  ].filter(Boolean).length;

  if (score >= 4) return ROASTS.find(r => r.id === "strong")!;
  if (score === 3) return ROASTS.find(r => r.id === "ok")!;
  return ROASTS.find(r => r.id === "weak")!;
}

export function randomRoast(): Roast {
  const pool = ROASTS.filter(r => r.id !== "strong");
  return pool[Math.floor(Math.random() * pool.length)];
}

export const ROAST_LIST = ROASTS;


