import json
import os
import sys
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib import colors

ROOT = Path(__file__).resolve().parent

FONT_SETS = [
    (
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf",
    ),
    (
        r"C:\Windows\Fonts\times.ttf",
        r"C:\Windows\Fonts\timesbd.ttf",
        r"C:\Windows\Fonts\timesi.ttf",
    ),
    (
        r"C:\Windows\Fonts\georgia.ttf",
        r"C:\Windows\Fonts\georgiab.ttf",
        r"C:\Windows\Fonts\georgiai.ttf",
    ),
]


def register_fonts():
    for regular, bold, italic in FONT_SETS:
        if all(os.path.exists(path) for path in (regular, bold, italic)):
            pdfmetrics.registerFont(TTFont("MenuSerif", regular))
            pdfmetrics.registerFont(TTFont("MenuSerif-Bold", bold))
            pdfmetrics.registerFont(TTFont("MenuSerif-Italic", italic))
            return "MenuSerif", "MenuSerif-Bold", "MenuSerif-Italic"
    return "Times-Roman", "Times-Bold", "Times-Italic"


def load_menu():
    with open(ROOT / "data" / "menu.json", encoding="utf-8") as handle:
        return json.load(handle)


def generate_luxury_menu(filename="Menu_Seta_e_Zafferano.pdf"):
    menu = load_menu()
    regular, bold, italic = register_fonts()

    c = canvas.Canvas(filename, pagesize=A4)
    c.setTitle("Zafferano Milano — Menù")
    c.setAuthor("Zafferano Milano")

    width, height = A4
    gold = colors.HexColor("#A2855B")
    ink = colors.HexColor("#1A1A1A")
    mute = colors.HexColor("#5C564E")
    margin = 68
    y = height - 132

    def draw_header():
        c.setFillColor(ink)
        c.setFont(bold, 22)
        c.drawCentredString(width / 2, height - 62, menu["restaurant"])
        c.setFillColor(gold)
        c.setFont(regular, 10)
        c.drawCentredString(width / 2, height - 80, menu["city"])
        c.setFont(italic, 10)
        c.drawCentredString(width / 2, height - 98, menu["tagline"])
        c.setStrokeColor(gold)
        c.setLineWidth(0.6)
        c.line(margin, height - 112, width - margin, height - 112)

    def draw_footer():
        c.setFillColor(colors.HexColor("#8A8178"))
        c.setFont(regular, 8)
        c.drawCentredString(width / 2, 36, menu["address"])

    def ensure(space):
        nonlocal y
        if y - space < 64:
            draw_footer()
            c.showPage()
            draw_header()
            y = height - 140

    draw_header()

    for course in menu["courses"]:
        ensure(56)
        c.setFillColor(gold)
        c.setFont(bold, 12)
        c.drawCentredString(width / 2, y, course["label"].upper())
        y -= 26

        for dish in course["dishes"]:
            ensure(40)
            c.setFillColor(ink)
            c.setFont(bold, 12)
            c.drawString(margin, y, dish["name"])
            c.setFillColor(gold)
            c.setFont(regular, 11)
            c.drawRightString(width - margin, y, dish["price"])
            c.setFillColor(mute)
            c.setFont(italic, 9)
            c.drawString(margin, y - 14, dish["description"])
            y -= 38

        y -= 10

    draw_footer()
    c.save()
    print(f"Menù generato con successo: {filename}")


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "Menu_Seta_e_Zafferano.pdf"
    generate_luxury_menu(target)
