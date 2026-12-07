"""UEFA Euro 2028: the qualifying draw (held 6 December 2026, Belfast). Static, sourced facts shown on the Euro 2028 'coming soon' page.
IMPORTANT: these are the QUALIFYING groups. The Euro 2028 finals group stage has not been drawn, so there are no finals groups to show.
Retrieved 2026-12-07 from the pages in SOURCES (Wikipedia read in full; the news page cross-checks the groups). Nothing here is a result or a prediction."""

SOURCES = [
    {"label": "Wikipedia: UEFA Euro 2028 qualifying", "url": "https://en.wikipedia.org/wiki/UEFA_Euro_2028_qualifying"},
    {"label": "beIN Sports: UEFA Euro 2028 qualifying groups revealed", "url": "https://www.beinsports.com/en-us/soccer/uefa-european-championship-qualifiers/articles/uefa-euro-2028-qualifying-groups-revealed-2026-12-07"},
    {"label": "Wikipedia: UEFA Euro 2028", "url": "https://en.wikipedia.org/wiki/UEFA_Euro_2028"},
]

# Placeholders are Nations League quarter-final (March 2027) outcomes that are not decided yet; they are kept as placeholders, never filled in.
QF = {"QF1": "France v Spain", "QF2": "England v Norway", "QF3": "Portugal v Netherlands", "QF4": "Germany v Belgium"}


def _ph(kind: str, qf: str) -> dict:
    return {"name": f"{kind} of {QF[qf]}", "placeholder": True, "note": f"Nations League quarter-final {qf[2]}"}


def _t(name: str) -> dict:
    return {"name": name, "placeholder": False}


GROUPS = [
    {"group": "A", "teams": [_ph("Winner", "QF1"), _t("Czech Republic"), _t("Poland"), _t("Faroe Islands")]},
    {"group": "B", "teams": [_ph("Loser", "QF1"), _t("Republic of Ireland"), _t("North Macedonia"), _t("Armenia")]},
    {"group": "C", "teams": [_ph("Winner", "QF3"), _t("Slovenia"), _t("Iceland"), _t("Bulgaria")]},
    {"group": "D", "teams": [_ph("Loser", "QF2"), _t("Serbia"), _t("Israel"), _t("Estonia")]},
    {"group": "E", "teams": [_ph("Winner", "QF2"), _t("Sweden"), _t("Romania"), _t("Belarus")]},
    {"group": "F", "teams": [_ph("Winner", "QF4"), _t("Wales"), _t("Georgia"), _t("Cyprus")]},
    {"group": "G", "teams": [_ph("Loser", "QF3"), _t("Northern Ireland"), _t("Montenegro"), _t("Luxembourg"), _t("Lithuania")]},
    {"group": "H", "teams": [_t("Greece"), _t("Hungary"), _t("Ukraine"), _t("Kazakhstan"), _t("Liechtenstein")]},
    {"group": "I", "teams": [_ph("Loser", "QF4"), _t("Turkey"), _t("Slovakia"), _t("San Marino"), _t("Azerbaijan")]},
    {"group": "J", "teams": [_t("Denmark"), _t("Switzerland"), _t("Scotland"), _t("Latvia"), _t("Malta")]},
    {"group": "K", "teams": [_t("Italy"), _t("Bosnia and Herzegovina"), _t("Albania"), _t("Finland"), _t("Andorra")]},
    {"group": "L", "teams": [_t("Croatia"), _t("Austria"), _t("Kosovo"), _t("Moldova"), _t("Gibraltar")]},
]

FACTS = {
    "title": "Euro 2028 qualifying draw",
    "drawn": "6 December 2026, Belfast (Northern Ireland)",
    "groups": GROUPS,
    "summary": "12 groups: A to F with four teams, G to L with five. Home-and-away round-robin in 2027 (10 matchdays, 26 March to 16 November 2027).",
    "qualification": "The 12 group winners and the 8 best runners-up qualify directly (20 teams); two places go to the best-ranked host nations that miss out, and the rest are decided in play-offs in March 2028.",
    "placeholders": "Four Nations League quarter-final winners are placed into groups A to F, the losers into other groups. Those quarter-finals have not been played, so the entries are placeholders until they are.",
    "hosts": "England, Republic of Ireland, Scotland and Wales host the finals (9 June to 9 July 2028, as listed by Wikipedia).",
    "finalsDraw": "The finals group stage has NOT been drawn yet: there are no Euro 2028 finals groups to show. This page will not guess them.",
    "status": "official draw held; not a result",
}
