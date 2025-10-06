export function estimateStrengthBits(password: string): number {
  if (!password) return 0;
  let charset = 0;
  if (/[a-z]/.test(password)) charset += 26;
  if (/[A-Z]/.test(password)) charset += 26;
  if (/\d/.test(password)) charset += 10;
  if (/[^A-Za-z0-9]/.test(password)) charset += 33; // rough non-alnum set
  if (charset === 0) return 0;
  const bits = Math.log2(charset) * password.length;
  return Math.round(bits);
}

export function generateStrongPassword(length = 16): string {
  const lowers = "abcdefghijklmnopqrstuvwxyz";
  const uppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{};:,.<>?";
  const all = lowers + uppers + digits + symbols;

  const result: string[] = [];
  // ensure character class coverage
  result.push(randomChar(lowers));
  result.push(randomChar(uppers));
  result.push(randomChar(digits));
  result.push(randomChar(symbols));

  for (let i = result.length; i < length; i++) {
    result.push(randomChar(all));
  }
  // Fisher–Yates shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result.join("");
}

export type Theme =
  | "fantasy"
  | "cyberpunk"
  | "pirate"
  | "space"
  | "food"
  | "memes";

const themeWords: Record<Theme, string[]> = {
  fantasy: ["dragon", "wizard", "rune", "ember", "myth", "griffin"],
  cyberpunk: ["neon", "synth", "matrix", "proxy", "glitch", "cypher"],
  pirate: ["rum", "kraken", "booty", "anchor", "parrot", "plank"],
  space: ["nova", "quasar", "orbit", "photon", "comet", "rocket"],
  food: ["taco", "ramen", "scone", "waffle", "kimchi", "garlic"],
  memes: ["yeet", "sus", "blorbo", "vibe", "rizz", "pog"],
};

export function generateThemedPassword(theme: Theme = "cyberpunk"): string {
  const words = themeWords[theme];
  const pick = () => words[secureRandomIndex(words.length)];
  const spice = () => "!@#$%^&*"[secureRandomIndex(8)];
  const num = () => (10 + secureRandomIndex(89)).toString();
  // format: WordWordNum! with some random caps
  const w1 = capitalizeMaybe(pick());
  const w2 = capitalizeMaybe(pick());
  return `${w1}${w2}${num()}${spice()}`;
}

export function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  return Promise.resolve();
}

function randomChar(pool: string): string {
  const idx = secureRandomIndex(pool.length);
  return pool[idx];
}

function secureRandomIndex(maxExclusive: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % maxExclusive;
}

function capitalizeMaybe(word: string): string {
  if (secureRandomIndex(2) === 0) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}


