export const shuffle = (names: string[]): string[] => {
  const out = [...names];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

// Derangement: nobody draws themselves. Retry until valid.
export function assign(names: string[]): Map<string, string> {
  if (names.length < 2) throw new Error("Need at least 2 participants");
  for (let attempt = 0; attempt < 100; attempt++) {
    const shuffled = shuffle(names);
    const ok = names.every((n, i) => shuffled[i] !== n);
    if (ok) {
      const m = new Map<string, string>();
      names.forEach((n, i) => m.set(n, shuffled[i]));
      return m;
    }
  }
  throw new Error("Could not build a valid draw");
}

// "Encrypted" payload: not real crypto, just obfuscation so the assignment
// isn't plainly visible in the URL.
const b64 = (s: string): string => btoa(unescape(encodeURIComponent(s)));
const unb64 = (s: string): string => decodeURIComponent(escape(atob(s)));

export const encodeToken = (giver: string, receiver: string): string => {
  const payload = JSON.stringify({ g: giver, r: receiver });
  return b64(payload).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

export const decodeToken = (token: string): { g: string; r: string } => {
  let b = token.replace(/-/g, "+").replace(/_/g, "/");
  while (b.length % 4) b += "=";
  const parsed = JSON.parse(unb64(b));
  if (typeof parsed.g !== "string" || typeof parsed.r !== "string") {
    throw new Error("Invalid token");
  }
  return parsed;
};
