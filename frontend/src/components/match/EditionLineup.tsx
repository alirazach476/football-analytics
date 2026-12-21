import { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import CountryFlag from "../CountryFlag";
import { teamPalette } from "../../data/teamColors";
import { FAMILY, LINEUP, LineSpec } from "../../data/broadcast";
import { Avatar, Layout, Manager, Player, info, teamLabels } from "./FootballPitch";

const lum = (hex: string) => { const h = hex.replace("#", ""); if (h.length < 6) return 0.5; const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

function Shirt({ color, num, gk }: { color: string; num: ReactNode; gk: boolean }) {
  const fill = gk ? "#f2d43b" : color; const txt = gk || lum(color) > 0.55 ? "#111" : "#fff";
  return (
    <svg viewBox="0 0 44 44" className="h-full w-full drop-shadow-[0_3px_3px_rgba(0,0,0,.45)]" aria-hidden>
      <path d="M12 4 L5 9 L1 19 L8 22 L11 17 L11 40 L33 40 L33 17 L36 22 L43 19 L39 9 L32 4 Q22 11 12 4 Z" fill={fill} stroke="rgba(0,0,0,.25)" strokeWidth="1" />
      <text x="22" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={txt} fontFamily="Inter, system-ui, sans-serif">{num}</text>
    </svg>
  );
}

const PlayerLink = ({ p, children, className = "" }: { p: Player; children: ReactNode; className?: string }) =>
  p.player_key ? <Link to={`/player/${p.player_key}`} title={p.player} className={`transition hover:-translate-y-0.5 ${className}`}>{children}</Link> : <span title={p.player} className={className}>{children}</span>;

function Marker({ p, spec, kit, lab }: { p: Player; spec: LineSpec; kit: string; lab: (p: Player) => string }) {
  const gk = info(p)?.[1] === "GK"; const n = p.jersey_number ?? "–"; const name = lab(p); const showName = spec.names !== false;
  const label = showName && (
    <span className={`mt-1.5 block whitespace-nowrap text-center text-[10px] font-extrabold uppercase leading-none tracking-wide sm:text-[12px] ${spec.nameBg && spec.nameBg !== "transparent" ? "px-1.5 py-[3px]" : ""}`}
      style={{ background: spec.nameBg && spec.nameBg !== "transparent" ? spec.nameBg : undefined, color: spec.nameInk ?? spec.ink, borderRadius: 3, textShadow: spec.nameBg && spec.nameBg !== "transparent" ? undefined : "0 1px 5px rgba(0,0,0,.75)", boxShadow: spec.nameBg && spec.nameBg !== "transparent" ? "0 2px 5px rgba(0,0,0,.3)" : undefined }}>{name}</span>);
  // number badge in the edition's style, pinned to the placeholder picture
  const badge = spec.marker === "shirt" ? <span className="block h-6 w-6 sm:h-7 sm:w-7"><Shirt color={kit} num={n} gk={gk} /></span>
    : spec.marker === "token" ? <span className="grid h-5 w-8 place-items-center rounded-[50%] text-[10px] font-extrabold" style={{ background: "linear-gradient(180deg,#ffe27a,#d99a0b)", color: spec.num, boxShadow: "0 2px 4px rgba(0,0,0,.5)" }}>{n}</span>
    : spec.marker === "plate" ? <span className="grid h-5 min-w-[1.4rem] place-items-center rounded-[3px] px-1 text-[10px] font-extrabold" style={{ background: "#111", color: spec.num, boxShadow: "0 2px 4px rgba(0,0,0,.45)" }}>{n}</span>
    : spec.marker === "text" ? <span className="text-base font-extrabold leading-none sm:text-lg" style={{ color: spec.num, textShadow: "0 2px 5px rgba(0,0,0,.6)" }}>{n}</span>
    : <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-extrabold" style={{ background: gk ? "linear-gradient(180deg,#ffe46b,#e0b40e)" : "linear-gradient(180deg,#fff,#cfd6e2)", color: "#1a1a1a", boxShadow: "0 2px 5px rgba(0,0,0,.45)" }}>{n}</span>;
  const ring = spec.marker === "token" ? "#e8b52a" : spec.num === "#fff" || spec.num === "#222" || spec.num === "#1b2230" ? "rgba(255,255,255,.9)" : spec.num;
  const body = (
    <span className="flex flex-col items-center">
      <span className="relative">
        <span className="block h-11 w-11 overflow-hidden rounded-full sm:h-14 sm:w-14" style={{ border: `2px solid ${ring}`, boxShadow: "0 4px 10px rgba(0,0,0,.45)", background: "#f8fafc" }}><Avatar kit={kit} gk={gk} /></span>
        <span className="absolute -bottom-1 -right-3">{badge}</span>
      </span>
      {label}
    </span>);
  return <PlayerLink p={p} className="inline-block">{body}</PlayerLink>;
}

function PitchLines({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke={color} strokeWidth="2" opacity=".55" aria-hidden>
      <rect x="8" y="8" width="584" height="324" rx="2" /><path d="M240 8 a60 60 0 0 0 120 0" />
      <rect x="170" y="252" width="260" height="80" /><rect x="235" y="300" width="130" height="32" /><path d="M255 252 a45 45 0 0 1 90 0" />
    </svg>
  );
}

/** The edition's TV line-up board, one team per board in a wide 16:9-style frame: that edition's palette, header style, marker style
 *  (shirts, gold tokens, plates, discs), substitutes panel and tilt. Names are the sourced short broadcast names. The XI is placed from
 *  recorded positions; the shape is derived from them, not from tracking data. */
export default function EditionLineup({ team, layout, manager, themeKey }: { team: string; layout: Layout; manager?: Manager; themeKey: string }) {
  const spec = LINEUP[themeKey]; const [c1] = teamPalette(team, ["#475569", "#94a3b8"]);
  const { lines, bench, shape, starters } = layout;
  const font: CSSProperties = { fontFamily: FAMILY[spec.family], fontStyle: spec.italic ? "italic" : "normal" };
  const r = Math.min(spec.round, 18); const lab = teamLabels([...starters, ...bench]);

  const tab = spec.tab && <span className="inline-block px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em]" style={{ background: spec.tabBg, color: spec.tabBg === "transparent" ? spec.headInk : "#fff", borderRadius: `${Math.min(r, 8)}px ${Math.min(r, 8)}px 0 0` }}>{spec.tab}</span>;
  const formation = shape && <span className="shrink-0 text-base font-extrabold tracking-[0.2em] sm:text-xl">{shape}</span>;
  const head = spec.head === "center" ? (
    <div className="flex flex-col items-center gap-1 py-1 text-center" style={{ color: spec.headInk }}>
      <div className="flex items-center gap-3"><CountryFlag country={team} size={44} className="!rounded-[4px] shadow-md" /><span className="text-3xl font-extrabold uppercase leading-none sm:text-5xl">{team}</span></div>
      {shape && <span className="text-sm font-bold tracking-[0.35em] opacity-90 sm:text-base">{shape}</span>}
    </div>
  ) : (
    <div>
      {tab}
      <div className="flex items-center gap-3 px-4 py-2.5" style={{ background: spec.headBg, color: spec.headInk, borderRadius: spec.tab ? `0 ${r}px ${r}px ${r}px` : r, boxShadow: "0 6px 16px -8px rgba(0,0,0,.5)" }}>
        <CountryFlag country={team} size={42} className="!rounded-[4px] shadow" />
        <span className="min-w-0 flex-1 truncate text-2xl font-extrabold uppercase leading-none sm:text-4xl">{team}</span>
        {formation}
      </div>
    </div>
  );

  const pitch = (
    <div className="relative h-[420px] sm:h-[500px]" style={{ background: spec.pitch === "transparent" ? undefined : spec.pitch, borderRadius: r, transform: spec.tilt ? "perspective(1100px) rotateX(9deg)" : undefined, transformOrigin: "50% 100%", boxShadow: spec.pitch === "transparent" ? undefined : "inset 0 0 40px rgba(0,0,0,.25)" }}>
      {spec.pitchLines !== false && spec.lines !== "transparent" && <PitchLines color={spec.lines} />}
      <div className="absolute inset-0 flex flex-col justify-between px-2 py-4 sm:px-6">
        {lines.map(({ l, ps }) => <div key={l} className="flex items-start justify-evenly gap-1">{ps.map((p) => <Marker key={p.player} p={p} spec={spec} kit={c1} lab={lab} />)}</div>)}
      </div>
    </div>
  );

  const row = (p: Player) => (
    <li key={p.player} className="flex items-center gap-2 py-[3px] uppercase" style={{ borderBottom: "1px solid rgba(127,127,127,.18)" }}>
      <span className="w-6 shrink-0 text-right font-extrabold tabular-nums" style={{ color: spec.panelHead }}>{p.jersey_number ?? "–"}</span>
      <PlayerLink p={p} className="min-w-0 truncate font-bold">{lab(p)}</PlayerLink>
    </li>);
  const coach = manager && <div className="mt-3"><div className="text-[10px] font-extrabold uppercase tracking-[0.2em]" style={{ color: spec.panelHead }}>Head coach</div><div className="font-bold uppercase">{manager.name}</div></div>;
  const panelStyle: CSSProperties = { background: spec.panelBg, color: spec.panelInk, borderRadius: r };
  const heading = (t: string) => <h4 className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: spec.panelHead }}>{t}</h4>;
  const subsPanel = (
    <aside className="min-w-0 px-3 py-3 text-xs sm:text-[13px]" style={panelStyle}>
      {bench.length > 0 ? <>{heading("Substitutes")}<ul>{bench.map(row)}</ul></> : <p className="opacity-70">Substitutes not recorded.</p>}
      {coach}
    </aside>);
  const listPanel = (
    <aside className="min-w-0 px-3 py-3 text-xs sm:text-[13px]" style={panelStyle}>
      {heading("Starting XI")}<ul>{[...lines].reverse().flatMap(({ ps }) => ps).map(row)}</ul>
      {bench.length > 0 && <div className="mt-3">{heading("Substitutes")}<ul className="columns-2 gap-3">{bench.map(row)}</ul></div>}
      {coach}
    </aside>);

  let body: ReactNode;
  if (!layout.usePitch) body = (
    <div className="px-4 py-3 text-sm" style={panelStyle}>
      {heading("Starting XI")}<ul className="grid gap-x-6 sm:grid-cols-2">{[...starters].sort((a, b) => (a.jersey_number ?? 99) - (b.jersey_number ?? 99)).map(row)}</ul>
      {bench.length > 0 && <div className="mt-3">{heading("Substitutes")}<ul className="grid gap-x-6 sm:grid-cols-3">{bench.map(row)}</ul></div>}
      {coach}
      <p className="mt-3 text-[11px] normal-case opacity-75">Positions are not recorded for every starter, so the XI is listed instead of placed on a pitch.</p>
    </div>);
  else if (spec.layout === "side") body = <div className="grid gap-3 md:grid-cols-[minmax(180px,27%)_1fr]">{subsPanel}{pitch}</div>;
  else if (spec.layout === "side-right") body = <div className="grid gap-3 md:grid-cols-[1fr_minmax(180px,27%)]">{pitch}{subsPanel}</div>;
  else if (spec.layout === "list") body = <div className="grid gap-3 md:grid-cols-[minmax(220px,36%)_1fr]">{listPanel}{pitch}</div>;
  else body = (
    <>
      {pitch}
      <div className="mt-3 rounded px-3 py-2 text-xs sm:text-[13px]" style={panelStyle}>
        {bench.length > 0 && <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1"><span className="text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: spec.panelHead }}>Subs</span>
          {bench.map((p) => <span key={p.player} className="whitespace-nowrap uppercase"><b style={{ color: spec.panelHead }}>{p.jersey_number ?? "–"}</b> <PlayerLink p={p} className="font-bold">{lab(p)}</PlayerLink></span>)}</div>}
        {manager && <div className={bench.length ? "mt-1.5" : ""}><span className="text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: spec.panelHead }}>Head coach</span> <b className="uppercase">{manager.name}</b></div>}
      </div>
    </>);

  return (
    <div className="overflow-hidden p-3 sm:p-5" style={{ ...font, background: spec.frame, color: spec.ink, borderRadius: spec.round > 30 ? 28 : spec.round, boxShadow: "0 22px 60px -28px rgba(0,0,0,.75)" }} aria-label={`${team} line-up, ${starters.length} starters`}>
      {spec.head !== "bottom" && <div className="mb-3">{head}</div>}
      {body}
      {spec.head === "bottom" && <div className="mt-3">{head}</div>}
      {spec.footer && <div className="mt-3 text-center text-xs font-extrabold uppercase tracking-[0.3em] opacity-90">{spec.footer}</div>}
    </div>
  );
}
