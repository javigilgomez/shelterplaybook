# Shelter Playbook

Static site in English (U.S.) about practical home emergency preparedness: [shelterplaybook.com](https://shelterplaybook.com).

Stack: [Astro](https://astro.build), fully static. Playwright generates the printable A4 PDFs and the Open Graph images during the build.

## Layout

| Section | URL | Content |
| --- | --- | --- |
| Playbooks | `/playbooks/` | What to do while an emergency is happening (blackout, hurricane, winter storm, wildfire, flood...). |
| Guides | `/guides/` | Gear guides: generators, power stations, water filters, NOAA radios, flashlights and more. |
| Checklists | `/checklists/` | Printable checklists for go-bags, a 14-day supply, the car, pets and evacuation. |
| Calculator | `/calculator/` | Free water and food calculator by number of people, days and pets. |

## Development

```bash
npm install
npm run dev
npm run build
```
