export interface Phase { id: string; label: string; sub: string; steps: string[] }
export interface PBTable { caption: string; head: string[]; rows: string[][]; note?: string }
export interface Playbook { slug: string; href: string; short: string; pill: string; title: string; h1: string; desc: string; sit: string; tone: string; icon: string; og: string; call: string; phases: Phase[]; dos: string[]; donts: string[]; table?: PBTable; faq: { q: string; a: string }[]; guides: string[] }
const I = (d: string) => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
export const PB_ICONS: Record<string, string> = {
  power: I('<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>'),
  hurricane: I('<path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path d="M15 6.5C13 4 9 3.5 6 5M9 17.5c2 2.5 6 3 9 1.5M6.5 9C4 11 3.5 15 5 18M17.5 15c2.5-2 3-6 1.5-9"/>'),
  winter: I('<path d="M12 2v20M4.9 6l14.2 12M19.1 6 4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),
  fire: I('<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-9.5-1.5 2-2 3.5-2 5-1.5-1-3-3.5-3-6.5C7 6.5 5 10 5 15c0 4.3 3 7 7 7z"/>'),
  water: I('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>'),
  nuclear: I('<circle cx="12" cy="12" r="1.3"/><g><path d="M7.5 4.2A9 9 0 0 1 16.5 4.2L13.6 9.23A3.2 3.2 0 0 0 10.4 9.23Z"/></g><path transform="rotate(120 12 12)" d="M7.5 4.2A9 9 0 0 1 16.5 4.2L13.6 9.23A3.2 3.2 0 0 0 10.4 9.23Z"/><path transform="rotate(240 12 12)" d="M7.5 4.2A9 9 0 0 1 16.5 4.2L13.6 9.23A3.2 3.2 0 0 0 10.4 9.23Z"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),
  quake: I('<path d="M2 12h4l2-5 3 10 3-14 3 13 2-4h3"/>'),
};
export const PLAYBOOKS: Playbook[] = [
{ slug: 'power-outage', href: '/playbooks/power-outage/', short: 'Power Outage', pill: 'Power outage', tone: 'amber', icon: 'power', og: '/og/playbooks-power-outage.png',
  title: 'Power Outage Right Now: What to Do in the First 15 Minutes, Hours & Days',
  h1: 'Power outage happening now: step-by-step playbook',
  desc: 'The power just went out. What to do in the first 15 minutes, the next 6 hours and beyond 24 hours: food safety clock, generator and CO safety, medical devices and reporting the outage.',
  sit: 'The lights are out at home, in your building or across the neighborhood.',
  call: 'Call 911 if someone depends on powered medical equipment and has no backup, if you see a downed power line, or if a CO alarm sounds and anyone feels dizzy, nauseous or confused.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Light, safety, information', steps: [
      'Grab a <b>headlamp or flashlight</b>, not candles. Check that everyone is OK and nobody is stuck in an elevator.',
      'Look outside: are the neighbors dark too? If only your home is out, check your <b>breaker panel</b> before calling anyone.',
      '<b>Report the outage</b> to your utility by app, text or its outage line. Never assume someone else already did.',
      'If anyone uses <b>oxygen, a CPAP, a powered wheelchair or refrigerated medication</b>, switch to backup power now and decide where they will go if the outage drags on.',
      '<b>Unplug sensitive electronics</b> (TV, computer, router if not on a battery) to protect them from a surge when power returns. Leave one lamp switched on so you know when it is back.',
      'Write down the time the power went out. It starts your <b>food safety clock</b>: fridge 4 hours, freezer 24–48 hours.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Food, comms, comfort', steps: [
      'Keep the <b>fridge and freezer doors shut</b>. Every opening shortens the 4-hour fridge window.',
      'Switch phones to <b>low-power mode</b> and charge them from a power bank or the car (engine running outside, never in a closed garage).',
      'Tune a <b>battery or hand-crank radio</b> to local news for restoration estimates and warnings.',
      'If it is hot, move everyone to the coolest room and drink water regularly. If it is cold, close off unused rooms and layer up.',
      'Running a generator? Place it <b>outdoors, at least 20 ft / 6 m</b> from doors, windows and vents, and test your battery CO alarm.',
      'Check on neighbors who live alone, are older, or rely on medical devices.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Decide, discard, restore', steps: [
      'After <b>4 hours</b> without power, move fridge food that must stay cold into a cooler with ice. A thermometer should read <b>40 °F / 4 °C or below</b>.',
      'Throw out perishable food (meat, dairy, leftovers, cut fruit) that has been <b>above 40 °F / 4 °C for 2 hours or more</b>. When in doubt, throw it out.',
      'A full freezer holds about <b>48 hours</b>, half-full about <b>24 hours</b>. Food that still has ice crystals or is at 40 °F or below can be refrozen.',
      'Plan where to go if power is not back by day 2–3: a relative, a hotel, or a public cooling or warming center.',
      'When power returns, plug devices back in <b>one at a time</b> over a few minutes, and reset clocks, alarms and the fridge.',
      'Restock what you used: batteries, water and no-cook food.' ] },
  ],
  table: { caption: 'Food safety clock (USDA guidance)', head: ['Appliance', 'Doors kept closed', 'Then'], rows: [['Refrigerator', 'About 4 hours', 'Move perishables to a cooler with ice, or discard if above 40 °F / 4 °C for 2+ hours'], ['Full freezer', 'About 48 hours', 'Refreeze if ice crystals remain or ≤ 40 °F / 4 °C'], ['Half-full freezer', 'About 24 hours', 'Same rule: check with a thermometer, never by taste']] },
  dos: ['Use LED lanterns and headlamps', 'Keep fridge and freezer closed', 'Report the outage to your utility', 'Put a battery CO alarm on every sleeping level', 'Plug things back in one at a time'],
  donts: ['Run a generator, grill or camp stove indoors or in the garage', 'Back-feed a generator into a wall outlet', 'Touch or drive over downed lines', 'Taste food to check if it is safe', 'Use candles near curtains or kids'],
  faq: [
    { q: 'How long is food safe in the fridge during a power outage?', a: 'About 4 hours if the door stays closed. After that, perishable food that has been above 40 °F / 4 °C for 2 hours or more should be thrown out.' },
    { q: 'How far from the house should a generator be?', a: 'Outdoors and at least 20 feet (6 meters) from doors, windows and vents, pointed away from the house. Never in a garage, even with the door open, and always with a working CO alarm inside.' },
    { q: 'Should I unplug appliances during an outage?', a: 'Unplug sensitive electronics such as computers and TVs to protect them from a surge when power comes back. Leave one light switched on so you notice when power returns.' },
    { q: 'Who do I call to report a power outage?', a: 'Your electric utility, through its app, text service or outage phone line, which is printed on your bill. Call 911 only for emergencies such as downed lines or medical problems.' },
  ],
  guides: ['/guides/home-blackout-guide/', '/guides/portable-power-stations/', '/guides/emergency-food-pantry/'] },
{ slug: 'hurricane', href: '/playbooks/hurricane/', short: 'Hurricane / Tropical Storm', pill: 'Hurricane', tone: 'blue', icon: 'hurricane', og: '/og/playbooks-hurricane.png',
  title: 'Hurricane Warning Now: Watch vs Warning, Shelter & After-Storm Checklist',
  h1: 'Hurricane or tropical storm warning now: step-by-step playbook',
  desc: 'A hurricane watch or warning is in effect. What to do now, when the storm hits and in the aftermath: evacuation, safe room, floodwater, downed lines and carbon monoxide.',
  sit: 'A hurricane watch or warning has been issued for your area, or the storm is already here.',
  call: 'Call 911 if you are trapped by rising water, someone is injured, or you see fire or a gas leak. During the height of the storm, responders may not be able to reach you, which is why evacuating when told to matters.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Know what the alert means', steps: [
      '<b>Watch</b> = hurricane conditions are <b>possible</b> within about 48 hours. <b>Warning</b> = conditions are <b>expected</b> within about 36 hours. Treat a warning as "finish preparing now".',
      'Look up your <b>evacuation zone</b> on your county or state emergency website. If officials order you to evacuate, go.',
      'Turn on <b>Wireless Emergency Alerts</b>, tune a NOAA Weather Radio, and follow your local emergency management office.',
      'Text your <b>out-of-area contact</b> your plan: staying or leaving, and where to.',
      'Fill vehicles with fuel, withdraw some cash, and start charging every phone, power bank and power station.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Prepare or leave', steps: [
      'Leaving? Grab go-bags, medications, documents and pets and <b>leave early</b> by the official route. Do not wait for the wind.',
      'Staying? Store <b>1 gal / 3.8 L of water per person per day for 7 days</b>, and fill bathtubs for flushing.',
      'Bring in or tie down outdoor furniture, grills and trash cans. Close storm shutters or board windows if you planned to.',
      'Set the fridge and freezer to their coldest settings, and freeze water bottles to keep food cold longer.',
      'Choose your <b>shelter spot</b>: a small interior room, closet or hallway on the lowest floor that will not flood, away from windows.',
      'Photograph your home and belongings for insurance before the storm arrives.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Landfall and aftermath', steps: [
      'During <b>landfall</b>, stay in your interior room. If the wind suddenly stops, you may be in the <b>eye</b>: stay inside, the other side is coming.',
      'Do not go out until officials say the storm has passed. <b>Never walk, swim or drive through floodwater</b>: 6 in / 15 cm of moving water can knock you down and 12 in / 30 cm can sweep away a car.',
      'Stay far from <b>downed power lines</b> and anything touching them. Report them to the utility or 911.',
      'Generators run <b>outdoors only, 20+ ft / 6 m</b> from the home. Most hurricane deaths after landfall involve CO, floodwater, falls and chainsaws, not the storm itself.',
      'Boil or treat water until your utility says tap water is safe, and throw out food that touched floodwater.',
      'Document damage with photos before cleanup, and wear boots, gloves and an N95 when handling debris or mold.' ] },
  ],
  table: { caption: 'Alert levels at a glance (National Hurricane Center)', head: ['Stage', 'What it means', 'Your move'], rows: [['Hurricane watch', 'Conditions possible within ~48 h', 'Review plan, fuel up, check supplies'], ['Hurricane warning', 'Conditions expected within ~36 h', 'Finish prep or evacuate if ordered'], ['Landfall', 'Storm center crosses the coast', 'Shelter in an interior room, stay off roads'], ['Aftermath', 'Wind drops, flooding and outages remain', 'Avoid floodwater and lines, CO safety']] },
  dos: ['Leave when officials say so', 'Shelter in a windowless interior room', 'Keep a NOAA radio and charged power banks', 'Text instead of calling', 'Photograph damage for insurance'],
  donts: ['Drive around barricades or through water', 'Go outside during the eye', 'Run generators in the garage or on a porch', 'Touch wet electrical equipment', 'Eat food that touched floodwater'],
  faq: [
    { q: 'What is the difference between a hurricane watch and a warning?', a: 'A watch means hurricane conditions are possible in the area, usually issued about 48 hours ahead. A warning means hurricane conditions are expected, usually about 36 hours ahead, so preparations should be finished or you should leave if told to.' },
    { q: 'Where is the safest place in a house during a hurricane?', a: 'A small interior room, closet or hallway on the lowest floor that is not at risk of flooding, away from windows, skylights and glass doors. If you are in a flood or surge zone, the safest place is somewhere else: evacuate.' },
    { q: 'Is it safe to drive through a little bit of floodwater?', a: 'No. Water depth is hard to judge and roads underneath may be washed out. About 12 inches of moving water can carry away most cars. Turn around, don\'t drown.' },
    { q: 'When can I go back home after a hurricane?', a: 'Only when local officials say it is safe. Watch for downed lines, weakened structures, gas smells and floodwater, and enter in daylight.' },
  ],
  guides: ['/guides/hurricane-prep-guide/', '/guides/family-emergency-plan/', '/guides/emergency-water-storage/'] },
{ slug: 'winter-storm', href: '/playbooks/winter-storm/', short: 'Winter Storm & Freeze', pill: 'Winter storm', tone: 'ice', icon: 'winter', og: '/og/playbooks-winter-storm.png',
  title: 'Winter Storm Power Outage Now: Stay Warm, Stop Frozen Pipes & CO Safety',
  h1: 'Winter storm or freeze outage now: step-by-step playbook',
  desc: 'Ice or snow knocked out your heat or power. What to do now: set up one warm room, stop pipes from bursting, layer safely and avoid carbon monoxide.',
  sit: 'A winter storm or hard freeze has hit and you have lost heat, power, or both.',
  call: 'Call 911 for signs of hypothermia (intense shivering that stops, confusion, slurred speech, drowsiness), frostbite on a child, or anyone who feels sick when a CO alarm sounds.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Hold the heat', steps: [
      'Pick <b>one warm room</b>: small, interior, few windows. Close the doors to every other room.',
      'Put on layers now: <b>base layer, insulating layer, hat and wool socks</b>. Dry clothing matters more than thick clothing.',
      'Close curtains and blinds, and block drafts under doors with towels.',
      'Check that your <b>battery CO alarm</b> works. Make the rule clear for everyone: <b>no oven, gas stove, grill or charcoal for heat. Ever.</b>',
      'Report the outage to your utility and note the time for your food safety clock.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Protect pipes and people', steps: [
      '<b>Let faucets drip</b> on outside walls, and open kitchen and bathroom cabinet doors so room air reaches the pipes.',
      'Find your <b>main water shut-off</b> now, before a pipe bursts. Put a flashlight next to it.',
      'Gather everyone into the warm room with sleeping bags, blankets and pets. Body heat in one small space adds up.',
      'Eat and drink regularly: calories keep you warm. Warm (not alcoholic) drinks from a thermos help.',
      'Keep phones and power banks in an <b>inside pocket</b>: cold drains lithium batteries fast.',
      'Using a generator or a car to charge? Outdoors only, 20+ ft / 6 m from the home, and never with the car in a closed garage.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Decide and recover', steps: [
      'If the warm room drops toward <b>50 °F / 10 °C</b>, or you have babies, older adults or medical needs, go to a warming center, friend or hotel while roads allow.',
      'Watch for <b>hypothermia</b> (shivering, confusion, slurred speech) and <b>frostbite</b> (numb, white or grayish skin on fingers, toes, ears and nose).',
      'If a pipe bursts, <b>shut off the main water valve</b> first, then the power to that area if water is near outlets.',
      'Thaw frozen pipes slowly with a hair dryer or warm towels, never with an open flame.',
      'Clear snow away from furnace, dryer and generator vents so exhaust cannot back up indoors.',
      'When power returns, turn heat on gradually and check the house for leaks as pipes thaw.' ] },
  ],
  dos: ['Heat one small room, not the house', 'Drip faucets and open sink cabinets', 'Wear hats, wool socks and dry layers', 'Keep a battery CO alarm in the warm room', 'Move to a warming center if it gets too cold'],
  donts: ['Heat with an oven, gas stove, grill or charcoal', 'Run a generator or car in a garage', 'Thaw pipes with a torch or open flame', 'Drink alcohol to warm up', 'Charge lithium batteries below 32 °F / 0 °C'],
  faq: [
    { q: 'How do I keep pipes from freezing when the power is out?', a: 'Let faucets on outside walls drip, open cabinet doors under sinks, and keep the house as warm as you safely can. Know where your main water shut-off is so you can stop the flow quickly if a pipe bursts.' },
    { q: 'Can I use my gas oven or stove to heat the house?', a: 'No. Ovens, stoves, grills and charcoal produce carbon monoxide, which is invisible and odorless and kills people every winter. Use layers, sleeping bags and one warm room instead, and keep a battery CO alarm on.' },
    { q: 'How cold is too cold to stay at home?', a: 'If your warmest room falls toward about 50 °F / 10 °C, or anyone vulnerable is in the home, move to a warming center, friends or a hotel while it is still safe to travel.' },
  ],
  guides: ['/guides/winter-storm-power-outage/', '/guides/home-blackout-guide/', '/guides/car-emergency-kit/'] },
{ slug: 'wildfire-smoke', href: '/playbooks/wildfire-smoke/', short: 'Wildfire or Heavy Smoke', pill: 'Wildfire', tone: 'coral', icon: 'fire', og: '/og/playbooks-wildfire-smoke.png',
  title: 'Wildfire Evacuation or Heavy Smoke Now: Ready, Set, Go Playbook',
  h1: 'Wildfire alert or heavy smoke now: step-by-step playbook',
  desc: 'A wildfire is near or smoke is thick. Ready/Set/Go evacuation levels, a 10-minute grab list, how to seal the house, and how to build a clean-air room with a HEPA or Corsi-Rosenthal filter.',
  sit: 'There is a fire evacuation alert in your area, or wildfire smoke is filling the air.',
  call: 'Call 911 if you see fire near homes, if you are trapped, or if someone has trouble breathing, chest pain or severe coughing from smoke.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Know your level, grab and go', steps: [
      'Check your county alert system for your zone. <b>Ready</b> = prepare, <b>Set</b> = be ready to leave at a moment\'s notice, <b>Go</b> = leave now.',
      'Run the <b>10-minute grab list</b>: people and pets, go-bags, medications and glasses, phones and chargers, wallet and ID, important documents, laptop or hard drive.',
      'Put on long sleeves, long pants, sturdy shoes, and an <b>N95</b> if there is smoke.',
      'Park your car <b>facing out</b>, windows up, keys in an agreed spot.',
      'Text your out-of-area contact your route and destination.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Leave early or seal the house', steps: [
      'Told to go? <b>Leave immediately</b> by the official route. Do not wait to see flames. Smoke and traffic make late exits dangerous.',
      'Before leaving, if there is time: close all windows and doors (unlocked for firefighters only if officials ask), move flammable furniture away from windows, and leave exterior lights on so crews can see your home.',
      'Staying because only smoke is affecting you? <b>Close windows, doors and fireplace dampers</b>, and set central AC or window units to <b>recirculate</b>.',
      'Make a <b>clean-air room</b>: one bedroom with a HEPA air purifier sized for the room, or a <b>Corsi-Rosenthal box</b> (a box fan with four MERV-13 filters taped into a cube).',
      'Do not add indoor pollution: no candles, frying, vacuuming or smoking.',
      'Check the <b>AQI</b> (AirNow.gov) and keep children, older adults, pregnant people and anyone with asthma or heart disease indoors.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Stay safe, return carefully', steps: [
      'Stay where you are safe until officials say your zone has reopened.',
      'Swap HVAC and purifier filters when they look gray. Smoke loads them quickly.',
      'If you go outside in smoke, wear a well-fitted N95. Cloth and surgical masks do little against smoke particles.',
      'Returning home? Watch for hot spots, ash pits, downed lines and damaged trees. Wear boots, gloves and an N95.',
      'Do not eat food or drink water exposed to fire, heat or soot until checked. Follow your utility\'s water advisories.',
      'Photograph damage and contact your insurer before cleanup.' ] },
  ],
  dos: ['Leave as soon as you are told to go', 'Wear an N95 in smoke', 'Recirculate AC and keep windows shut', 'Run a HEPA or Corsi-Rosenthal filter in one room', 'Park facing out, ready to drive'],
  donts: ['Wait to see flames before leaving', 'Rely on cloth masks for smoke', 'Return home before the all-clear', 'Run candles, fryers or vacuums in smoke', 'Exercise outdoors when AQI is unhealthy'],
  faq: [
    { q: 'What do Ready, Set, Go mean in a wildfire?', a: 'Ready means prepare your home, plan and go-bags before fire threatens. Set means a fire is nearby: be packed and ready to leave at a moment\'s notice. Go means leave immediately when officials tell you to.' },
    { q: 'What is a Corsi-Rosenthal box?', a: 'A do-it-yourself air cleaner made from a 20-inch box fan and four MERV-13 furnace filters taped together into a cube, with the fan on top blowing out. Studies show it removes a large share of smoke particles in a room for a fraction of the cost of a commercial purifier.' },
    { q: 'Do masks help with wildfire smoke?', a: 'A well-fitted N95 or KN95 respirator filters fine smoke particles. Cloth masks, bandanas and surgical masks do not protect well against smoke.' },
  ],
  guides: ['/guides/wildfire-evacuation-checklist/', '/guides/72-hour-emergency-kit/', '/guides/family-emergency-plan/'] },
{ slug: 'boil-water-advisory', href: '/playbooks/boil-water-advisory/', short: 'Boil Water Advisory', pill: 'Boil water', tone: 'teal', icon: 'water', og: '/og/playbooks-boil-water-advisory.png',
  title: 'Boil Water Advisory Now: How Long to Boil, Bleach Drops & What Is Safe',
  h1: 'Boil water advisory now: step-by-step playbook',
  desc: 'Your utility issued a boil water advisory. How long to boil, a bleach drop table for 6% and 8.25% bleach, safe toothbrushing, dishes and infant formula, and how to flush pipes when it is lifted.',
  sit: 'Your water utility or health department told you to boil tap water before using it.',
  call: 'Call your doctor, or 911 in an emergency, for severe diarrhea, vomiting, signs of dehydration or illness in babies, older adults or people with weak immune systems.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Stop drinking the tap', steps: [
      'Read the advisory: note the <b>affected area</b> and whether it is a boil notice or a <b>do-not-use</b> notice (boiling does not fix chemical contamination).',
      'Put a note or tape on faucets and the fridge water dispenser so nobody forgets. <b>Turn off the ice maker</b> and throw out existing ice.',
      'Use <b>bottled or stored water</b> for drinking right now.',
      'Bring water to a <b>rolling boil for 1 minute</b> (<b>3 minutes above 6,500 ft / 2,000 m</b>), let it cool, and store it in clean, covered containers.',
      'Tell everyone in the house, including kids and guests.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Everyday tasks, done safely', steps: [
      '<b>Drinking, cooking, coffee, ice and washing produce</b>: boiled, bottled or properly disinfected water only.',
      '<b>Brushing teeth</b>: boiled or bottled water.',
      '<b>Infant formula</b>: use ready-to-feed formula, or bottled or boiled water cooled before mixing. Ask your pediatrician if unsure.',
      '<b>Dishes</b>: a dishwasher with a hot-water and sanitizing or heated-dry cycle is fine. Hand washing? Rinse dishes in a sink of <b>1 tsp unscented bleach per gallon</b> of water, soak 1 minute, air-dry.',
      '<b>Showering</b> is generally fine for adults if you do not swallow water. Give babies and young kids sponge baths.',
      'Can\'t boil? Disinfect with <b>unscented household bleach</b> using the drop table below and wait 30 minutes.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'When the advisory is lifted', steps: [
      'Keep following the advisory until your <b>utility officially lifts it</b>, even if the water looks clear.',
      '<b>Flush your pipes</b>: run all cold-water faucets for at least <b>5 minutes</b>, starting with the lowest floor.',
      'Run the ice maker and throw out the first 3 batches of ice. Flush water dispensers per the manual.',
      'Run the water heater cycle or drain per your utility\'s advice if it says so, and replace fridge and faucet filters.',
      'Restock bottled water: aim for <b>1 gal / 3.8 L per person per day for at least 3 days</b>.' ] },
  ],
  table: { caption: 'Unscented bleach drops per amount of clear water (CDC)', head: ['Water', '6% bleach', '8.25% bleach'], rows: [['1 quart / 1 liter', '2 drops', '2 drops'], ['1 gallon / 3.8 L', '8 drops', '6 drops'], ['2 gallons / 7.6 L', '16 drops (¼ tsp)', '12 drops (⅛ tsp)'], ['4 gallons / 15 L', '⅓ tsp', '¼ tsp'], ['8 gallons / 30 L', '⅔ tsp', '½ tsp']], note: 'Stir, wait at least 30 minutes, and the water should smell faintly of chlorine. Filter cloudy water through a clean cloth and let it settle first. Never use scented, color-safe or splashless bleach.' },
  dos: ['Boil 1 minute (3 above 6,500 ft)', 'Use boiled or bottled water to brush teeth', 'Use ready-to-feed formula for babies', 'Throw out ice from before the advisory', 'Flush all faucets 5 minutes when lifted'],
  donts: ['Drink unboiled tap water or filtered water from a basic pitcher', 'Use scented or splashless bleach', 'Let babies swallow bath water', 'Assume the advisory is over before the utility says so', 'Boil water under a do-not-use notice and drink it'],
  faq: [
    { q: 'How long should I boil water during a boil water advisory?', a: 'Bring it to a rolling boil for 1 minute. At elevations above 6,500 feet (about 2,000 meters), boil for 3 minutes. Let it cool before drinking.' },
    { q: 'Can I shower during a boil water advisory?', a: 'Usually yes for adults, as long as you do not swallow the water. Give babies and young children sponge baths, and follow any extra instructions from your utility.' },
    { q: 'Does a pitcher or fridge filter make tap water safe?', a: 'Most household pitcher and fridge filters do not remove bacteria and viruses. Use boiled, bottled or properly disinfected water unless your filter is certified for microbial reduction and your utility says it is OK.' },
    { q: 'How many drops of bleach per gallon of water?', a: 'With unscented 6% bleach, 8 drops per gallon of clear water. With 8.25% bleach, 6 drops per gallon. Stir and wait 30 minutes.' },
  ],
  guides: ['/guides/emergency-water-storage/', '/guides/emergency-food-pantry/', '/guides/apartment-emergency-kit/'] },
{ slug: 'earthquake', href: '/playbooks/earthquake/', short: 'Earthquake', pill: 'Earthquake', tone: 'earth', icon: 'quake', og: '/og/playbooks-earthquake.png',
  title: 'Earthquake Just Hit: Drop, Cover, Hold On & What to Do After the Shaking',
  h1: 'Earthquake just hit: step-by-step playbook',
  desc: 'An earthquake just hit. Drop, Cover, Hold On, then what to check in the first 15 minutes and hours: injuries, gas, water heater, structure, aftershocks and tsunami risk.',
  sit: 'The ground is shaking, or it just stopped.',
  call: 'Call 911 for serious injuries, fire, people trapped under debris, or a gas leak you cannot safely isolate. Text family instead of calling so lines stay free.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'During and right after the shaking', steps: [
      'While shaking: <b>Drop</b> to your hands and knees, <b>Cover</b> your head and neck under a sturdy table or against an interior wall, <b>Hold On</b> until it stops.',
      'In bed? <b>Stay there</b> and cover your head with a pillow. Do not run outside or stand in a doorway.',
      'When it stops, put on <b>shoes</b> (broken glass) and grab the <b>flashlight</b> you keep by the bed.',
      'Check people for injuries and give first aid. Do not move seriously injured people unless they are in danger.',
      '<b>Near the coast?</b> If shaking was strong or lasted a long time, move to high ground or inland right away. Do not wait for an official tsunami warning.',
      'Expect <b>aftershocks</b>. Drop, Cover, Hold On again each time.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Check the house', steps: [
      'Smell gas or hear hissing? <b>Open a window, get everyone out</b>, and shut off the gas at the meter <b>only then</b>. Do not use switches, lighters or phones inside. If there is no smell or hissing, <b>leave the gas on</b>: only the utility should turn it back on.',
      'Look for <b>structural damage</b>: large cracks, leaning walls, a shifted house or chimney damage. If you are unsure, get out and stay out.',
      'Check the <b>water heater</b>: is it upright, strapped and not leaking? It also holds 30–50 gallons of emergency water.',
      'Check for water leaks and electrical sparks. Shut off the main water or power at the panel if you find them.',
      'Text your out-of-area contact. Listen to a battery radio for news and tsunami information.',
      'Clean up spilled medicines, chemicals and glass carefully, wearing shoes and gloves.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Recover and get ready again', steps: [
      'Stay out of damaged buildings until an inspector clears them.',
      'Use stored water. Treat tap water as unsafe until the utility confirms it is OK.',
      'Photograph damage for insurance and keep receipts for repairs and lodging.',
      'Keep <b>shoes, flashlight and glasses by the bed</b> every night while aftershocks continue.',
      'Secure tall furniture, TVs and the water heater with straps before the next one.',
      'Restock your go-bag and home kit.' ] },
  ],
  dos: ['Drop, Cover, Hold On', 'Put on shoes before you walk around', 'Move to high ground near the coast after long shaking', 'Text, don\'t call', 'Keep shoes and a flashlight by every bed'],
  donts: ['Run outside during shaking', 'Stand in a doorway', 'Shut off gas without a smell or hissing sound', 'Use elevators after a quake', 'Re-enter a damaged building'],
  faq: [
    { q: 'Should I shut off the gas after an earthquake?', a: 'Only if you smell gas, hear hissing or see a meter spinning quickly. Then get everyone out and shut it off at the meter. If you turn it off, only the gas utility should turn it back on, which can take days after a big quake.' },
    { q: 'Is a doorway the safest place in an earthquake?', a: 'No. In modern homes doorways are not stronger than other parts of the house, and swinging doors can injure you. Drop, Cover and Hold On under a sturdy table or against an interior wall instead.' },
    { q: 'What should I do if I am in bed during an earthquake?', a: 'Stay in bed, lie face down and cover your head and neck with a pillow until the shaking stops. Keep shoes and a flashlight by the bed for afterward.' },
  ],
  guides: ['/guides/earthquake-preparedness-guide/', '/guides/72-hour-emergency-kit/', '/guides/family-emergency-plan/'] },
{ slug: 'nuclear-emergency', href: '/playbooks/nuclear-emergency/', short: 'Nuclear Emergency & Fallout', pill: 'Nuclear', tone: 'slate', icon: 'nuclear', og: '/og/playbooks-nuclear-emergency.png',
  title: 'Nuclear Emergency or Fallout Alert: Get Inside, Stay Inside, Stay Tuned',
  h1: 'Nuclear emergency or fallout alert: step-by-step playbook',
  desc: 'A nuclear detonation, radiological release or nuclear plant emergency has been reported. Follow the Ready.gov rule: Get Inside, Stay Inside, Stay Tuned. Where to shelter, how to decontaminate, and what to know about potassium iodide (KI).',
  sit: 'Officials have announced a nuclear detonation, a radiological release or a nuclear power plant emergency, or you have been told to shelter in place.',
  call: 'Call 911 for serious injuries, fire or anyone who cannot breathe. Do not call just to ask for information: lines will be jammed, so listen to the radio and local alerts instead.',
  phases: [
    { id: 'first-15', label: 'First 15 minutes', sub: 'Get Inside', steps: [
      '<b>Get inside the nearest building now.</b> Any building is better than being outside, and brick or concrete, a basement or the middle of a large building is best. Do not try to outrun it or drive far.',
      'If you see a bright flash, <b>do not look at it</b> and do not go to a window. Take cover and get down; the blast wave can arrive after seconds to minutes. Then move indoors.',
      'If you are outdoors with no building close by, take cover behind anything solid, lie flat and cover your head, then get inside as soon as it is safe.',
      'Bring pets and anyone nearby inside. <b>Close and lock doors and windows</b> and turn off fans, furnaces and air conditioners that pull in outside air.',
      'Go to the <b>basement or the center of the building</b>, away from outside walls, windows and the roof. Put as much material (concrete, brick, earth) between you and the outdoors as you can.',
      'If you were outside, <b>take off your outer layer of clothes</b> before entering the main living space. It can remove most of the radioactive dust. Seal it in a plastic bag and leave it away from people.' ] },
    { id: 'hours-1-6', label: 'Hours 1–6', sub: 'Stay Inside, Stay Tuned', steps: [
      '<b>Stay inside.</b> Radiation from fallout is highest in the first hours and drops quickly. Do not leave to look for family or to check on the damage.',
      '<b>Stay tuned:</b> use a battery or hand-crank radio, TV or phone alerts (Wireless Emergency Alerts, local emergency management) for instructions on how long to stay put and where to go.',
      'Wash exposed skin and hair with <b>soap and water</b>: gentle, no scrubbing. <b>Do not use conditioner</b> on hair, because it can bind radioactive material to the hair. Blow your nose and wipe eyes and ears with a clean damp cloth.',
      'Put on clean clothes. Keep the bagged clothes sealed and away from everyone.',
      'Eat and drink <b>sealed or packaged</b> food and water from cabinets, the fridge and the pantry. Wipe off cans and bottles before opening them.',
      'Do not take <b>potassium iodide (KI)</b> unless public health officials tell you to. It only protects the thyroid from radioactive iodine, not from other radiation, and it can cause harm if misused.' ] },
    { id: 'beyond-24', label: 'Beyond 24 hours', sub: 'Follow official instructions', steps: [
      '<b>Plan to stay inside at least 24 hours</b>, and longer if officials say so. Many people will be told to stay sheltered for up to 72 hours or more near the affected area.',
      'Keep the radio on. Officials will say when it is safe to go out, which routes to use, and whether to evacuate or relocate to a shelter or reception center.',
      'When told it is safe to leave, bring medications, ID, phone chargers and your go-bag, and follow the official evacuation route only.',
      'If you must go outside briefly, wear a hat, sturdy shoes, long sleeves and a dust mask or damp cloth over nose and mouth, then change and wash again when you return.',
      'Check on neighbors by phone or text, not in person. Text, do not call, to keep lines free.',
      'After the all-clear, restock water, food and batteries, and review your <a href="/guides/family-emergency-plan/">family emergency plan</a>.' ] },
  ],
  table: { caption: 'Where to shelter (best to worst)', head: ['Place', 'Protection', 'Notes'], rows: [['Basement or underground room', 'Best', 'Earth and concrete block radiation. Stay in the middle, away from windows.'], ['Center of a large brick or concrete building', 'Very good', 'Away from outer walls and the roof, ideally on a middle floor of a tall building.'], ['Interior room of a house', 'Good', 'Choose a windowless room and add mass: stacked furniture, books, filled water containers.'], ['Wood-frame home, upper floor or near windows', 'Limited', 'Move to the lowest, most central space.'], ['Vehicle', 'Poor', 'Not a shelter. Park, get into the nearest building. If you cannot, close windows and vents and listen to the radio.']], note: 'Based on Ready.gov and CDC guidance. In an emergency, follow instructions from local officials.' },
  dos: ['Get inside and stay inside', 'Keep a battery or hand-crank radio tuned to local alerts', 'Remove outer clothing and bag it', 'Wash with soap and water, no conditioner', 'Shelter in a basement or the center of the building', 'Eat packaged food and drink sealed water'],
  donts: ['Look at the flash or stand at a window', 'Take potassium iodide (KI) unless public health officials say so', 'Use hair conditioner to wash off dust', 'Leave to look for family before officials say it is safe', 'Run bathroom fans, HVAC or fireplaces that draw outside air', 'Spread rumors from unverified social media posts'],
  faq: [
    { q: 'What does "Get Inside, Stay Inside, Stay Tuned" mean?', a: 'It is the official Ready.gov and FEMA guidance for a nuclear incident. Get inside the nearest sturdy building right away, stay inside (at least 24 hours unless officials say otherwise) and stay tuned to radio, TV or phone alerts for instructions.' },
    { q: 'Should I take potassium iodide (KI) tablets?', a: 'Only if public health officials tell you to. KI protects only the thyroid gland from radioactive iodine, not from other types of radiation or the rest of the body, and it is not a general radiation pill. Never dose yourself or your children on your own; follow the guidance of health officials or a doctor.' },
    { q: 'How do I decontaminate after being outside?', a: 'Remove outer clothing (this can get rid of most of the radioactive dust), seal it in a plastic bag away from people, then wash exposed skin and hair gently with soap and water. Do not scrub, and do not use conditioner. Blow your nose and wipe eyes and ears with a clean damp cloth.' },
    { q: 'Is it safe to eat food in the pantry?', a: 'Yes, food in sealed containers, cabinets, the refrigerator and the freezer is protected. Wipe off the outside of cans and bottles before opening. Avoid food left uncovered outdoors.' },
    { q: 'How long should I stay sheltered?', a: 'At least 24 hours unless officials tell you otherwise, and potentially up to 72 hours or longer in the affected area. Radiation levels fall quickly in the first day. Keep the radio on for official instructions to leave.' },
  ],
  guides: ['/guides/emergency-radios-comms/', '/guides/72-hour-emergency-kit/', '/guides/emergency-water-storage/'] },
{
 "slug": "solar-storm",
 "href": "/playbooks/solar-storm/",
 "short": "Solar Flare & Geomagnetic Storm",
 "pill": "Solar storm",
 "tone": "amber",
 "icon": "sun",
 "og": "/og/playbooks-solar-storm.png",
 "title": "Solar Flare or Geomagnetic Storm Warning: What to Do (G1–G5, Grid, GPS & Radio)",
 "h1": "Solar flare or geomagnetic storm warning: step-by-step playbook",
 "desc": "NOAA has issued a geomagnetic storm watch or warning, or the news says a big solar flare or CME is coming. What the G1–G5 scale means, what can realistically fail (grid, GPS, HF radio) and what to do in the 1–3 days of warning you usually get.",
 "sit": "NOAA Space Weather Prediction Center (SWPC) has issued a geomagnetic storm watch or warning, or a large solar flare and coronal mass ejection (CME) is headed for Earth.",
 "call": "Call 911 for emergencies as usual. In a severe storm, cell networks and 911 routing can be degraded in some places: if a call will not go through, try a text, try again, or go to a fire station or neighbor for help.",
 "phases": [
  {
   "id": "watch",
   "label": "Watch or warning issued",
   "sub": "1–3 days of lead time",
   "steps": [
    "<b>Stay calm: this is not a surprise attack.</b> A CME usually takes about 1–3 days to reach Earth (the fastest in under a day), so NOAA SWPC can post a <b>watch or warning</b> before the storm arrives. Check <b>swpc.noaa.gov</b> or the NOAA/NWS apps for the expected G level and timing.",
    "<b>Charge everything that stores power:</b> phones, power banks, headlamps, radios and any <a href=\"/guides/portable-power-stations/\">portable power station</a>. Fill the car with fuel if you are under half a tank.",
    "Get <b>cash in small bills</b> (a few days of essentials). Card readers, ATMs and cell data are what people notice first when the grid or networks wobble.",
    "<b>Download offline maps</b> and save key phone numbers and addresses on paper. GPS can drift or drop for hours during a strong storm.",
    "Top up <b>water and 3 days of food</b> as in the <a href=\"/guides/72-hour-emergency-kit/\">72-hour kit</a>. Water systems rely on electric pumps, and a regional outage is the main real risk.",
    "Unplugging TVs, computers and sensitive electronics is cheap insurance for when power comes back. <b>Your unplugged phone, car or laptop will not be &ldquo;fried&rdquo;</b> by a geomagnetic storm: it is not an EMP."
   ]
  },
  {
   "id": "during",
   "label": "During the storm",
   "sub": "Hours, usually a day or less",
   "steps": [
    "<b>Carry on normally.</b> Geomagnetic storms are not visible, not dangerous to your body at ground level and do not harm people indoors or outside. Airlines may reroute and some satellite services may be degraded.",
    "Expect <b>GPS errors, weak or noisy HF/shortwave radio and satellite TV or internet glitches</b>. Use paper maps and landmarks if your phone navigation misbehaves.",
    "Keep a <b>battery or hand-crank NOAA Weather Radio</b> on. It broadcasts on VHF, which is not affected like HF radio, and tells you what your utility and county are doing. See the <a href=\"/guides/emergency-radios-comms/\">radio and comms guide</a>.",
    "If you use <b>ham radio (HF)</b>, expect poor or no propagation on some bands. Use VHF/UHF, FRS/GMRS or simple meet-up plans for local contact.",
    "Avoid unnecessary use of power if your utility asks. During a strong storm, operators may reduce load or reconfigure the grid to protect transformers, which can cause short, local outages.",
    "If you see the <b>aurora</b>, enjoy it, but do not drive or hike unprepared just to chase it."
   ]
  },
  {
   "id": "outage",
   "label": "If the power goes out",
   "sub": "Hours to days (rare, regional)",
   "steps": [
    "Treat it like any <a href=\"/playbooks/power-outage/\">power outage</a>: report it to your utility, keep fridge and freezer doors shut, and use LED lights, not candles.",
    "The worst realistic case is <b>regional outages</b> (the 1989 Quebec storm blacked out about 6 million people for roughly 9 hours) or, in an extreme G5 event, damage to some large transformers that can take weeks to replace. Plan on days, not months, and see the <a href=\"/guides/home-blackout-guide/\">home blackout guide</a>.",
    "<b>Never run a generator, grill or camp stove indoors</b>, and use a transfer switch or interlock: see the <a href=\"/guides/generator-safety-transfer-switch/\">generator safety guide</a>.",
    "Ration phone battery: low-brightness, airplane mode between check-ins, and text instead of calling. Check on neighbors in person, especially anyone on medical equipment.",
    "Use cash for purchases and keep to the <a href=\"/guides/family-emergency-plan/\">family emergency plan</a> for meeting points and out-of-area contacts.",
    "When power returns, <b>wait a few minutes</b> before reconnecting sensitive electronics, and check fridge and freezer food against the <a href=\"/guides/blackout-food-safety-fridge-freezer/\">food safety guide</a>."
   ]
  }
 ],
 "table": {
  "caption": "NOAA geomagnetic storm scale (G1–G5) in plain English",
  "head": [
   "Scale",
   "Kp",
   "What to expect"
  ],
  "rows": [
   [
    "G1 Minor",
    "5",
    "Weak grid fluctuations. Aurora at high latitudes. No action needed."
   ],
   [
    "G2 Moderate",
    "6",
    "High-latitude power systems may see voltage alarms. HF radio fades at high latitudes."
   ],
   [
    "G3 Strong",
    "7",
    "Voltage corrections may be needed, false alarms on some protection devices. Intermittent GPS and HF radio."
   ],
   [
    "G4 Severe",
    "8, incl. 9-",
    "Possible widespread voltage control problems. GPS degraded for hours, HF radio sporadic. Aurora far south."
   ],
   [
    "G5 Extreme",
    "9",
    "Some grid systems may collapse or black out and transformers may be damaged. HF radio may be impossible for 1–2 days, GPS degraded for days."
   ]
  ]
 },
 "dos": [
  "Check swpc.noaa.gov or NOAA/NWS alerts for the expected G level and timing",
  "Charge phones, power banks and your power station ahead of time",
  "Keep some cash and paper maps and phone numbers",
  "Keep a battery or hand-crank NOAA Weather Radio ready",
  "Store water and food for at least 72 hours",
  "Treat any outage like a normal blackout: lights, food safety and CO safety"
 ],
 "donts": [
  "Panic-buy or assume a G1–G3 storm means a blackout",
  "Believe that your unplugged phone, car or laptop will be fried: a solar storm is not an EMP",
  "Run a generator or camp stove indoors if the power fails",
  "Count on GPS or HF radio as your only navigation or communication",
  "Spread unverified doom posts: check NOAA SWPC instead"
 ],
 "faq": [
  {
   "q": "What is the difference between a solar flare and a geomagnetic storm?",
   "a": "A solar flare is a burst of light and X-rays from the Sun that reaches Earth in about 8 minutes and can briefly disrupt HF radio on the sunlit side. A geomagnetic storm is caused by a coronal mass ejection (CME), a cloud of plasma that usually takes 1–3 days to arrive and can disturb power grids, GPS and radio. NOAA rates storms from G1 (minor) to G5 (extreme)."
  },
  {
   "q": "How much warning will I get?",
   "a": "Usually 1–3 days for the CME that causes the storm, via NOAA SWPC watches and warnings. Satellites at the L1 point give a final alert of roughly 15–60 minutes before the shock reaches Earth. The flare itself gives no advance warning."
  },
  {
   "q": "Will a solar storm fry my phone, car or electronics?",
   "a": "No. A geomagnetic storm mainly affects long conductors such as high-voltage power lines and pipelines, and satellite and radio signals. Phones, cars and laptops are not damaged, whether plugged in or not. The real risk is grid operators losing power for hours or longer in some regions. Unplugging sensitive devices is only protection against surges when power returns."
  },
  {
   "q": "Has this ever caused a blackout?",
   "a": "Yes. In March 1989 a G5 storm collapsed the Hydro-Québec grid for about 9 hours and about 6 million people lost power. The May 2024 G5 storm, the strongest in two decades, did not cause widespread outages in the US, but it did disturb GPS-guided farm equipment and HF radio and pushed the aurora far south."
  },
  {
   "q": "What is a Carrington-level event?",
   "a": "The 1859 Carrington Event was the strongest geomagnetic storm on record, when telegraph systems failed worldwide. A repeat today could cause regional grid outages and long repairs for some large transformers. It is rare, so prepare in a calm, practical way: the same water, food, light, power, cash and comms as for any multi-day outage."
  },
  {
   "q": "What should I buy?",
   "a": "Nothing special. A battery or hand-crank radio, headlamps, a charged power bank or <a href=\"/guides/portable-power-stations/\">power station</a>, water storage and cash cover almost every scenario. See the <a href=\"/guides/72-hour-emergency-kit/\">72-hour kit</a>."
  }
 ],
 "guides": [
  "/guides/home-blackout-guide/",
  "/guides/emergency-radios-comms/",
  "/guides/portable-power-stations/"
 ]
},
];
