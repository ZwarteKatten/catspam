export interface EventDef {
  title: string;
  text: string;
  cashMult: number;
  fanPct: number;
  hype: number;
}

/** Things that can happen right after a post. Roughly 15% of posts trigger one. */
export const EVENTS: EventDef[] = [
  {
    title: "You're on the front page",
    text: "The algorithm picked you up. Your phone will not stop buzzing.",
    cashMult: 0,
    fanPct: 0.03,
    hype: 6,
  },
  {
    title: "Whale alert",
    text: "One fan bought the entire archive. Twice. Then tipped you about it.",
    cashMult: 1.6,
    fanPct: 0.004,
    hype: 4,
  },
  {
    title: "The camera died",
    text: "Lens error. Card corrupted. The vibe is ruined for today.",
    cashMult: 0,
    fanPct: 0,
    hype: -18,
  },
  {
    title: "Brand deal",
    text: "A lingerie label paid for a sponsored set. You said yes for the money.",
    cashMult: 2.2,
    fanPct: 0.006,
    hype: 3,
  },
  {
    title: "Explore page",
    text: "You do not know why. You will not question it. Say thank you.",
    cashMult: 0.4,
    fanPct: 0.07,
    hype: 8,
  },
  {
    title: "Hate thread",
    text: "Someone made a 40-minute video about your page. Any press is press.",
    cashMult: 0,
    fanPct: 0.012,
    hype: -10,
  },
  {
    title: "Tax bill",
    text: "Your accountant calls. You owe more than you thought. Welcome to success.",
    cashMult: -0.5,
    fanPct: 0,
    hype: -2,
  },
];
