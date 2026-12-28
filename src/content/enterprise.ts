export const crmModules = [
  ["Organization", "building"], ["Committees", "network"], ["Tournament", "trophy"], ["Players", "users"],
  ["Franchises", "shield"], ["Umpires", "whistle"], ["Venues", "pin"], ["Vendors", "store"],
  ["Sponsors", "handshake"], ["Brand partners", "shirt"], ["Media", "mic"], ["Production", "video"],
  ["Streaming", "radio"], ["Security", "lock"], ["Ticketing", "ticket"], ["Finance", "coins"],
  ["Marketing", "megaphone"], ["Logistics", "truck"], ["Inventory", "boxes"], ["Communication", "message"],
  ["Tasks", "check"], ["Documents", "file"], ["Reports", "chart"],
] as const;

export const commandStats = [
  { label: "Teams", value: "8" },
  { label: "Players", value: "120" },
  { label: "Matches", value: "31" },
  { label: "Days", value: "10" },
] as const;

export const commandTasks = [
  { dept: "Ticketing", done: 82 },
  { dept: "Media", done: 64 },
  { dept: "Logistics", done: 47 },
  { dept: "Sponsors", done: 71 },
] as const;

export const services = [
  ["Technology partner", "layers"], ["Scoring partner", "pencil"], ["Streaming partner", "radio"],
  ["CRM partner", "network"], ["Tournament technology", "trophy"], ["Full service", "sparkles"],
] as const;
