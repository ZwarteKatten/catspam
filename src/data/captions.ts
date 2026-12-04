import type { CaptionVibe, Vibe } from "../types";

const POOLS: Record<Vibe, string[]> = {
  soft: [
    "slow morning. no plans. stay a while.",
    "just me, the sheets, and bad decisions.",
    "come back to bed.",
    "left the window open again.",
    "soft light, softer intentions.",
    "nothing to do today. stay.",
    "coffee first. then whatever you want.",
    "you said you'd behave. you lied.",
    "sunday service.",
    "tell me you're still in bed.",
  ],
  bold: [
    "red room. no rules.",
    "you've been thinking about this all day.",
    "don't make me ask twice.",
    "the dress is new. the attitude isn't.",
    "come here.",
    "i know what you want.",
    "less talking.",
    "you're not ready for this set.",
    "say please.",
    "one more look.",
  ],
  glam: [
    "city lights and bad decisions.",
    "golden hour. silver dress. no apologies.",
    "the rooftop is mine tonight.",
    "new set, same trouble.",
    "dressed for the occasion. overdressed for the rest.",
    "the view from here.",
    "classy until the elevator doors close.",
    "lit from behind, just how you like it.",
    "no filter needed. none allowed.",
    "five stars. no notes.",
  ],
  playful: [
    "wish you were here.",
    "pool day. bring sunscreen.",
    "road trip. no itinerary.",
    "i packed nothing. you'll see.",
    "sunburnt and unbothered.",
    "found this little spot.",
    "come get in the water.",
    "the hat stays on.",
    "out of office.",
    "sandy, salty, slightly unhinged.",
  ],
};

const NEUTRAL = [
  "new set. no context.",
  "just posted this one.",
  "you asked. i listened.",
  "more where this came from.",
  "tap to unwrap.",
  "made this one for you.",
  "still thinking about it.",
  "no caption needed.",
];

const KEYWORDS: Record<Vibe, string[]> = {
  soft: ["bed", "morning", "slow", "soft", "stay", "coffee", "sheets", "sunday", "quiet", "close"],
  bold: ["red", "rules", "want", "please", "ask", "come", "dare", "bad", "say", "yes"],
  glam: ["city", "lights", "golden", "dress", "rooftop", "view", "classy", "stars", "night", "hotel"],
  playful: ["pool", "trip", "sun", "beach", "water", "hat", "office", "unhinged", "sandy", "road"],
};

function shuffle<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function captionsForVibe(vibe: Vibe, count: number): string[] {
  return shuffle(POOLS[vibe]).slice(0, count);
}

export function neutralCaption(): string {
  return NEUTRAL[Math.floor(Math.random() * NEUTRAL.length)];
}

export function captionVibe(text: string): CaptionVibe {
  const lower = ` ${text.toLowerCase()} `;
  let best: Vibe | null = null;
  let bestScore = 0;
  for (const vibe of Object.keys(KEYWORDS) as Vibe[]) {
    let score = 0;
    for (const word of KEYWORDS[vibe]) {
      if (lower.includes(` ${word}`) || lower.includes(`${word} `)) score += 1;
    }
    if (score > bestScore) {
      best = vibe;
      bestScore = score;
    }
  }
  return bestScore > 0 && best ? best : "neutral";
}
