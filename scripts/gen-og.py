#!/usr/bin/env python3
"""Shelter Playbook: OG cards 1200x630 + favicons/icons. Run: python3 scripts/gen-og.py (writes to public/)."""
import os, glob
from PIL import Image, ImageDraw, ImageFont
SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); PUB = os.path.join(SITE, 'public')
def find_font(name):
    for f in glob.glob('/usr/share/fonts/truetype/**/' + name, recursive=True): return f
    raise SystemExit('font missing ' + name)
BRI = find_font('BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf'); INT = find_font('Inter-VariableFont_opsz,wght.ttf')
def bri(size, w=800):
    f = ImageFont.truetype(BRI, size); f.set_variation_by_axes([min(96, max(12, size / 2)), w, 100]); return f
def inter(size, w=700):
    f = ImageFont.truetype(INT, size); f.set_variation_by_axes([min(32, max(14, size / 2)), w]); return f
W, H, S, M = 1200, 630, 2, 72
AMBER, SAND, WHITE, PINE = '#F2A33A', '#E5DDCB', '#FFFFFF', '#14352F'
CARDS = [
 ('home', 'EMERGENCY PREPAREDNESS', 'Be the calm household when the lights go out'),
 ('calculator', 'FREE TOOL', 'Emergency Water & Food Calculator'),
 ('guides', 'GUIDES', 'Practical emergency preparedness guides'),
 ('guides-72-hour-emergency-kit', 'GUIDE · 72-HOUR KIT', 'Complete 72-Hour Emergency Kit & Go-Bag Checklist'),
 ('guides-home-blackout-guide', 'GUIDE · BLACKOUT', 'Home Blackout Preparedness: First 72 Hours Without Power'),
 ('guides-emergency-water-storage', 'GUIDE · WATER', 'Emergency Water Storage & Filtration: How Much You Need'),
 ('guides-emergency-food-pantry', 'GUIDE · FOOD', '14-Day Emergency Pantry: No-Cook Meals, Shelf Life & Rotation'),
 ('guides-portable-power-stations', 'GUIDE · BACKUP POWER', 'Portable Power Stations & Home Backup Power: Sizing Guide'),
 ('guides-emergency-radios-comms', 'GUIDE · RADIOS & COMMS', 'Emergency Radios & Off-Grid Comms: NOAA, AM/FM & Hand-Crank'),
 ('guides-hurricane-prep-guide', 'GUIDE · HURRICANES', 'Hurricane & Tropical Storm Preparedness: 7-Day Plan'),
 ('guides-winter-storm-power-outage', 'GUIDE · WINTER STORMS', 'Winter Storm & Freeze Power Outage Guide'),
 ('guides-apartment-emergency-kit', 'GUIDE · APARTMENTS', 'Apartment & Renter Emergency Preparedness'),
 ('guides-car-emergency-kit', 'GUIDE · CAR KIT', 'Car & Highway Emergency Kit: Year-Round & Winter'),
 ('guides-pet-emergency-kit', 'GUIDE · PETS', 'Pet Emergency Preparedness: 7-Day Kit for Dogs & Cats'),
 ('guides-family-emergency-plan', 'FREE PRINTABLE · FAMILY PLAN', 'Family Emergency Plan & Wallet Card Builder'),
 ('playbooks', 'HAPPENING RIGHT NOW?', 'Emergency action playbooks: what to do right now'),
 ('playbooks-power-outage', 'PLAYBOOK · POWER OUTAGE', 'Power outage happening now: step-by-step playbook'),
 ('playbooks-hurricane', 'PLAYBOOK · HURRICANE', 'Hurricane or tropical storm warning now: what to do'),
 ('playbooks-winter-storm', 'PLAYBOOK · WINTER STORM', 'Winter storm or freeze outage now: stay warm & safe'),
 ('playbooks-wildfire-smoke', 'PLAYBOOK · WILDFIRE & SMOKE', 'Wildfire alert or heavy smoke now: Ready, Set, Go'),
 ('playbooks-boil-water-advisory', 'PLAYBOOK · BOIL WATER', 'Boil water advisory now: boil times & bleach drops'),
 ('playbooks-earthquake', 'PLAYBOOK · EARTHQUAKE', 'Earthquake just hit: Drop, Cover, Hold On & after'),
 ('playbooks-nuclear-emergency', 'PLAYBOOK · NUCLEAR EMERGENCY', 'Nuclear alert: Get Inside, Stay Inside, Stay Tuned'),
 ('playbooks-solar-storm', 'PLAYBOOK · SOLAR STORM', 'Solar flare or geomagnetic storm: what to do and how to prepare'),
 ('gear', 'RECOMMENDED GEAR', 'Recommended emergency gear: water, power, radios & first aid'),
 ('checklists', 'FREE PRINTABLES', 'Printable emergency checklists: go-bag, home, car, pet'),
 ('gear-best-portable-power-stations', 'GEAR · BUYING COMPARISON', 'Best Portable Power Stations: Jackery vs EcoFlow vs Anker'),
 ('gear-best-emergency-water-filters', 'GEAR · BUYING COMPARISON', 'Best Emergency Water Filters & Storage: Sawyer vs LifeStraw'),
 ('gear-best-noaa-weather-radios', 'GEAR · BUYING COMPARISON', 'Best NOAA Weather Radios & Walkie-Talkies'),
 ('gear-best-emergency-food-kits', 'GEAR · BUYING COMPARISON', 'Best Emergency Food Supplies & Off-Grid Cooking'),
 ('gear-best-carbon-monoxide-detectors', 'GEAR · BUYING COMPARISON', 'Best Battery CO Detectors for Power Outages'),
 ('gear-best-car-jump-starters', 'GEAR · BUYING COMPARISON', 'Best Car Jump Starters & Roadside Emergency Gear'),
 ('guides-earthquake-preparedness-guide', 'GUIDE · EARTHQUAKES', 'Earthquake Preparedness Guide: Home Securing, Supplies & Aftershocks'),
 ('guides-flood-preparation-checklist', 'GUIDE · FLOODS', 'Flood & Flash Flood Preparedness Checklist: Before, During & Cleanup'),
 ('guides-hurricane-evacuation-checklist', 'GUIDE · HURRICANES', 'Hurricane Evacuation Checklist: 72-48-24 Hour Timeline & What to Pack'),
 ('guides-home-first-aid-kit-guide', 'GUIDE · FIRST AID', 'Home & Emergency First Aid Kit Guide: Medications & Trauma Basics'),
 ('guides-wildfire-evacuation-checklist', 'GUIDE · WILDFIRE', 'Wildfire Evacuation Checklist & Smoke Prep: Ready, Set, Go'),
 ('guides-tornado-shelter-plan', 'GUIDE · TORNADOES', 'Tornado Safe Room & Shelter Plan: Basement, Interior Room & Alerts'),
 ('guides-heat-wave-blackout-prep', 'GUIDE · EXTREME HEAT', 'Extreme Heat & Summer Blackout Guide: Cooling Without AC'),
 ('guides-emergency-documents-grab-folder', 'GUIDE · DOCUMENTS', 'Emergency Documents & Financial Grab Folder'),
 ('guides-generator-safety-transfer-switch', 'GUIDE · GENERATORS', 'Portable Generator Safety, Sizing & CO Prevention'),
 ('gear-best-solar-panels-for-power-stations', 'GEAR · BUYING COMPARISON', 'Best Portable Solar Panels for Power Stations'),
 ('gear-best-first-aid-kits', 'GEAR · BUYING COMPARISON', 'Best Home & Trauma First Aid Kits'),
 ('power-calculator', 'FREE TOOL · POWER CALCULATOR', 'Blackout Power Station & Generator Sizing Calculator'),
 ('gear-best-flashlights-lanterns', 'GEAR · BUYING COMPARISON', 'Best Emergency Flashlights & LED Lanterns'),
 ('gear-best-portable-generators', 'GEAR · BUYING COMPARISON', 'Best Dual-Fuel & Inverter Portable Generators'),
 ('guides-cpap-medical-power-outage', 'GUIDE · MEDICAL POWER', 'CPAP, Oxygen & Refrigerated Medications in a Power Outage'),
 ('guides-blackout-food-safety-fridge-freezer', 'GUIDE · FOOD SAFETY', 'Fridge & Freezer Food Safety During a Power Outage'),
 ('about', 'ABOUT', 'Practical preparedness that works anywhere'),
 ('disclosure', 'DISCLOSURE', 'Affiliate & Editorial Disclosure'),
 ('privacy', 'PRIVACY', 'Privacy Policy'),
]
def house(d, x, y, s, fill=AMBER, bg='#1E4A3F'):
    d.rounded_rectangle([x, y, x + 64 * s, y + 64 * s], radius=14 * s, fill=bg)
    d.polygon([(x + 32 * s, y + 12 * s), (x + 10 * s, y + 30 * s), (x + 16 * s, y + 30 * s), (x + 16 * s, y + 50 * s), (x + 48 * s, y + 50 * s), (x + 48 * s, y + 30 * s), (x + 54 * s, y + 30 * s)], fill=fill)
    d.rectangle([x + 26 * s, y + 38 * s, x + 38 * s, y + 50 * s], fill=bg)
def wrap(t, f, mw):
    L, c = [], ''
    for w in t.split():
        n = (c + ' ' + w).strip()
        if f.getlength(n) <= mw: c = n
        else: L.append(c); c = w
    if c: L.append(c)
    return L
def card(kick, title):
    im = Image.composite(Image.new('RGB', (W * S, H * S), (9, 29, 25)), Image.new('RGB', (W * S, H * S), (20, 53, 47)), Image.linear_gradient('L').resize((W * S, H * S)))
    d = ImageDraw.Draw(im)
    cx, cy = 1050 * S, 470 * S
    for r in (300, 230, 160): d.ellipse([cx - r * S, cy - r * S, cx + r * S, cy + r * S], outline=(30, 72, 63), width=3 * S)
    kf = inter(24 * S, 800); tw = kf.getlength(kick) + 3 * S * len(kick)
    d.rounded_rectangle([M * S, 52 * S, M * S + tw + 44 * S, 106 * S], radius=8 * S, fill=AMBER)
    x = (M + 22) * S
    for ch in kick: d.text((x, 64 * S), ch, font=kf, fill=PINE); x += kf.getlength(ch) + 3 * S
    for size in range(80, 46, -2):
        f = bri(size * S); lines = wrap(title, f, (W - 2 * M - 40) * S); lh = int(size * 1.1)
        if len(lines) * lh <= 320: break
    y = 160 * S
    d.rectangle([(M - 28) * S, y + 6 * S, (M - 20) * S, y + (len(lines) * lh - 8) * S], fill=AMBER)
    for l in lines: d.text((M * S, y), l, font=f, fill=WHITE); y += lh * S
    d.rectangle([M * S, 520 * S, (W - M) * S, 522 * S], fill=(58, 90, 80))
    house(d, M * S, 542 * S, 0.85 * S)
    bf = bri(32 * S); d.text(((M + 70) * S, 550 * S), 'Shelter', font=bf, fill=WHITE)
    d.text(((M + 70) * S + bf.getlength('Shelter '), 550 * S), 'Playbook', font=bf, fill=AMBER)
    df = inter(28 * S, 600); d.text(((W - M) * S - df.getlength('shelterplaybook.com'), 556 * S), 'shelterplaybook.com', font=df, fill=SAND)
    return im.resize((W, H), Image.LANCZOS)
os.makedirs(os.path.join(PUB, 'og'), exist_ok=True)
import sys
ONLY = sys.argv[1:]
for slug, k, t in CARDS:
    if ONLY and slug not in ONLY: continue
    p = os.path.join(PUB, 'og', slug + '.png'); card(k, t).save(p, 'PNG', optimize=True); print(slug, os.path.getsize(p) // 1024, 'kB')
for n, s in ([] if ONLY else [('favicon-48.png', 48), ('apple-touch-icon.png', 180), ('icon-192.png', 192), ('icon-512.png', 512)]):
    im = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); house(ImageDraw.Draw(im), 0, 0, 8); im.resize((s, s), Image.LANCZOS).save(os.path.join(PUB, n))
