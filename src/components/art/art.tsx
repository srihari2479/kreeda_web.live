/**
 * Cricket data graphics, coded in SVG so text stays sharp and selectable layouts scale to any card.
 * Figures are sample data. Drawn on a 300x400 (3:4) canvas with a transparent background.
 */
const NAVY = "#061b50";
const BLUE = "#2f6fe4";
const ORANGE = "#ff6a13";
const RED = "#e5231b";
const TRACK = "#e4eaf6";
const MUTED = "#54607d";

function Frame({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 300 400" role="img" aria-label={label} className="h-full w-full select-none">
      <text x="24" y="44" fontSize="22" fontWeight="700" letterSpacing="-0.4" fill={NAVY}>{title}</text>
      <rect x="24" y="60" width="252" height="1.5" fill={TRACK} />
      {children}
    </svg>
  );
}

const ballFill = (ball: string) => (ball === "W" ? RED : ball === "4" || ball === "6" ? ORANGE : TRACK);

function Score() {
  return (
    <Frame title="Live score" label="Live score: 86 for 2 after 6.3 overs">
      <circle cx="269" cy="36" r="6" fill={RED} className="animate-pulse" />
      <text x="150" y="164" textAnchor="middle" fontSize="96" fontWeight="800" letterSpacing="-3" fill={NAVY}>
        86<tspan fill={ORANGE}>/2</tspan>
      </text>
      <text x="150" y="210" textAnchor="middle" fontSize="19" fontWeight="600" fill={MUTED}>6.3 overs</text>
      {["1", "4", "0", "6", "W", "2"].map((ball, i) => (
        <g key={i} transform={`translate(${42 + i * 43.2} 254)`}>
          <circle r="18" fill={ballFill(ball)} />
          <text y="5.5" textAnchor="middle" fontSize="15" fontWeight="700" fill={ballFill(ball) === TRACK ? NAVY : "#fff"}>{ball}</text>
        </g>
      ))}
      <rect x="24" y="310" width="252" height="8" rx="4" fill={TRACK} />
      <rect x="24" y="310" width="164" height="8" rx="4" fill={BLUE} />
      <text x="24" y="356" fontSize="16" fill={MUTED}>Run rate</text>
      <text x="276" y="356" textAnchor="end" fontSize="20" fontWeight="800" fill={NAVY}>13.2</text>
    </Frame>
  );
}

function Wagon() {
  const shots = [[0, -108, 1], [72, -76, 1], [103, -18, 0], [96, 54, 1], [0, 108, 0], [-68, 80, 0], [-104, 22, 1], [-92, -34, 0], [-66, -82, 0]];
  return (
    <Frame title="Wagon wheel" label="Wagon wheel of scoring shots around the ground">
      <circle cx="150" cy="206" r="120" fill="#1f9d63" opacity=".11" />
      <circle cx="150" cy="206" r="120" fill="none" stroke={NAVY} strokeOpacity=".14" />
      <circle cx="150" cy="206" r="70" fill="none" stroke={NAVY} strokeOpacity=".2" strokeDasharray="3 6" />
      <rect x="139" y="172" width="22" height="70" rx="3" fill="#e8c48a" opacity=".55" />
      {shots.map(([x, y, boundary], i) => (
        <g key={i}>
          <line x1="150" y1="206" x2={150 + x} y2={206 + y} stroke={boundary ? ORANGE : BLUE} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={150 + x} cy={206 + y} r="4.5" fill={boundary ? ORANGE : BLUE} />
        </g>
      ))}
      <circle cx="150" cy="206" r="7" fill={NAVY} />
      <circle cx="44" cy="362" r="6" fill={ORANGE} />
      <text x="58" y="367" fontSize="14" fill={MUTED}>Boundary</text>
      <circle cx="176" cy="362" r="6" fill={BLUE} />
      <text x="190" y="367" fontSize="14" fill={MUTED}>Other shot</text>
    </Frame>
  );
}

function Pitch() {
  const dots = [[132, 216], [163, 206], [180, 232], [118, 238], [148, 236], [170, 256], [128, 260], [152, 266], [190, 278], [112, 282], [142, 286], [164, 294], [130, 310], [176, 314], [156, 222]];
  return (
    <Frame title="Pitch map" label="Pitch map showing where deliveries landed">
      <path d="M100 118h100l64 254H36z" fill="#e8c48a" opacity=".34" />
      <path d="M92 150h116M60 338h180" stroke={NAVY} strokeOpacity=".16" strokeWidth="1.5" />
      <path d="M78 206h144M66 254h168" stroke={NAVY} strokeOpacity=".14" strokeDasharray="4 5" />
      {[138, 150, 162].map((x) => <rect key={x} x={x - 1.75} y="88" width="3.5" height="52" rx="1.75" fill={NAVY} />)}
      <rect x="135" y="86" width="30" height="3" rx="1.5" fill={ORANGE} />
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i % 2 ? BLUE : ORANGE} stroke="#fff" strokeWidth="2" />)}
    </Frame>
  );
}

function Worm() {
  const x = (over: number) => 52 + over * 24.5;
  const y = (runs: number) => 322 - runs * 2.2;
  const teamA = [7, 22, 32, 41, 49, 57, 65, 73, 81, 87];
  const teamB = [4, 15, 23, 30, 36, 43, 50, 57, 64, 70];
  const line = (runs: number[]) => runs.map((r, i) => `${x(i)},${y(r)}`).join(" ");
  return (
    <Frame title="Run worm" label="Line chart comparing the runs of two teams over 10 overs">
      <circle cx="30" cy="84" r="5" fill={ORANGE} />
      <text x="42" y="89" fontSize="14" fill={MUTED}>Team A</text>
      <circle cx="118" cy="84" r="5" fill={BLUE} />
      <text x="130" y="89" fontSize="14" fill={MUTED}>Team B</text>
      {[0, 25, 50, 75, 100].map((r) => (
        <g key={r}>
          <line x1="50" x2="276" y1={y(r)} y2={y(r)} stroke={TRACK} />
          <text x="40" y={y(r) + 4} textAnchor="end" fontSize="11" fill={MUTED}>{r}</text>
        </g>
      ))}
      <polygon points={`${x(0)},${y(0)} ${line(teamA)} ${x(9)},${y(0)}`} fill={ORANGE} opacity=".1" />
      <polyline points={line(teamA)} fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="round" />
      <polyline points={line(teamB)} fill="none" stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
      <circle cx={x(6)} cy={y(65)} r="7" fill="#fff" stroke={RED} strokeWidth="3.5" />
      {teamA.map((_, i) => <text key={i} x={x(i)} y="342" textAnchor="middle" fontSize="11" fill={MUTED}>{i + 1}</text>)}
      <text x="163" y="372" textAnchor="middle" fontSize="13" fill={MUTED}>Overs</text>
    </Frame>
  );
}

function Table() {
  const rows = [["A", 12], ["B", 10], ["C", 8], ["D", 6], ["E", 4]] as const;
  const badges = [ORANGE, BLUE, "#0f8f9d", "#6b7cf0", NAVY];
  return (
    <Frame title="Points table" label="Points table ranking five teams">
      {rows.map(([team, points], i) => (
        <g key={team} transform={`translate(20 ${80 + i * 58})`}>
          <rect width="260" height="48" rx="12" fill={i === 0 ? "#fff0e6" : "#f3f5fa"} />
          <circle cx="28" cy="24" r="13" fill={badges[i]} />
          <text x="28" y="29" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{team}</text>
          <text x="54" y="30" fontSize="17" fontWeight="600" fill={NAVY}>Team {team}</text>
          <text x="240" y="31" textAnchor="end" fontSize="20" fontWeight="800" fill={NAVY}>{points}</text>
        </g>
      ))}
    </Frame>
  );
}

function Ring() {
  return (
    <Frame title="Win probability" label="Ring chart showing an estimated 68 percent win probability">
      <circle cx="150" cy="214" r="98" fill="none" stroke={TRACK} strokeWidth="26" />
      <circle cx="150" cy="214" r="98" fill="none" stroke={ORANGE} strokeWidth="26" pathLength="100" strokeDasharray="68 100" transform="rotate(-90 150 214)" />
      <text x="150" y="228" textAnchor="middle" fontSize="54" fontWeight="800" letterSpacing="-1.5" fill={NAVY}>68%</text>
      <text x="150" y="360" textAnchor="middle" fontSize="15" fill={MUTED}>Estimate</text>
    </Frame>
  );
}

function Live() {
  return (
    <Frame title="Ball tracking" label="Ball trajectory drawn over a pitch">
      <ellipse cx="150" cy="276" rx="126" ry="86" fill="#1f9d63" opacity=".12" />
      <path d="M132 214h36l20 124h-76z" fill="#e8c48a" opacity=".55" />
      <path d="M52 312Q142 60 248 150" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 12" />
      <circle cx="248" cy="150" r="14" fill={RED} />
      <path d="M239 141q10 9 17 19" stroke="#fff" strokeWidth="2" fill="none" />
      <rect x="84" y="88" width="132" height="40" rx="20" fill={NAVY} />
      <text x="150" y="114" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">142 km/h</text>
    </Frame>
  );
}

const registry = { score: Score, wagon: Wagon, pitch: Pitch, worm: Worm, table: Table, ring: Ring, live: Live };

export type ArtName = keyof typeof registry;

export function Art({ name }: { name: ArtName }) {
  const Graphic = registry[name];
  return <Graphic />;
}
