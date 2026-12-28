/**
 * The product tour, by scroll position in the pinned track (0 to 1).
 * `frame` is a real app screen in public/app. Things in flight (Story.tsx) land when their step starts.
 */
export const STEPS = [
  { at: 0, frame: "hub" },
  { at: 0.05, frame: "voice-0" },
  { at: 0.095, frame: "voice-1" }, // chai lands
  { at: 0.135, frame: "voice-2" },
  { at: 0.175, frame: "voice-3" }, // groceries land
  { at: 0.215, frame: "voice-4" },
  { at: 0.31, frame: "bill-1" }, // the paper bill lands
  { at: 0.345, frame: "bill-2" },
  { at: 0.385, frame: "bill-3" },
  { at: 0.435, frame: "ask-1" },
  { at: 0.48, frame: "ask-2" },
  { at: 0.56, frame: "move-2" },
  { at: 0.605, frame: "move-3" },
  { at: 0.655, frame: "move-4" }, // the coin lands
  { at: 0.715, frame: "plan-1" },
  { at: 0.765, frame: "plan-3" },
  { at: 0.84, frame: "home" },
  { at: 0.91, frame: "sms" }, // the bank SMS lands
] as const;

export const BEATS = [
  { from: 0.04, title: "Say it. It's sorted.", body: "Talk the way you do, in Hindi, Tamil, English and more. AlloCat AI picks out each spend and where it belongs." },
  { from: 0.25, title: "Snap the bill. Skip the typing.", body: "It reads every line and splits one bill across your budget. Bank statements too." },
  { from: 0.425, title: "Ask before you spend.", body: "The answer comes from your own budget, down to the rupee." },
  { from: 0.545, title: "Tell it what to change.", body: "You see the change first. Nothing moves until you tap Apply." },
  { from: 0.705, title: "Let it plan your month.", body: "It asks a few questions about your money, then shows you a plan." },
  { from: 0.83, title: "Bank SMS? Already in.", body: "UPI and card spends show up by themselves. Free, on Android." },
];

/** Where scrolling comes to rest: each caption's last screen, so its whole story has played. The first is the opening line. */
export const STOPS = [0.07, 0.232, 0.405, 0.515, 0.68, 0.8, 0.95];

/** Index of the last entry whose start has been reached; -1 before the first. */
export const reached = (starts: number[], p: number) => starts.reduce((found, at, i) => (p >= at ? i : found), -1);
