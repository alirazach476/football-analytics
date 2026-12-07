import { Link2, Info } from "lucide-react";
import { useEuro2028 } from "../api";
import { Callout, Section } from "./ui";
import CountryFlag from "./CountryFlag";

// Euro 2028 qualifying draw (6 Dec 2026). Placeholders are undecided Nations League quarter-final outcomes, shown as such.
export default function QualifyingDraw() {
  const { data } = useEuro2028();
  if (!data) return null;
  const f = data.facts;
  return (
    <Section title={f.title} hint={`Drawn ${f.drawn}. These are the qualifying groups, not the finals groups.`}>
      <Callout tone="info" title="Finals groups are not drawn yet" className="mb-4">{f.finalsDraw}</Callout>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {f.groups.map((g: any) => (
          <div key={g.group} className="card p-4">
            <h4 className="mb-2 font-display text-lg font-bold" style={{ color: "var(--c-primary)" }}>Group {g.group} <span className="text-xs font-medium" style={{ color: "var(--c-muted)" }}>· {g.teams.length} teams</span></h4>
            <ul className="space-y-1.5 text-sm">
              {g.teams.map((t: any) => (
                <li key={t.name} className="flex items-center gap-2">
                  {t.placeholder ? <Info size={16} className="shrink-0 opacity-70" aria-hidden /> : <CountryFlag country={t.name} size={18} />}
                  <span className={t.placeholder ? "italic opacity-80" : "font-medium"}>{t.name}</span>
                  {t.placeholder && <span className="chip chip-soon ml-auto !py-0 !text-[10px]">TBD</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="mt-4 space-y-1 text-xs" style={{ color: "var(--c-muted)" }}>
        <li>{f.summary}</li><li>{f.qualification}</li><li>{f.placeholders}</li><li>{f.hosts}</li>
      </ul>
      <p className="mt-3 text-xs" style={{ color: "var(--c-muted)" }}><Link2 size={12} className="mr-1 inline" />Sources: {data.sources.map((s, i) => <span key={s.url}>{i ? " · " : ""}<a href={s.url} target="_blank" rel="noreferrer" className="underline">{s.label}</a></span>)}</p>
    </Section>
  );
}
