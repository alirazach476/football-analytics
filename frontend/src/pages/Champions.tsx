import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { useTournaments, type Edition } from "../api";
import { THEMES } from "../theme/editions";
import { Callout, PageHeader, Section, Skeleton } from "../components/ui";
import CountryFlag from "../components/CountryFlag";
import TeamCrest from "../components/TeamCrest";

const COMPS = [
  { id: "WC", label: "FIFA World Cup", trophy: "wc", theme: "wc-2026", cadence: "every 4 years" },
  { id: "EURO", label: "UEFA European Championship", trophy: "euro", theme: "euro-2024", cadence: "every 4 years" },
  { id: "COPA", label: "Copa América", trophy: "copa", theme: "copa-2024", cadence: "recent editions" },
  { id: "UNL", label: "UEFA Nations League", trophy: "unl", theme: "unl", cadence: "every 2 years" },
  { id: "FIN", label: "Finalissima", trophy: "fin", theme: "fin-2022", cadence: "Europe v South America" },
] as const;

const label = (e: Edition) => (e.competition === "UNL" ? e.seasonId.replace("UNL-", "") : String(e.year));
const Team = ({ name, size = 20 }: { name: string; size?: number }) => <span className="inline-flex items-center gap-1.5"><TeamCrest team={name} size={Math.round(size * 1.15)} />{name}</span>;

export default function Champions() {
  const { data } = useTournaments();
  const groups = useMemo(() => COMPS.map((c) => {
    const all = (data?.editions ?? []).filter((e) => e.competition === c.id).sort((a, b) => b.year - a.year);
    const decided = all.filter((e) => e.status === "in_data" && e.champion);
    const titles = new Map<string, number>();
    decided.forEach((e) => titles.set(e.champion!, (titles.get(e.champion!) ?? 0) + 1));
    return { ...c, all, decided, current: decided[0], titles: [...titles.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) };
  }), [data]);
  if (!data) return <Skeleton h={480} />;
  return (
    <div>
      <PageHeader eyebrow="Honours" title="Champions" subtitle="The current holder of each trophy, and the winner of every edition in the data." />
      <Callout tone="info" className="mb-6">Lists cover the editions in this project: World Cup from 1998, Euro from 2000, Copa América from 2001, Nations League from 2018 and the two Finalissima editions. They are not all-time rolls of honour. Editions not yet played or cancelled have no champion.</Callout>

      <Section title="Current champions" hint="The most recent edition with a decided champion.">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((g, i) => g.current && (
            <motion.div key={g.id} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.07 }} className="card relative overflow-hidden p-5"
              style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${THEMES[g.theme].primary} 28%, var(--c-card, transparent)), transparent 70%)` }}>
              <div className="flex items-center gap-4">
                <div className="flex h-44 w-32 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-xl"><img src={`/trophies/${g.trophy}.webp`} alt={`${g.label} trophy`} className="max-h-full max-w-full object-contain" loading="lazy" /></div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--c-muted)" }}>{g.label}</div>
                  <div className="mt-2 flex items-center gap-2 font-display text-2xl font-extrabold uppercase leading-tight"><TeamCrest team={g.current.champion!} size={38} />{g.current.champion}</div>
                  <div className="mt-1 text-sm" style={{ color: "var(--c-muted)" }}>Champion {label(g.current)}{g.current.runnerUp && <> · beat <b>{g.current.runnerUp}</b></>}</div>
                  <Link to={`/tournament/${g.current.slug}`} className="btn mt-3 !py-1 text-xs">See the edition</Link>
                </div>
              </div>
            </motion.div>))}
        </div>
      </Section>

      {groups.map((g) => (
        <Section key={g.id} title={`${g.label}: every champion`} hint={`${g.decided.length} edition${g.decided.length === 1 ? "" : "s"} with a champion in the data`}>
          <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
            <div className="card overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-[11px] uppercase tracking-wider" style={{ color: "var(--c-muted)" }}><th className="px-4 py-3">{g.id === "UNL" ? "Season" : "Year"}</th><th className="px-4 py-3">Champion</th><th className="px-4 py-3">Runner-up</th><th className="px-4 py-3">Host</th></tr></thead>
                <tbody>{g.all.map((e) => (
                  <tr key={e.seasonId} className="border-t" style={{ borderColor: "var(--c-border)" }}>
                    <td className="px-4 py-2.5 font-semibold"><Link to={`/tournament/${e.slug}`} className="underline-offset-2 hover:underline">{label(e)}</Link></td>
                    <td className="px-4 py-2.5 font-bold">{e.champion ? <span className="inline-flex items-center gap-1.5"><Trophy size={14} style={{ color: "#f59e0b" }} /><Team name={e.champion} /></span> : <span style={{ color: "var(--c-muted)" }}>{e.status === "cancelled" ? "Cancelled" : e.status === "in_data" ? "In progress" : "Coming soon"}</span>}</td>
                    <td className="px-4 py-2.5">{e.runnerUp ? <Team name={e.runnerUp} size={18} /> : "–"}</td>
                    <td className="px-4 py-2.5" style={{ color: "var(--c-muted)" }}>{e.host ?? "–"}</td>
                  </tr>))}</tbody>
              </table>
            </div>
            <div className="card p-4">
              <h4 className="mb-2 font-display font-bold">Titles in these editions</h4>
              <ul className="space-y-1.5 text-sm">{g.titles.map(([team, n]) => <li key={team} className="flex items-center justify-between gap-2"><Team name={team} size={18} /><b className="tabular-nums">{n}</b></li>)}</ul>
            </div>
          </div>
        </Section>))}
    </div>
  );
}
