import {
  Boxes, Building2, CalendarDays, ChartColumn, Check, Coins, FileText, Handshake, Layers, Lock, MapPin,
  Megaphone, MessageSquare, Mic, Network, PencilLine, Radio, Shield, Shirt, Sparkles, Store, Ticket,
  TrendingUp, Trophy, Truck, User, Users, Video, Flag, type LucideIcon,
} from "lucide-react";

/** Content files refer to icons by these names, so they stay plain data. */
const icons = {
  boxes: Boxes, building: Building2, calendar: CalendarDays, chart: ChartColumn, check: Check, coins: Coins,
  file: FileText, handshake: Handshake, layers: Layers, lock: Lock, pin: MapPin, megaphone: Megaphone,
  message: MessageSquare, mic: Mic, network: Network, pencil: PencilLine, radio: Radio, shield: Shield,
  shirt: Shirt, sparkles: Sparkles, store: Store, ticket: Ticket, trend: TrendingUp, trophy: Trophy,
  truck: Truck, user: User, users: Users, video: Video, whistle: Flag,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Glyph = icons[name];
  return <Glyph aria-hidden className={className} strokeWidth={1.8} />;
}
