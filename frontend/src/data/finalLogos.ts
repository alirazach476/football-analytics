// "The Final" artwork per edition (public/finals/<season id>.webp). Shown only on the Final match page (not the third-place match).
const HAVE = new Set("wc-1998 wc-2002 wc-2006 wc-2010 wc-2014 wc-2018 wc-2022 wc-2026 euro-2000 euro-2004 euro-2008 euro-2012 euro-2016 euro-2020 euro-2024 copa-2001 copa-2004 copa-2007 copa-2011 copa-2015 copa-2016 copa-2019 copa-2021 copa-2024 unl-2018-19 unl-2020-21 unl-2022-23 unl-2024-25".split(" "));
export function finalLogo(seasonId?: string | null, stage?: string | null): string | null {
  const k = (seasonId ?? "").toLowerCase();
  return stage === "Final" && HAVE.has(k) ? `/finals/${k}.webp` : null;
}
