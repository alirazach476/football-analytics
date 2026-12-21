import { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import CountryFlag from "../CountryFlag";
import TeamCrest from "../TeamCrest";
import { teamPalette } from "../../data/teamColors";
import { FAMILY, LINEUP, LineSpec } from "../../data/broadcast";
import { Layout, Manager, Player, info, tagName } from "./FootballPitch";

const lum = (hex: string) => { const h = hex.replace("#", ""); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

function Shirt({ color, num, ink, gk }: { color: string; num: ReactNode; ink: string; gk: boolean }) {
  const fill = gk ? "#f2d43b" : color; const txt = gk ? "#1a1a1a" : lum(color) > 0.55 ? "#111" : ink === "#111" ? "#fff" : "#fff";
  return (
    <svg viewBox="0 0 44 44" className="h-full w-full drop-shadow-[0_3px_3px_rgba(0,0,0,.45)]" aria-hidden>
      <path d="M12 4 L5 9 L1 19 L8 22 L11 17 L11 40 L33 40 L33 17 L36 22 L43 19 L39 9 L32 4 Q22 11 12 4 Z" fill={fill} stroke="rgba(0,0,0,.25)" strokeWidth="1" />
      <text x="22" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={txt} fontFamily="Inter, system-ui, sans-serif">{num}</text>
    </svg>
  );
}

function Marker({ p, spec, kit }: { p: Player; spec: LineSpec; kit: string }) {
  const gk = info(p)?.[1] === "GK"; const n = p.jersey_number ?? "–"; const name = tagName(p.player);
  const label = <span className={`mt-0.5 block max-w-[110px] text-center text-[10px] font-bold leading-tight sm:text-xs ${spec.nameBg ? "px-1.5 py-0.5" : ""}`} style={{ background: spec.nameBg, color: spec.nameInk ?? spec.ink, borderRadius: 2, textShadow: spec.nameBg ? undefined : "0 1px 6px rgba(0,0,0,.7)" }}>{name}</span>;
  let body: ReactNode;
  if (spec.marker === "shirt") body = <div className="flex flex-col items-center"><div className="h-9 w-9 sm:h-11 sm:w-11"><Shirt color={kit} num={n} ink={spec.num} gk={gk} /></div>{label}</div>;
  else if (spec.marker === "token") body = <div className="flex flex-col items-center"><span className="grid h-5 w-9 place-items-center rounded-[50%] text-[10px] font-extrabold" style={{ background: "linear-gradient(180deg,#ffe27a,#d99a0b)", color: spec.num, boxShadow: "0 3px 6px rgba(0,0,0,.5)" }}>{n}</span>{label}</div>;
  else if (spec.marker === "disc") body = <div className="flex flex-col items-center"><span className="grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold" style={{ background: "linear-gradient(180deg,#fff,#c9d2e0)", color: "#222", boxShadow: "0 2px 6px rgba(0,0,0,.4)" }}>{n}</span>{label}</div>;
  else if (spec.marker === "plate") body = <div className="flex items-stretch overflow-hidden text-[10px] font-extrabold sm:text-xs" style={{ borderRadius: 3, boxShadow: "0 3px 8px rgba(0,0,0,.4)" }}><span className="grid min-w-[1.6rem] place-items-center px-1" style={{ background: "#111", color: spec.num }}>{n}</span><span className="px-1.5 py-1" style={{ background: spec.nameBg ?? "#fff", color: spec.nameInk ?? "#111" }}>{name}</span></div>;
  else body = <div className="text-center leading-tight"><div className="text-lg font-extrabold sm:text-2xl" style={{ color: spec.num }}>{n}</div><div className="max-w-[110px] text-[11px] font-extrabold leading-tight sm:text-base">{name}</div></div>;
  return p.player_key ? <Link to={`/player/${p.player_key}`} className="contents" aria-label={`Open ${p.player}`}><span className="inline-block transition hover:-translate-y-0.5">{body}</span></Link> : <span className="inline-block">{body}</span>;
}

function PitchLines({ color, h }: { color: string; h: number }) {
  return (
    <svg viewBox={`0 0 400 ${h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke={color} strokeWidth="2" opacity=".85" aria-hidden>
      <rect x="10" y="10" width="380" height={h - 20} /><path d="M10 10 H390" /><path d="M150 10 a50 50 0 0 0 100 0" />
      <rect x="110" y={h - 100} width="180" height="90" /><rect x="155" y={h - 50} width="90" height="40" /><path d={`M165 ${h - 100} a35 35 0 0 1 70 0`} />
    </svg>
  );
}

/** The edition's TV line-up graphic: that edition's palette, header, marker style (shirts, gold tokens, plates, discs), substitutes panel and tilt. The XI is placed from recorded positions; the shape is derived from them, not from tracking data. */
export default function EditionLineup({ team, layout, manager, themeKey }: { team: string; layout: Layout; manager?: Manager; themeKey: string }) {
  const spec = LINEUP[themeKey]; const [c1] = teamPalette(team, ["#475569", "#94a3b8"]);
  const { lines, bench, shape } = layout; const rows = lines.length; const H = Math.max(360, rows * 118 + 60);
  const font: CSSProperties = { fontFamily: FAMILY[spec.family], fontStyle: spec.italic ? "italic" : "normal" };
  const head = (
    <div className="flex items-center gap-3 px-4 py-2" style={{ background: spec.head, color: spec.headInk, borderRadius: Math.min(spec.round, 28) }}>
      <CountryFlag country={team} size={46} className="!rounded-[3px]" />
      <span className="min-w-0 flex-1 truncate text-2xl font-extrabold uppercase leading-none sm:text-4xl">{team}</span>
      {spec.title && <span className="hidden rounded px-2 py-0.5 text-[10px] font-extrabold tracking-[0.2em] sm:inline" style={{ background: "rgba(0,0,0,.25)", color: "#fff" }}>{spec.title}</span>}
      {spec.formationAt === "head" && shape && <span className="text-sm font-extrabold tracking-widest sm:text-lg" style={{ color: spec.num === "#fff" ? undefined : spec.num }}>{shape}</span>}
      <TeamCrest team={team} size={34} />
    </div>);
  const pitch = (
    <div className="relative" style={{ background: spec.pitch === "transparent" ? undefined : spec.pitch, borderRadius: Math.min(spec.round, 18), minHeight: H, transform: spec.tilt ? "perspective(900px) rotateX(10deg)" : undefined, transformOrigin: "50% 100%" }}>
      {spec.pitchLines !== false && <PitchLines color={spec.lines} h={H} />}
      <div className="absolute inset-0 flex flex-col justify-between px-1.5 py-3 sm:px-3">
        {lines.map(({ l, ps }) => <div key={l} className="flex items-start justify-around gap-1">{ps.map((p) => <Marker key={p.player} p={p} spec={spec} kit={c1} />)}</div>)}
      </div>
    </div>);
  const subs = bench.length > 0 && (
    <aside className="min-w-0 px-3 py-2 text-xs sm:text-sm" style={{ background: spec.subsBg || undefined, color: spec.subsInk, borderRadius: Math.min(spec.round, 16) }}>
      <h4 className="mb-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em]" style={{ color: spec.subsHead }}>Substitutes</h4>
      <ul className="space-y-0.5">{bench.map((p) => <li key={p.player} className="flex gap-2 uppercase"><span className="w-5 shrink-0 text-right opacity-80">{p.jersey_number ?? "–"}</span><span className="break-words font-semibold">{tagName(p.player)}</span></li>)}</ul>
      {manager && <div className="mt-3"><div className="text-[10px] font-extrabold uppercase tracking-[0.18em]" style={{ color: spec.subsHead }}>Head coach</div><div className="font-semibold">{manager.name}</div></div>}
    </aside>);
  return (
    <div className="overflow-hidden p-3 sm:p-4" style={{ ...font, background: spec.frame, color: spec.ink, borderRadius: spec.round, boxShadow: "0 18px 50px -24px rgba(0,0,0,.7)" }} aria-label={`${team} line-up`}>
      {head}
      {spec.formationAt === "below" && shape && <div className="my-1 text-center text-lg font-bold tracking-[0.3em] opacity-90">{shape}</div>}
      <div className={`mt-3 grid gap-3 ${spec.subs === "left" && subs ? "md:grid-cols-[minmax(130px,30%)_1fr]" : ""}`}>
        {spec.subs === "left" && subs}
        {pitch}
      </div>
      {spec.subs === "none" && subs && <div className="mt-3 opacity-95">{subs}</div>}
      {manager && spec.subs !== "left" && <p className="mt-2 text-xs font-semibold uppercase tracking-widest opacity-80">Coach: {manager.name}</p>}
      {spec.footer && <div className="mt-2 text-center text-xs font-extrabold uppercase tracking-[0.2em] opacity-90">{spec.footer}</div>}
    </div>
  );
}
