import { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import CountryFlag from "../CountryFlag";
import PlayerLink from "../PlayerLink";
import { FAMILY, FlagShape, SCORE, ScoreSpec } from "../../data/broadcast";
import { flagCode, isPlaceholder } from "../../data/countries";
import { MatchRow, fmtMinute, statusOf } from "./matchUtils";
import type { TimelineEvt } from "./MatchScoreboard";
import { shortLabel } from "./FootballPitch";

interface Goal { key?: number | null; name: string; mins: { t: string; tag: string }[] }

/** Goals of one side as the TV graphic lists them: one entry per goal, or per scorer when the edition's graphic groups a player's goals. Own goals count for the team that benefits and carry (OG); penalties carry (P). */
function goalsOf(events: TimelineEvt[], side: "home" | "away", group: boolean): Goal[] {
  const out: Goal[] = [];
  events.filter((e) => (e.kind === "Goal" || e.kind === "Own goal") && e.scoring_side === side).forEach((g) => {
    const name = g.player ? shortLabel(g) : "GOAL"; const tag = g.kind === "Own goal" ? " (OG)" : g.detail_type === "Penalty" ? " (P)" : ""; const t = fmtMinute(g.minute, g.minute_added);
    const prev = group ? out.find((o) => o.name === name) : undefined;
    if (prev) prev.mins.push({ t, tag }); else out.push({ key: g.player_key, name, mins: [{ t, tag }] });
  });
  return out;
}

/** Flag inside the edition's frame shape. The flag image FILLS the frame (cover, centred), so every flag sits exactly centred whatever its proportions. */
function ShapedFlag({ team, shape, ring }: { team: string; shape: FlagShape; ring?: string }) {
  const code = flagCode(team);
  const edge = ring ? `0 0 0 3px ${ring}, 0 6px 16px rgba(0,0,0,.35)` : "0 4px 12px rgba(0,0,0,.35)";
  const fill = (extra?: CSSProperties) => code
    ? <span role="img" aria-label={`${team} flag`} title={team} className={`fi fi-${code} !absolute inset-0 !h-full !w-full`} style={{ backgroundSize: "cover", backgroundPosition: "center", lineHeight: 0, ...extra }} />
    : <span className="absolute inset-0 grid place-items-center" style={extra}><CountryFlag country={team} size={40} /></span>;
  const box = "relative inline-block shrink-0 overflow-hidden align-middle";
  if (shape === "rect") return <span className={`${box} h-[42px] w-14 rounded-[3px]`} style={{ boxShadow: edge }}>{fill()}</span>;
  if (shape === "round") return <span className={`${box} h-12 w-12 rounded-full`} style={{ boxShadow: edge }}>{fill()}</span>;
  if (shape === "oval") return <span className={`${box} h-10 w-16 rounded-[50%]`} style={{ boxShadow: edge }}>{fill()}</span>;
  if (shape === "wing") return <span className={`${box} h-12 w-[4.4rem]`} style={{ clipPath: "polygon(9% 0,100% 0,91% 100%,0 100%)", filter: "drop-shadow(0 4px 8px rgba(0,0,0,.35))" }}>{fill()}</span>;
  return <span className={`${box} m-1.5 h-10 w-10 rotate-45`} style={{ boxShadow: edge }}>{fill({ transform: "rotate(-45deg) scale(1.45)" })}</span>;
}

function Goals({ list, align, spec, color }: { list: Goal[]; align: "left" | "right"; spec: ScoreSpec; color?: string }) {
  return (
    <ul className="space-y-0.5 text-[0.95rem] leading-snug" style={{ textAlign: align, color }}>
      {list.map((g, i) => {
        const mins = g.mins.map((x) => `${x.t}${x.tag}`).join(" ");
        const name = <PlayerLink key="n" id={g.key} name={spec.lower ? g.name.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase()) : g.name} className="!font-bold" />;
        return <li key={i} className={`flex gap-1.5 ${align === "right" ? "justify-end" : "justify-start"} ${spec.lower ? "" : "uppercase"}`}>{spec.fmt === "min-name" ? <><span className="opacity-90">{mins}</span>{name}</> : <>{name}<span className="opacity-90">{mins}</span></>}</li>;
      })}
    </ul>
  );
}

const statusText = (m: MatchRow) => {
  const { status } = statusOf(m);
  return status === "Extra Time" ? "AFTER EXTRA TIME" : status === "Penalties" ? "AFTER PENALTIES" : status === "Scheduled" ? "COMING SOON" : status.toUpperCase();
};
const Tab = ({ spec, children }: { spec: ScoreSpec["status"]; children: ReactNode }) => <div className="mx-auto w-fit px-5 py-1 text-sm font-extrabold uppercase tracking-[0.14em]" style={{ background: spec.bg, color: spec.ink, borderRadius: spec.bg === "transparent" ? 0 : 8 }}>{children}</div>;

/** The edition's TV scorecard, rebuilt in CSS from the reference graphic: same palette, bar shape, flag shape, status tab, scorer panel and type style. Content comes only from the match data. */
export default function EditionScorecard({ match: m, events, themeKey }: { match: MatchRow; events: TimelineEvt[]; themeKey: string }) {
  const spec = SCORE[themeKey]; if (!spec) return null;
  const played = m.is_played && m.home_score != null; const grp = !!spec.group;
  const hg = goalsOf(events, "home", grp), ag = goalsOf(events, "away", grp); const hasGoals = hg.length + ag.length > 0;
  const st = statusText(m);
  const font: CSSProperties = { fontFamily: FAMILY[spec.family], fontStyle: spec.italic ? "italic" : "normal", fontWeight: spec.weight, letterSpacing: spec.track };
  const pen = played && m.had_shootout && m.home_pen != null ? `PEN: ${m.home_pen} - ${m.away_pen}` : null;
  const nameStyle: CSSProperties = { fontSize: "clamp(1rem, 2.7vw, 1.95rem)", lineHeight: 1.05, overflowWrap: "anywhere" };
  const hs = played ? m.home_score : "–", as = played ? m.away_score : "–";

  if (spec.kind === "stack") {
    const row = (team: string, sc: ReactNode, list: Goal[], align: "left" | "right") => (
      <div className="grid grid-cols-[1fr_auto_minmax(0,1fr)] items-center gap-4 py-3">
        <div className="flex min-w-0 items-center gap-4"><ShapedFlag team={team} shape="rect" /><span className="min-w-0 uppercase" style={{ ...nameStyle, fontSize: "clamp(1.4rem,4.2vw,2.8rem)" }}>{team}</span></div>
        <span className="grid h-14 w-14 place-items-center rounded-xl text-4xl font-extrabold tabular-nums sm:h-16 sm:w-16" style={{ background: spec.scoreBg, color: spec.scoreInk }}>{sc}</span>
        <div className="min-w-0 text-[0.8rem] sm:text-sm" style={{ color: "#fff" }}><Goals list={list} align={align} spec={spec} /></div>
      </div>);
    return (
      <div className="relative mx-auto w-full max-w-[860px]" style={font} aria-label="Scorecard">
        <div className="absolute -top-3 left-4 z-10 rounded-lg px-4 py-1 text-sm font-extrabold uppercase" style={{ background: spec.status.bg, color: spec.status.ink }}>{st}</div>
        <div className="p-[10px] pb-11" style={{ borderRadius: 46, background: "linear-gradient(90deg,#9a7bf0 0 28%,#19b45a 28% 68%,#2a62f0 68%) top / 100% 50% no-repeat, linear-gradient(90deg,#f4420d 0 34%,#9be01a 34% 64%,#2a62f0 64%) bottom / 100% 50% no-repeat" }}>
          <div className="px-5 sm:px-8" style={{ background: spec.bar, color: spec.ink, borderRadius: spec.radius }}>
            {row(m.home_team_name, hs, hg, "left")}<div className="h-px bg-white/25" />{row(m.away_team_name, as, ag, "left")}
          </div>
          <div className="absolute inset-x-0 bottom-2 text-center text-lg font-extrabold uppercase tracking-wide" style={{ color: spec.footer?.ink }}>{spec.footer?.text}</div>
        </div>
        {pen && <div className="mt-1 text-center text-xs font-bold tracking-widest text-white/80">{pen}</div>}
      </div>);
  }

  const panel = hasGoals && spec.panel ? (
    <motion.div initial={{ opacity: 0, y: spec.panel.pos === "above" ? 10 : -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className={`mx-auto grid w-[94%] grid-cols-2 gap-6 px-5 py-3 ${spec.panel.pos === "above" ? "mb-[-6px] pb-5" : "mt-[-6px] pt-5"}`}
      style={{ background: spec.panel.bg, color: spec.panel.ink, borderRadius: spec.panel.radius ?? 12, textShadow: spec.panel.bg === "transparent" ? "0 2px 8px rgba(0,0,0,.6)" : undefined }}>
      <Goals list={hg} align="left" spec={spec} /><Goals list={ag} align="right" spec={spec} />
    </motion.div>) : null;
  const loose = hasGoals && !spec.panel ? <div className="mx-auto mt-2 grid w-[94%] grid-cols-2 gap-6 px-2" style={{ color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,.7)" }}><Goals list={hg} align="left" spec={spec} /><Goals list={ag} align="right" spec={spec} /></div> : null;
  return (
    <div className="mx-auto w-full max-w-[920px] text-center" style={font} aria-label="Scorecard">
      {spec.top && <div className="mx-auto mb-1 w-fit px-8 py-1 text-sm font-extrabold uppercase tracking-wider" style={{ background: spec.top.bg ?? "#fff", color: spec.top.ink, borderRadius: 6 }}>{spec.top.text}</div>}
      {spec.status.pos === "above" && <Tab spec={spec.status}>{st}</Tab>}
      {spec.panel?.pos === "above" && panel}
      <motion.div initial={{ scaleX: 0.9, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ type: "spring", damping: 18 }} className="relative grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-5"
        style={{ background: spec.bar, color: spec.ink, borderRadius: spec.radius, boxShadow: `0 10px 30px rgba(0,0,0,.45)${spec.ring ? `, 0 0 0 2px ${spec.ring}` : ""}` }}>
        <ShapedFlag team={m.home_team_name} shape={spec.flag} ring={spec.flagRing} />
        <span className="min-w-0 text-right uppercase" style={nameStyle}>{m.home_team_name}</span>
        <span className="mx-1 inline-flex min-w-[5.2rem] items-center justify-center gap-2 px-3 py-1 tabular-nums" style={{ background: spec.scoreBg, color: spec.scoreInk, borderRadius: Math.min(spec.radius, 14), fontSize: "clamp(1.6rem,4.4vw,2.8rem)", lineHeight: 1.1 }}>{hs}<span className="opacity-60">-</span>{as}</span>
        <span className="min-w-0 text-left uppercase" style={{ ...nameStyle, color: spec.inkAway }}>{m.away_team_name}</span>
        <ShapedFlag team={m.away_team_name} shape={spec.flag} ring={spec.flagRing} />
      </motion.div>
      {spec.panel?.pos === "below" && panel}
      {!spec.panel && loose}
      {pen && <div className="mx-auto mt-1 w-fit px-3 py-0.5 text-xs font-extrabold tracking-widest" style={{ background: "rgba(0,0,0,.55)", color: "#fff", borderRadius: 6 }}>{pen}</div>}
      {spec.status.pos === "below" && <div className="mt-1"><Tab spec={spec.status}>{st}</Tab></div>}
      {spec.footer && <div className="mt-1 text-sm font-extrabold uppercase tracking-[0.18em]" style={{ color: spec.footer.ink, textShadow: "0 2px 8px rgba(0,0,0,.6)" }}>{spec.footer.text}</div>}
    </div>
  );
}
