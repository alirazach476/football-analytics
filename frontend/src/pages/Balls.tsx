import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { THEMES } from "../theme/editions";
import { PageHeader, Section } from "../components/ui";

/** One photo. Names/makers: Wikipedia's official match-ball lists; the Euro 2008/2024, Copa 2019/2024 final balls, Copa 2019 tournament ball,
 *  Nations League and Finalissima balls from the list supplied by the project owner (2026-12-22). Missing names stay empty, never guessed. */
interface Ball { img: string; edition: string; stage: string; name?: string; maker?: string; theme: string; link?: string }
const b = (comp: string, yr: string, stage: "main" | "final", edition: string, stageLabel: string, name?: string, maker?: string, theme?: string, link?: string): Ball =>
  ({ img: `/balls/${comp}-${yr}-${stage}.webp`, edition, stage: stageLabel, name, maker, theme: theme ?? `${comp}-${yr}`, link });

const WC = "https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_official_match_balls";
const EU = "https://en.wikipedia.org/wiki/UEFA_European_Championship_official_match_balls";
const CO = "https://en.wikipedia.org/wiki/List_of_Copa_Am%C3%A9rica_official_match_balls";

const GROUPS: { id: string; label: string; theme: string; source?: string; balls: Ball[] }[] = [
  { id: "WC", label: "FIFA World Cup", theme: "wc-2026", source: WC, balls: [
    b("wc", "2026", "main", "2026", "Group stage", "Trionda", "Adidas", undefined, "/tournament/wc-2026"), b("wc", "2026", "final", "2026", "Final four matches", "Trionda Final", "Adidas", undefined, "/tournament/wc-2026"),
    b("wc", "2022", "main", "2022", "Group stage", "Al Rihla", "Adidas", undefined, "/tournament/wc-2022"), b("wc", "2022", "final", "2022", "Final four matches", "Al Hilm", "Adidas", undefined, "/tournament/wc-2022"),
    b("wc", "2018", "main", "2018", "Group stage", "Telstar 18", "Adidas", undefined, "/tournament/wc-2018"), b("wc", "2018", "final", "2018", "Knockout stage", "Telstar Mechta", "Adidas", undefined, "/tournament/wc-2018"),
    b("wc", "2014", "main", "2014", "Tournament", "Brazuca", "Adidas", undefined, "/tournament/wc-2014"), b("wc", "2014", "final", "2014", "Final", "Brazuca Final Rio", "Adidas", undefined, "/tournament/wc-2014"),
    b("wc", "2010", "main", "2010", "Tournament", "Jabulani", "Adidas", undefined, "/tournament/wc-2010"), b("wc", "2010", "final", "2010", "Final", "Jo'bulani", "Adidas", undefined, "/tournament/wc-2010"),
    b("wc", "2006", "main", "2006", "Tournament", "Teamgeist", "Adidas", undefined, "/tournament/wc-2006"), b("wc", "2006", "final", "2006", "Final", "Teamgeist Berlin", "Adidas", undefined, "/tournament/wc-2006"),
    b("wc", "2002", "main", "2002", "Tournament", "Fevernova", "Adidas", undefined, "/tournament/wc-2002"),
    b("wc", "1998", "main", "1998", "Tournament", "Tricolore", "Adidas", undefined, "/tournament/wc-1998"),
  ] },
  { id: "EURO", label: "UEFA European Championship", theme: "euro-2024", source: EU, balls: [
    b("euro", "2024", "main", "2024", "Tournament", "Fussballliebe", "Adidas", undefined, "/tournament/euro-2024"), b("euro", "2024", "final", "2024", "Final", "Fussballliebe Finale", "Adidas", undefined, "/tournament/euro-2024"),
    b("euro", "2020", "main", "2020", "To the quarter-finals", "Uniforia", "Adidas", undefined, "/tournament/euro-2020"), b("euro", "2020", "final", "2020", "From the semi-finals", "Uniforia Finale", "Adidas", undefined, "/tournament/euro-2020"),
    b("euro", "2016", "main", "2016", "Group stage", "Beau Jeu", "Adidas", undefined, "/tournament/euro-2016"), b("euro", "2016", "final", "2016", "Knockout stage", "Fracas", "Adidas", undefined, "/tournament/euro-2016"),
    b("euro", "2012", "main", "2012", "Tournament", "Tango 12", "Adidas", undefined, "/tournament/euro-2012"), b("euro", "2012", "final", "2012", "Final", "Tango 12 Final Kyiv", "Adidas", undefined, "/tournament/euro-2012"),
    b("euro", "2008", "main", "2008", "Tournament", "Europass", "Adidas", undefined, "/tournament/euro-2008"), b("euro", "2008", "final", "2008", "Final", "Europass Gloria", "Adidas", undefined, "/tournament/euro-2008"),
    b("euro", "2004", "main", "2004", "Tournament", "Roteiro", "Adidas", undefined, "/tournament/euro-2004"),
    b("euro", "2000", "main", "2000", "Tournament", "Terrestra Silverstream", "Adidas", undefined, "/tournament/euro-2000"),
  ] },
  { id: "COPA", label: "Copa América", theme: "copa-2024", source: CO, balls: [
    b("copa", "2024", "main", "2024", "Tournament", "Cumbre", "Puma", undefined, "/tournament/copa-2024"), b("copa", "2024", "final", "2024", "Final", "Cumbre Final", "Puma", undefined, "/tournament/copa-2024"),
    b("copa", "2021", "main", "2021", "Tournament", "Flight", "Nike", undefined, "/tournament/copa-2021"),
    b("copa", "2019", "main", "2019", "Tournament", "Merlin Rabisco", "Nike", undefined, "/tournament/copa-2019"), b("copa", "2019", "final", "2019", "Final", "Merlin Rabisco Final (Black & Gold)", "Nike", undefined, "/tournament/copa-2019"),
    b("copa", "2016", "main", "2016", "Tournament", "Ordem Ciento", "Nike", undefined, "/tournament/copa-2016"), b("copa", "2016", "final", "2016", "Final", "Ordem Campeón", "Nike", undefined, "/tournament/copa-2016"),
    b("copa", "2015", "main", "2015", "Tournament", "Cachaña", "Nike", undefined, "/tournament/copa-2015"),
    b("copa", "2011", "main", "2011", "Tournament", "Total 90 Tracer Doma", "Nike", undefined, "/tournament/copa-2011"),
    b("copa", "2007", "main", "2007", "Tournament", "Mercurial Veloci", "Nike", undefined, "/tournament/copa-2007"),
    b("copa", "2004", "main", "2004", "Tournament", "Total 90 Aerow CSW", "Nike", undefined, "/tournament/copa-2004"),
    b("copa", "2001", "main", "2001", "Tournament", "Star", "Penalty", undefined, "/tournament/copa-2001"),
  ] },
  { id: "UNL", label: "UEFA Nations League", theme: "unl", balls: [
    b("unl", "2026-2027", "main", "2026–27", "Season ball", "Nations League 26/27 Pro", "Adidas", "unl", "/tournament/unl-2026-27"),
    b("unl", "2024-2025", "main", "2024–25", "Season ball", "Nations League 2024/25", "Adidas", "unl", "/tournament/unl-2024-25"),
    b("unl", "2022-2023", "main", "2022–23", "Season ball", "Nations League 2022/23", "Adidas", "unl", "/tournament/unl-2022-23"),
    b("unl", "2020-2021", "main", "2020–21", "Season ball", "Nations League 2020/21", "Adidas", "unl", "/tournament/unl-2020-21"),
    b("unl", "2018-2019", "main", "2018–19", "Season ball", "Nations League 2018/19", "Adidas", "unl", "/tournament/unl-2018-19"),
  ] },
  { id: "FIN", label: "Finalissima", theme: "fin-2022", balls: [b("fin", "2022", "main", "2022", "Match ball", "Al Rihla Finalissima", "Adidas", "fin-2022", "/tournament/fin-2022")] },
];

function BallCard({ ball, i }: { ball: Ball; i: number }) {
  const t = THEMES[ball.theme] ?? THEMES["wc-2026"]; const [broken, setBroken] = useState(false);
  const final = /final|knockout|semi/i.test(ball.stage);
  const body = (
    <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: Math.min(i, 6) * 0.04 }}
      className="group card relative h-full overflow-hidden p-0" style={{ borderColor: `color-mix(in srgb, ${t.primary} 45%, var(--c-border))` }}>
      <div className="relative grid aspect-square place-items-center overflow-hidden bg-white" style={{ background: `radial-gradient(circle at 50% 45%, #ffffff 0 58%, color-mix(in srgb, ${t.primary} 14%, #ffffff) 100%)` }}>
        {!broken ? <img src={ball.img} alt={`${ball.name ?? "Official match ball"}, ${ball.edition}`} loading="lazy" onError={() => setBroken(true)}
          className="h-[82%] w-[82%] object-contain drop-shadow-[0_14px_12px_rgba(0,0,0,.25)] transition duration-500 group-hover:-rotate-12 group-hover:scale-110" />
          : <span className="text-sm text-slate-500">Image unavailable</span>}
        <span className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-display text-sm font-bold text-white shadow" style={{ background: t.primary }}>{ball.edition}</span>
        {final && <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black shadow">Final</span>}
      </div>
      <div className="p-3.5">
        <div className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--c-muted)" }}>{ball.stage}</div>
        <div className="mt-0.5 font-display text-lg font-bold leading-tight">{ball.name ?? <span style={{ color: "var(--c-muted)" }}>Name not recorded</span>}</div>
        {ball.maker && <div className="text-xs" style={{ color: "var(--c-muted)" }}>{ball.maker}</div>}
      </div>
    </motion.div>);
  return ball.link ? <Link to={ball.link} className="block h-full">{body}</Link> : body;
}

export default function Balls() {
  return (
    <div>
      <PageHeader eyebrow="Equipment" title="Official match balls" subtitle="The ball of every edition in the project, with the special final balls where one was used." />
      {GROUPS.map((g) => (
        <Section key={g.id} title={g.label} hint={`${g.balls.length} ball${g.balls.length === 1 ? "" : "s"}`}
          right={g.source && <a href={g.source} target="_blank" rel="noreferrer" className="text-xs underline" style={{ color: "var(--c-muted)" }}>Wikipedia ball list</a>}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">{g.balls.map((ball, i) => <BallCard key={ball.img} ball={ball} i={i} />)}</div>
        </Section>))}
    </div>
  );
}
