#!/usr/bin/env python3
"""Corrections prioritaires cahier des charges — miroir statique ede-site."""

from __future__ import annotations

import re
from pathlib import Path

PUBLIC = Path(__file__).resolve().parents[1] / "public"

INSTAGRAM_LI = (
    '\t<li><a href="https://www.instagram.com/cabinetedeinternational/" '
    'target="_blank" title="Instagram">'
    '<span class="fontawesome-icon-inline"><i class="fab fa-instagram"></i></span></a></li>\n'
)

SUBSIDIARIES_FR = (
    "<p>Le cabinet dispose aujourd'hui de filiales au Burkina Faso, au Niger "
    "et en Côte d'Ivoire, renforçant son ancrage panafricain.</p>"
)

SUBSIDIARIES_EN = (
    "<p>The firm now has subsidiaries in Burkina Faso, Niger and Côte d'Ivoire, "
    "strengthening its pan-African presence.</p>"
)

TURNOVER_FR = "<span><strong>9,8&nbsp;M$</strong></span>"
TURNOVER_EN = "<span><strong>$9.8M</strong></span>"


def add_instagram(html: str) -> str:
    if "instagram.com" in html:
        return html
    pattern = (
        r'(<li><a href="https://www\.facebook\.com/cabinetedeinternationalsa/?" '
        r'target="_blank" title="Facebook">.*?</li>\n)'
    )
    return re.sub(pattern, r"\1" + INSTAGRAM_LI, html)


def apply_logo(html: str) -> str:
    html = html.replace("/themes/custom/b5custom/logo.svg", "/themes/custom/b5custom/logo.png")
    html = html.replace('alt="Accueil"', 'alt="Cabinet EDE International"')
    html = html.replace('alt="Home"', 'alt="Cabinet EDE International"')
    return html


def patch_file(path: Path) -> bool:
    original = path.read_text(encoding="utf-8")
    text = apply_logo(original)
    rel = path.relative_to(PUBLIC).as_posix()
    is_en = rel == "en.html" or rel.startswith("en/")

    text = add_instagram(text)

    if is_en:
        text = text.replace("<h2>Accès rapides</h2>", "<h2>Quick links</h2>")
        text = text.replace("<h2>À la une</h2>", "<h2>Highlights</h2>")
        text = text.replace("Our balance sheet", "Annual review")
        text = text.replace("Ivory Coast", "Côte d'Ivoire")
        text = text.replace(
            '<span class="countup">9821667</span> $',
            TURNOVER_EN,
        )
        text = re.sub(
            r"more than 20 years of expertise",
            "more than 25 years of expertise",
            text,
            flags=re.IGNORECASE,
        )
        text = re.sub(
            r"overview og EDE en figures",
            "overview of EDE in figures",
            text,
            flags=re.IGNORECASE,
        )
        text = text.replace("9821667 $", "$9.8M")
        if rel == "en.html" and SUBSIDIARIES_EN not in text:
            needle = "in line with international commitments.</p>"
            if needle in text:
                text = text.replace(
                    needle,
                    needle + SUBSIDIARIES_EN,
                    1,
                )
    else:
        text = re.sub(
            r"plus de <span class=\"custom-highlight\"><strong>20 ans</strong></span>",
            'plus de <span class="custom-highlight"><strong>25 ans</strong></span>',
            text,
        )
        text = re.sub(
            r"plus de 20 ans d(?:&#039;|')expertise",
            "plus de 25 ans d'expertise",
            text,
            flags=re.IGNORECASE,
        )
        text = text.replace(
            "plus de 20 ans d&#039;expertise",
            "plus de 25 ans d&#039;expertise",
        )
        text = text.replace(
            '<span class="countup">9821667</span> $',
            TURNOVER_FR,
        )
        text = text.replace("9821667 $", "9,8 M$")
        if rel == "fr.html" and SUBSIDIARIES_FR not in text:
            needle = "engagements internationaux.</p>"
            if needle in text:
                text = text.replace(needle, needle + SUBSIDIARIES_FR, 1)

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def main() -> None:
    changed = 0
    for path in sorted(PUBLIC.rglob("*.html")):
        if patch_file(path):
            changed += 1
    print(f"Patched {changed} HTML file(s).")


if __name__ == "__main__":
    main()
