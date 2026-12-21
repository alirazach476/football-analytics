import { crestUrl } from "../data/crests";
import CountryFlag from "./CountryFlag";

/** Football-association crest on a light tile (the crests mix transparent and white backgrounds). Teams without a crest fall back to the national flag. */
export default function TeamCrest({ team, size = 28, className = "", plain = false }: { team?: string | null; size?: number; className?: string; plain?: boolean }) {
  const url = crestUrl(team);
  if (!url) return <CountryFlag country={team} size={Math.round(size * 1.15)} className={className} />;
  return (
    <span className={`inline-grid shrink-0 place-items-center overflow-hidden ${plain ? "" : "rounded-md bg-white/95 shadow-[0_0_0_1px_rgba(0,0,0,.12)]"} ${className}`} style={{ width: size, height: size, padding: plain ? 0 : Math.round(size * 0.08) }}>
      <img src={url} alt={`${team} football association crest`} title={team ?? ""} className="h-full w-full object-contain" loading="lazy" draggable={false} />
    </span>
  );
}
