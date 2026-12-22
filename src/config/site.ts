export const site = {
  name: "Bad Habits & Co.",
  banner: "Demo showroom · No orders or payments",
  heading: "Bad habits.",
  tagline: "For the fine art of staying in.",
  description: "Excellent distractions for the fine art of staying in.",
  locale: "en-US",
  currency: "USD",
  optionCopy: {
    "ledger-8ft-slate-pool-table": {label:"Felt", line:"Choose the color you’ll be blaming for that last shot."},
    "velvet-row-recliner-pair": {label:"Upholstery", line:"Two front-row seats. One very short walk to the fridge."},
    "hushmere-turntable": {label:"Finish", line:"Pick a finish. Then spend forty minutes picking the first record."},
    "night-script-neon-sign": {label:"Color", line:"The house lights are down. You’re on."},
  } as Record<string,{label:string;line:string}>,
  navigation: [
    { label: "Build My Space", href: "/build-my-space" },
    { label: "The Emporium", href: "/shop" },
    { label: "Rooms", href: "/rooms" },
    { label: "Collections", href: "/collections" },
    { label: "Compare", href: "/compare" },
    { label: "Gift finder", href: "/gift-finder" },
  ],
} as const;
