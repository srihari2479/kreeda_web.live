export const plans = [
  {
    name: "Basic",
    price: "Free",
    action: { label: "Start playing free", href: "/contact/?topic=play" },
    featured: false,
    features: ["Matches and teams", "Digital scoring", "Basic tournaments", "Player profiles", "Live score sharing"],
  },
  {
    name: "Pro",
    price: "Subscription",
    action: { label: "Join the Pro list", href: "/contact/?topic=pro" },
    featured: true,
    features: ["Everything in Basic", "AI match analysis", "Video highlights", "Advanced reports", "More storage", "Ad-free"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    action: { label: "Request a demo", href: "/contact/?topic=enterprise" },
    featured: false,
    features: ["Full event CRM", "Organization workspace", "Custom portals", "Ticketing and payments", "Event delivery services"],
  },
] as const;
