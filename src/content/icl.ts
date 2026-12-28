export const iclSite = "https://www.iclt10.in";

export const teams = [
  { id: "vizag", name: "Vizag Strikers", state: "Andhra" },
  { id: "deccan", name: "Deccan Capitals", state: "Telangana" },
  { id: "amarawathi", name: "Amarawathi Titans", state: "Andhra" },
  { id: "warangal", name: "Warangal Panthers", state: "Telangana" },
  { id: "rayalaseema", name: "Rayalaseema Rangers", state: "Andhra" },
  { id: "nizamabad", name: "Nizamabad Lions", state: "Telangana" },
  { id: "godavari", name: "Godavari Kings", state: "Andhra" },
  { id: "mahabubnagar", name: "Mahabubnagar Royals", state: "Telangana" },
] as const;

export const states = ["Andhra", "Telangana"] as const;

export type TeamId = (typeof teams)[number]["id"];

export const dates = [
  { name: "Registrations open", when: "10 Jan 2027" },
  { name: "Trials", when: "15 to 28 Feb" },
  { name: "Player auction", when: "5 Mar" },
  { name: "Matches", when: "15 to 25 Mar" },
] as const;

export const snapshot = [
  { value: "8", label: "Teams" },
  { value: "31", label: "Matches" },
  { value: "120+", label: "Players" },
  { value: "₹1 Cr", label: "Prize pool" },
] as const;
