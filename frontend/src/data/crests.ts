import crests from "./crests.json";
import { norm } from "./countries";

// Football-association crests (public/crests/<slug>.<ext>), one per national team. Spellings that differ from the file names are aliased.
const FILES = crests as Record<string, string>;
const slug = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ALIAS: Record<string, string> = { [norm("Turkey")]: "turkiye", [norm("Türkiye")]: "turkiye", [norm("Czechia")]: "czech-republic", [norm("Cote d'Ivoire")]: "ivory-coast", [norm("Korea Republic")]: "south-korea", [norm("USA")]: "united-states", [norm("Cabo Verde")]: "cape-verde", [norm("Ireland")]: "republic-of-ireland" };
export function crestUrl(team?: string | null): string | null {
  if (!team) return null;
  const s = ALIAS[norm(team)] ?? slug(team);
  return FILES[s] ? `/crests/${s}.${FILES[s]}` : null;
}
