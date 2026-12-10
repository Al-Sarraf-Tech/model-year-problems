# Nightly: one new useful page

Goal: every night, publish **one** new model-year page (or one new model) that answers a real
"{year} {make} {model} problems" question with NHTSA numbers. No filler, no invented numbers,
no copied text from other car-problem sites, no complaint narratives, no reviews or ratings.

## Steps (about 10 minutes)

1. `npm ci` (first run only).
2. Take the **first unchecked item** in the Priority queue, then in the model-year backlog below. A queue item that says
   "Component topic" is added under `component_topics` in `vehicles.yaml` (see "Component topics") instead of `extra_pages`.
   - A model-year item `make/model/year`: refresh its model's cache, then add it to `extra_pages`:
     ```sh
     npm run fetch -- make-model            # e.g. npm run fetch -- ford-escape  (all 11 years, ~20 s)
     # then add "  - make/model/year" under extra_pages in vehicles.yaml
     ```
   - A new-model item: add it to `models:` in `vehicles.yaml` with the exact NHTSA spelling
     (check `https://api.nhtsa.gov/complaints/complaintsByVehicle?make=X&model=Y&modelYear=2015`
     returns a plausible count first; if it returns 0 or a tiny number for a car that sold well,
     **don't publish**, note it under "Blocked" below), then `npm run fetch -- make-model`.
     The model's highest complaint-count year gets a page automatically. That count is not a
     reliability or safety ranking.
3. `npm run build` must pass all three gates (data check, Eleventy + Pagefind, output check).
4. Read the new page once in the browser (`npx http-server _site -p 8091`). Check the summary reads
   naturally and the top component isn't "Unknown or other"-dominated nonsense.
5. Tick the item here, add a line to `/workspace/model-year-problems-log.md`
   (date, URL, complaints, recalls, checked date), commit `Add <name>`, push to `main`.
6. Once a week (Sunday), refresh everything: `npm run fetch` (~3 min), rebuild, commit
   `Refresh NHTSA data <date>`. Counts will move; that is expected.

## Rules
- Every number must come from `data/nhtsa/*.json` via `src/lib/data.js`. Never hand-type a count.
- If a year is flagged as a likely API gap, don't give it a page; note it under Blocked.
- `affiliates_enabled` is `true` in `src/_data/site.json`. The Amazon Associates tag is the `amazon_tag` value in that same file. The EpicVIN link is the `epicvin_url` value in that same file: the homepage only, never a deep link, banner, price, or discount. Do not turn the flag off, do not add a second tag, and do not add another affiliate network. Do not show Amazon prices, ratings, or images. The Parts and tools block is rendered by the templates from complaint component counts. The model-year template adds one EpicVIN sentence near the summary. Do not hand-write links, and do not change the NHTSA cache format to store them. Do not imply a part fixes a recall. Recall repairs are free at a dealer. Do not link air bags, seat belts, or structure.
- Not affiliated with NHTSA or any automaker: the footer note must stay on every page (build checks it).

## Priority queue (search-demand review, 2026-11-12) — take these first, in order
Why this order: Google's autosuggest for "{year} {make} {model} problems" shows the broadest follow-on
searches ("problems and recalls", "common problems", "transmission/engine problems", "reddit") for the
Chevrolet Equinox, Cruze, Honda Accord/CR-V, Toyota Camry/RAV4 and Silverado 2020. Reddit buyer threads
also keep asking about the 2014 Explorer (steering, transmission) and the 2.4L Equinox (oil use). The pages
state NHTSA counts only; never claim a defect cause the NHTSA record does not name.
- [x] `chevrolet/equinox/2011` (2026-11-12: 783 complaints, 3 recalls; engine most named)
- [x] `chevrolet/equinox/2013` (2026-11-12: 751 complaints, 2 recalls; engine most named)
- [x] `chevrolet/equinox/2012` (2026-11-12: 685 complaints, 3 recalls; engine most named)
- [x] (2026-11-13: published; engine most named in 2010–2014, 2016–2017, 2019; 2,536 of 5,951 complaints; 0 ENGINE campaigns returned) Component topic: Chevrolet Equinox **engine**, `/chevrolet/equinox/engine/`. In the 2026-11-08 cache engine is the most-named
  group in 2010–2014 and 2016–2017 with at least 250 complaints in 2010–2013 (271, 386, 355, 412), so it meets bar item 1; re-check after
  fetching. Follow "Component topics" below to the letter, including the campaignNumber lookups. Do not call it an oil-consumption page
  unless NHTSA's own recall or complaint-component text for a matched campaign says so.
- [x] (2026-11-13: published; steering most named in 2011–2014; 3,459 of 14,362 complaints; campaigns 14V286000, 14E001000, 17V530000; 2014–2016 no steering campaign) Component topic: Ford Explorer **steering**, `/ford/explorer/steering/`. Steering is the most-named group in 2011–2014 (743, 361, 837, 500
  in the 2026-11-08 cache) with 2015 and 2016 close behind. Re-fetch Explorer first and state which years have no steering campaign.
- [x] `honda/accord/2019` (2026-11-13: 702 complaints, 6 recalls; engine most named)
- [x] `honda/cr-v/2015` (2026-11-14: 674 complaints, 3 recalls; engine most named)
- [x] `toyota/camry/2012` (2026-11-14: 646 complaints, 2 recalls; power train most named)
- [x] `toyota/rav4/2020` (2026-11-14: 642 complaints, 6 recalls; engine most named)
- [x] `chevrolet/cruze/2011` (2026-11-15: 733 complaints, 7 recalls; engine most named)
- [x] `chevrolet/cruze/2014` (2026-11-15: 705 complaints, 10 recalls; engine most named)
- [x] `chevrolet/silverado-1500/2020` (2026-11-15: 755 complaints, 12 recalls; engine most named)
- [x] `ford/explorer/2018` (2026-11-16: 735 complaints, 7 recalls; structure most named)
- [x] `chevrolet/malibu/2017` (2026-11-16: 727 complaints, 4 recalls; engine most named)
- [x] `chevrolet/malibu/2018` (2026-11-16: 702 complaints, 6 recalls; engine most named)

## Backlog: model-year pages (highest complaint counts first; the items moved to the priority queue are removed here)
- [x] `ford/escape/2014` (2014 Ford Escape: 2,089 complaints, 16 recalls on 2026-10-31)
- [x] `ford/fusion/2013` (2013 Ford Fusion: 1,957 complaints, 19 recalls on 2026-10-31)
- [x] `ford/escape/2018` (2018 Ford Escape: 1,822 complaints, 4 recalls on 2026-10-31)
- [x] `ford/fusion/2016` (2016 Ford Fusion: 1,736 complaints, 13 recalls on 2026-10-31)
- [x] `ford/explorer/2017` (2017 Ford Explorer: 1,713 complaints, 14 recalls on 2026-10-31)
- [x] `ford/explorer/2014` (2014 Ford Explorer: 1,684 complaints, 7 recalls on 2026-10-31)
- [x] `ford/escape/2020` (2020 Ford Escape: 1,548 complaints, 23 recalls on 2026-10-31)
- [x] `ford/fusion/2014` (2014 Ford Fusion: 1,435 complaints, 19 recalls on 2026-11-05)
- [x] `ford/escape/2011` (2011 Ford Escape: 1,319 complaints, 3 recalls on 2026-11-05)
- [x] `ford/explorer/2020` (2020 Ford Explorer: 1,250 complaints, 33 recalls on 2026-11-05)
- [x] `ford/explorer/2011` (2011 Ford Explorer: 1,197 complaints, 8 recalls on 2026-11-06)
- [x] `ford/focus/2016` (2016 Ford Focus: 1,196 complaints, 10 recalls on 2026-11-06)
- [x] `ford/escape/2016` (2016 Ford Escape: 1,185 complaints, 4 recalls on 2026-11-06)
- [x] `ford/escape/2015` (2015 Ford Escape: 1,142 complaints, 9 recalls on 2026-11-07)
- [x] `ford/fusion/2017` (2017 Ford Fusion: 1,115 complaints, 4 recalls on 2026-11-07)
- [x] `chevrolet/silverado-1500/2019` (2019 Chevrolet Silverado 1500: 1,104 complaints, 10 recalls on 2026-11-07)
- [x] `ford/fusion/2015` (2015 Ford Fusion: 1,066 complaints, 13 recalls on 2026-11-08)
- [x] `ford/focus/2015` (2015 Ford Focus: 1,034 complaints, 9 recalls on 2026-11-08)
- [x] `chevrolet/malibu/2011` (2011 Chevrolet Malibu: 978 complaints, 4 recalls on 2026-11-08)
- [x] `nissan/altima/2015` (2015 Nissan Altima: 956 complaints, 10 recalls on 2026-11-09)
- [x] `chevrolet/malibu/2013` (2013 Chevrolet Malibu: 924 complaints, 10 recalls on 2026-11-09)
- [x] `chevrolet/malibu/2012` (2012 Chevrolet Malibu: 907 complaints, 3 recalls on 2026-11-09)
- [x] `ford/focus/2017` (2017 Ford Focus: 906 complaints, 10 recalls on 2026-11-10)
- [x] `chevrolet/malibu/2016` (2016 Chevrolet Malibu: 865 complaints, 9 recalls on 2026-11-10)
- [x] `chevrolet/silverado-1500/2017` (2017 Chevrolet Silverado 1500: 839 complaints, 7 recalls on 2026-11-10)
- [x] `ford/focus/2018` (2018 Ford Focus: 839 complaints, 7 recalls on 2026-11-11)
- [x] `ford/explorer/2012` (2012 Ford Explorer: 831 complaints, 7 recalls on 2026-11-11)
- [x] `chevrolet/silverado-1500/2016` (2016 Chevrolet Silverado 1500: 801 complaints, 12 recalls on 2026-11-11)
- [x] `chevrolet/equinox/2015` (2015 Chevrolet Equinox: 680 complaints, 2 recalls on 2026-11-17; visibility/wiper most named)
- [x] `chevrolet/silverado-1500/2011` (2011 Chevrolet Silverado 1500: 640 complaints, 4 recalls on 2026-11-17; air bags most named)
- [x] `toyota/camry/2011` (2011 Toyota Camry: 625 complaints, 5 recalls on 2026-11-17; visibility/wiper most named, 118 unknown/other)
- [x] `toyota/camry/2010` (2010 Toyota Camry: 614 complaints, 9 recalls on 2026-11-18; vehicle speed control most named)
- Model-year backlog is empty after 2010 Camry: next nights take new models from the list below (Pilot, Odyssey next; Sierra 1500, Grand Caravan, Pathfinder done 2026-11-23; Outback, Forester, Ram 1500 done 2026-11-22), checking NHTSA spelling and counts before adding.
- 2026-11-19: Hyundai Sonata was tried in the same run but would have added two pages (2011 top year plus 2013 as a featured second year), making four new pages; it was held back. Sonata counts on 2026-11-19: 2011 3,380, 2013 1,920, 2012 1,559 complaints. Expect two Sonata pages when it is added.
- 2026-11-20: Elantra spot check: 2011 461, 2013 1,335, 2017 771 complaints (plausible; re-fetch before adding).
- Adding a new model adds its top year to the featured set and can push the lowest featured pages out of the build. On 2026-11-18
  `honda/cr-v/2019` and `nissan/altima/2014` (already live) dropped out, so they were pinned in `extra_pages`. After adding a model,
  compare the built page list with the live sitemap and pin any live page that would disappear.
  On 2026-11-19 adding Grand Cherokee and Cherokee pushed out `chevrolet/silverado-1500/2015`, `honda/accord/2013`, `honda/cr-v/2017`; all three pinned.
  On 2026-11-20 adding Sonata pushed out `ford/explorer/2015` and `jeep/cherokee/2015`; both pinned, and the three Sonata pages pinned too.
  On 2026-11-21 adding Elantra, Optima and Sorento pushed out `ford/escape/2010` and `ford/focus/2013`; both pinned. No second years entered the featured set.
  On 2026-11-22 adding Outback, Forester and Ram 1500 (plus the weekly refresh) pushed out `ford/explorer/2013`, `ford/focus/2014`, `ford/fusion/2012`; all three pinned.
  On 2026-11-23 adding Sierra 1500, Grand Caravan and Pathfinder pushed out `ford/escape/2017` and `ford/fusion/2011`; both pinned.
  On 2026-11-25 adding Ridgeline, Sienna and Chrysler 200 pushed nothing out (151 live URLs -> 158); no pins.
  On 2026-11-26 adding Charger, Edge and Wrangler pushed nothing out (158 live URLs -> 164); no pins.
  On 2026-11-28 adding Town & Country, Tucson and Soul pushed nothing out (169 live URLs -> 175); no pins.
  On 2026-11-29 the weekly refresh moved Honda Odyssey's top year from 2018 (1,023) to 2019 (1,025), so `honda/odyssey/2019` became the model's automatic page and the live `honda/odyssey/2018` dropped out; 2018 pinned. Adding Journey, Durango and Acadia pushed nothing else out (175 live URLs -> 182).
  On 2026-11-30 adding Santa Fe, Santa Fe Sport and Mustang pushed nothing out (182 live URLs -> 188); no pins.
  On 2026-12-01 adding Tahoe plus extra pages Tucson 2017 and Soul 2014 pushed nothing out (188 live URLs -> 192); no pins.
  On 2026-12-02 adding Prius plus extra pages Mustang 2011 and Soul 2016 pushed nothing out (192 live URLs -> 196); no pins.
  On 2026-12-03 adding Jetta, Impala and Yukon pushed nothing out (196 live URLs -> 203, incl. the new `/volkswagen/` make page); no pins.
  On 2026-12-04 adding Expedition, Patriot and extra page Prius 2012 pushed nothing out (203 live URLs -> 208); no pins.
  On 2026-12-05 adding Compass, Murano and extra page Jetta 2019 pushed nothing out (208 live URLs -> 213); no pins.
  On 2026-12-07 extra pages Cherokee 2019, Grand Cherokee 2012 and Ram 1500 2016 pushed nothing out (218 live URLs -> 221); no pins.
  On 2026-12-08 extra pages Grand Cherokee 2011, Ram 1500 2015 and Wrangler 2012 pushed nothing out (221 live URLs -> 224); no pins.
  On 2026-12-09 extra pages Cherokee 2016, Edge 2017 and Grand Cherokee 2015 pushed nothing out (224 live URLs -> 227); no pins.
  `npm run build` does not clear `_site`, so `rm -rf _site` before comparing page lists.

## Backlog: new models (check NHTSA spelling first)
- [x] Toyota Tacoma (TACOMA) (2026-11-18: page `toyota/tacoma/2016`, 325 complaints, 4 recalls; power train most named. 2010 returned 0 complaints, flagged as gap)
- [x] Toyota Highlander (HIGHLANDER) (2026-11-18: page `toyota/highlander/2019`, 514 complaints, 3 recalls; power train most named)
- [x] Jeep Grand Cherokee (GRAND CHEROKEE) (2026-11-19: page `jeep/grand-cherokee/2014`, 2,394 complaints, 19 recalls; electrical system most named, power train close behind)
- [x] Jeep Cherokee (CHEROKEE) (2026-11-19: pages `jeep/cherokee/2014` (2,652 complaints, 13 recalls) and `jeep/cherokee/2015` (1,795, 11; entered the featured set as a second year); power train most named. 2010–2013 return 0 complaints and 0 recalls: the Cherokee name returned for MY2014, so these are "no records", not gaps)
- [x] Hyundai Sonata (SONATA) (2026-11-20: pages `hyundai/sonata/2011` (3,380 complaints, 14 recalls; steering most named), `hyundai/sonata/2013` (1,920, 9; engine most named; featured second year) and `hyundai/sonata/2012` (1,559, 8; engine most named; added via extra_pages). All 11 years 2010–2020 returned plausible counts, no gaps)
- [x] Hyundai Elantra (ELANTRA) (2026-11-21: page `hyundai/elantra/2013`, 1,335 complaints, 4 recalls; steering most named. All 11 years 2010–2020 plausible, no gaps)
- [x] Kia Optima (OPTIMA) (2026-11-21: page `kia/optima/2013`, 1,388 complaints, 9 recalls; engine most named. 2010 has 75 complaints (old generation's last year), not flagged)
- [x] Kia Sorento (SORENTO) (2026-11-21: page `kia/sorento/2011`, 1,521 complaints, 8 recalls; engine most named, structure and power train close. 2010 returned 3 complaints and 2 recalls (2009: 55, 2011: 1,521); see Blocked)
- [x] Subaru Outback (OUTBACK) (2026-11-22: page `subaru/outback/2019`, 1,037 complaints, 3 recalls; electrical system most named, visibility/wiper close behind. All 11 years 2010–2020 plausible, no gaps)
- [x] Subaru Forester (FORESTER) (2026-11-22: page `subaru/forester/2019`, 836 complaints, 3 recalls; visibility/wiper most named. 2013 is low (78) but plausible next to 2012 (107); not flagged)
- [x] Ram 1500 (1500, make RAM) (2026-11-22: page `ram/1500/2014`, 1,788 complaints, 17 recalls; steering most named. 2019 (1,505) and 2016 (1,571) did not enter the featured set. 2010 returned 0 complaints under make RAM (4 recalls); see Blocked)
- [x] GMC Sierra 1500 (SIERRA 1500) (2026-11-23: page `gmc/sierra-1500/2014`, 865 complaints, 9 recalls; exterior lighting most named, steering next. 2010 returned 0 complaints (4 recalls), flagged as gap. 2012 (49) and 2016 (54) look low next to Silverado 1500 (284, 804) but are above the 10% rule; see Blocked)
- [x] Dodge Grand Caravan (GRAND CARAVAN) (2026-11-23: page `dodge/grand-caravan/2016`, 1,159 complaints, 6 recalls; electrical system most named. 2010 (1,042) did not enter the featured set. 2019 (51) and 2020 (20, 1 recall) are low; last production years, not flagged)
- [x] Nissan Pathfinder (PATHFINDER) (2026-11-23: page `nissan/pathfinder/2013`, 891 complaints, 11 recalls; power train most named. 2010–2012 low (40, 45, 23) as the old body-on-frame generation's last years; not flagged)
- [x] Honda Pilot (PILOT) (2026-11-24: page `honda/pilot/2016`, 1,738 complaints, 8 recalls; engine most named, electrical system next. All 11 years 2010–2020 plausible (2014: 116, 2015: 109 are low next to 2013: 273 but above the 10% rule); no gaps)
- [x] Honda Odyssey (ODYSSEY) (2026-11-24: page `honda/odyssey/2018`, 1,022 complaints, 16 recalls; electrical system most named, forward collision avoidance next. 2019 (1,021) did not get a page. 2017 returned 40 (2016: 274, 2018: 1,022): above the 10% rule so not flagged, but a possible changeover-year low; no page)
- [x] Honda Ridgeline (RIDGELINE) (2026-11-25: page `honda/ridgeline/2017`, 348 complaints, 9 recalls; electrical system most named, engine close behind. 2015 returned 2 complaints and 0 recalls, 2016 0 and 0 (no records); 2015 is marked near-empty (new rule, see Blocked))
- [x] Toyota Sienna (SIENNA) (2026-11-25: page `toyota/sienna/2011`, 615 complaints, 14 recalls; air bags most named, structure next. All 11 years 2010–2020 plausible (2019: 48, 2020: 39 low but not flagged); no gaps)
- [x] Chrysler 200 (200, make CHRYSLER) (2026-11-25: page `chrysler/200/2015`, 1,994 complaints, 8 recalls; electrical system most named, power train and engine close. 2018 returned 1 complaint (0 recalls), marked near-empty; 2019–2020 no records. 2010 returned 13 complaints and 0 recalls (2011: 336); see Blocked)
- [x] Dodge Charger (CHARGER) (2026-11-26: page `dodge/charger/2011`, 698 complaints, 11 recalls; electrical system most named (396), exterior lighting next. All 11 years 2010–2020 plausible (2020: 59 lowest, last year in range); no gaps)
- [x] Chrysler Town & Country (TOWN AND COUNTRY, with 2010 complaints under `TOWN & COUNTRY`) (2026-11-28: page `chrysler/town-country/2010`, 1,556 complaints, 5 recalls; electrical system most named (978), engine next. NHTSA splits the spelling by endpoint, not just by year: 2010 complaints are only under `TOWN & COUNTRY` (TOWN AND COUNTRY returns 0), but 2010 recalls are only under `TOWN AND COUNTRY` (5; `TOWN & COUNTRY` returns 0). The fetch script now takes `nhtsa_complaints_model_by_year` (complaints only) plus `nhtsa_model_by_year` / `nhtsa_make_by_year` (both endpoints); the cache records `nhtsa_complaints_model` only when it differs. 2011–2016 plausible (383–773). 2017 and 2018 return 0 complaints and 1 recall each (18V524000, a 2018 FCA wiring campaign whose vehicle list includes a 2018 TOWN AND COUNTRY row), so the site flags them as API-count-incomplete; the model ended after 2016, so these are more likely recall-listing quirks than missing complaints. 2019–2020 no records. URL slug is `town-country` (the slug function drops `&`).)
- [x] Ford Edge (EDGE) (2026-11-26: page `ford/edge/2013`, 2,451 complaints, 2 recalls; electrical system most named (854), service brakes next, 426 unknown/other. 2011 (1,803, 3 recalls) did not enter the featured set; candidate for a later extra_pages night. 2014 returned 386 (2013: 2,451, 2015: 733): above the 10% rule so not flagged, but a sharp drop; no page)
- [x] Jeep Wrangler (WRANGLER) (2026-11-26, taken ahead of Traverse as a top-seller search gap: page `jeep/wrangler/2018`, 1,831 complaints, 14 recalls; steering most named (1,117), suspension next. All 11 years 2010–2020 plausible (2017: 312 lowest). NHTSA files 2018 JK and JL under one WRANGLER model year, so the 2018 count mixes both generations. `WRANGLER UNLIMITED` returned the same counts as WRANGLER for most years and 0 for 2016/2018, so it is not a separate series; not used)
- [x] Chevrolet Traverse (TRAVERSE) (2026-11-27: page `chevrolet/traverse/2010`, 669 complaints, 5 recalls; steering most named (331), engine next. All 11 years 2010–2020 plausible (2013: 162 lowest); no gaps)
- [x] Toyota 4Runner (4RUNNER) (2026-11-27: page `toyota/4runner/2011`, 163 complaints, 10 recalls; air bags most named (112), structure next. Lower-volume model: all 11 years 2010–2020 plausible, 33–163 complaints, no gaps)
- [x] Hyundai Tucson (TUCSON) (2026-11-28: page `hyundai/tucson/2016`, 1,627 complaints, 5 recalls (one with a park-it/park-outside warning, 20V543000); power train most named (518), engine next (425). 2017 (1,099) did not enter the featured set; candidate for a later extra_pages night. All 11 years 2010–2020 plausible (2010: 59 lowest, old generation); no gaps)
- [x] Kia Soul (SOUL) (2026-11-28: page `kia/soul/2015`, 911 complaints, 4 recalls; engine most named (634, 70%). 2014 (908) and 2016 (835) are nearly tied with 2015 and did not enter the featured set; candidates for later extra_pages nights. All 11 years 2010–2020 plausible (2010: 135 lowest); no gaps. Soul EV is a separate NHTSA model, not included)
- [x] Dodge Journey (JOURNEY) (2026-11-29: page `dodge/journey/2010`, 1,085 complaints, 3 recalls; electrical system most named (653, 60%), engine next (178). All 11 years 2010–2020 plausible (2020: 67 lowest, last year in range; 2011: 169 is low next to 2010 but above the 10% rule); no gaps)
- [x] Dodge Durango (DURANGO) (2026-11-29: page `dodge/durango/2011`, 800 complaints, 8 recalls; electrical system most named (514, 64%), engine next (180); 57 complaints report a fire. 2010 returned 0 complaints and 0 recalls: no MY2010 Durango (the name returned for MY2011), shown as "no records", not a gap. 2011–2020 plausible (2020: 56 lowest); exterior lighting is the most-named group in 2014–2017 and 2019–2020)
- [x] GMC Acadia (ACADIA) (2026-11-29: page `gmc/acadia/2017`, 711 complaints, 4 recalls; power train most named (239), electrical system next (194), 168 unknown/other. All 11 years 2010–2020 plausible (2020: 108 lowest; 2013: 140); no gaps. NHTSA also has `ACADIA LIMITED` for 2017 (the carried-over first generation): 636 complaints, 0 recalls, and all 636 ODI numbers are also in the ACADIA 2017 list, so the 2017 ACADIA count likely mixes both generations (like Wrangler 2018). Not added separately, nothing double counted)
- [x] Hyundai Santa Fe: NHTSA splits it. Spot check 2026-11-29 (complaints/recalls): SANTA FE 2010–2020 = 260/3, 181/3, 356/1, 605/3, 494/3, 255/2, 238/3, 979/6, 110/2, 208/2, 221/2; SANTA FE SPORT 2013–2018 = 205/6, 166/5, 86/3, 74/1, 361/3, 423/4 (0 outside 2013–2018); SANTA FE XL only 2019 = 26/1. For 2013–2018 SANTA FE is the long-wheelbase three-row model and SANTA FE SPORT the two-row one, so a "Santa Fe" page must say which. Decide whether to add Santa Fe Sport as its own model (it has its own name in NHTSA) before publishing; 2017 SANTA FE (979) would be the top year. **Done 2026-11-30 (per the Decision 2026-11-30 below): SANTA FE and SANTA FE SPORT added as two separate models.** Hyundai Santa Fe (SANTA FE): page `hyundai/santa-fe/2017`, 979 complaints, 6 recalls; engine most named (655, 67%), power train next (167). All 11 years 2010–2020 plausible; the hub names 2018 (110) as "fewest", but 96 of SANTA FE 2018's 110 complaints are also in the SANTA FE SPORT 2018 list (changeover year, same ODI numbers under both names), so treat 2018 as a mixed/possibly incomplete year; not flagged by the rules, no page. Hyundai Santa Fe Sport (SANTA FE SPORT): page `hyundai/santa-fe-sport/2018`, 423 complaints, 4 recalls; engine most named (244, 58%), service brakes, hydraulic next (49). 2013–2018 have records (2016: 74 lowest, above the 10% rule); 2010–2012 and 2019–2020 return 0/0 (no records). Pages name the NHTSA model only; they do not say three-row vs two-row because that is not in the NHTSA data. SANTA FE XL (2019 only: 26 complaints, 1 recall on 2026-11-30; 2018 and 2020 return 0) not added yet: a hub with one 26-complaint year would be a thin page. Add it under its own name if it gets more data or if the year range grows.
- [x] Ford Mustang (MUSTANG) (2026-11-30: page `ford/mustang/2012`, 470 complaints, 7 recalls; power train most named (177), air bags next (159). 2011 (467) nearly tied and did not enter the featured set; candidate for a later extra_pages night. All 11 years 2010–2020 plausible (2020: 122 lowest); no gaps. Across 2010–2020 air bags is the most-named group (912))
- [x] Chevrolet Tahoe (TAHOE) (2026-12-01: page `chevrolet/tahoe/2015`, 663 complaints, 14 recalls (one park-it/park-outside warning, 14V246000); service brakes most named (188, 28%), electrical system next (135). All 11 years 2010–2020 fetched: 319, 457, 181, 233, 93, 663, 257, 175, 107, 109, 58. 2014 (93; 2013: 233, 2015: 663) re-checked and still low: above the 10% rule so not flagged, likely the GMT900-to-K2 changeover year (the 2015 model launched early); not named "fewest" (2020: 58 is), no page. Tahoe Hybrid not checked/added.)
- [x] Toyota Prius (PRIUS) (2026-12-02, taken as a high-search-volume gap after the spot checks below: page `toyota/prius/2010`, 2,823 complaints, 10 recalls; service brakes, hydraulic most named (849, 30%), service brakes (593) and service brakes, electric (502) next; 183 complaints report a crash. All 11 years 2010–2020 fetched: 2,823, 523, 688, 415, 242, 168, 181, 91, 37, 30, 14 (steady decline; 2020: 14 is above the near-empty rule and named "fewest"); no gaps. PRIUS V, PRIUS C and the plug-in models are separate NHTSA names, not included.)
- [x] Volkswagen Jetta (JETTA, make VOLKSWAGEN; first Volkswagen model, adds the `/volkswagen/` make page) (2026-12-03: page `volkswagen/jetta/2010`, 876 complaints, 5 recalls; electrical system most named (236, 27%), fuel system, diesel next (166), fuel/propulsion system (127). All 11 years 2010–2020 fetched: 876, 640, 527, 518, 389, 195, 162, 160, 32, 555, 54. 2018 (32; 2017: 160, 2019: 555) is above the 10% rule so not flagged, likely the changeover year before the 2019 generation, but the hub names it "fewest"; no page. 2019 (555, 11 recalls) did not enter the featured set; candidate for a later extra_pages night. JETTA SPORTWAGEN (2012) and JETTA GLI (2019) return 0 complaints, so they are not separate series)
- [x] Chevrolet Impala (IMPALA) (2026-12-03: page `chevrolet/impala/2014`, 639 complaints, 12 recalls; electrical system most named (221, 35%), steering next (141), electronic stability control (104). All 11 years 2010–2020 fetched: 442, 505, 258, 272, 639, 301, 111, 117, 59, 28, 15 (2020: 15 is above the near-empty rule and named "fewest"; last model year); no gaps. NHTSA also has `IMPALA LIMITED` (the carried-over previous generation, 2014: 619, 2015: 288, 2016: 779 complaints); all 619 IMPALA LIMITED 2014 ODI numbers are also in the IMPALA 2014 list, so the 2014 IMPALA count likely mixes both generations (like Acadia 2017 and Wrangler 2018). Not added separately, nothing double counted. 2011 (505) did not enter the featured set)
- [x] GMC Yukon (YUKON) (2026-12-03: page `gmc/yukon/2015`, 548 complaints, 10 recalls; exterior lighting most named (275, 50%), service brakes next (88), electrical system (83). All 11 years 2010–2020 fetched: 229, 399, 138, 187, 61, 548, 273, 196, 71, 59, 38 (2020: 38 named "fewest"). 2014 (61; 2013: 187, 2015: 548) is above the 10% rule so not flagged, likely the GMT900-to-K2 changeover year like Tahoe 2014; no page. `YUKON XL` 2015 returns 0 complaints, so the XL is not a separate complaints series; Yukon Denali / Hybrid not checked)
- [x] Ford Expedition (EXPEDITION) (2026-12-04: page `ford/expedition/2019`, 537 complaints, 11 recalls; power train most named (224, 42%), seat belts next (120), engine (108). All 11 years 2010–2020 fetched: 58, 71, 119, 93, 72, 165, 217, 360, 390, 537, 439 (2010: 58 named "fewest"); no gaps. NHTSA also has `EXPEDITION EL` for 2015–2020 (143, 181, 272, 307, 537, 60 complaints), and every one of those ODI numbers is also in the EXPEDITION list for the same year, so EL is a subset, not a separate series; not added, nothing double counted. Expedition MAX not checked)
- [x] Jeep Patriot (PATRIOT) (2026-12-04: page `jeep/patriot/2014`, 549 complaints, 2 recalls; engine most named (156, 28%), air bags next (149), seat belts (104). 2010–2017 fetched: 188, 327, 354, 120, 549, 316, 460, 59 (2017: 59 named "fewest", last model year); 2018–2020 return 0/0 (no records, model ended after MY2017). 2013 (120; 2012: 354, 2014: 549) is a dip above the 10% rule, not flagged, no page)
- [x] Jeep Compass (COMPASS) (2026-12-05: page `jeep/compass/2018`, 953 complaints, 6 recalls; engine most named (478, 50%), electrical system next (383), power train (153). All 11 years 2010–2020 fetched: 81, 188, 184, 80, 308, 113, 294, 229, 953, 333, 144 (2013: 80 named "fewest"; 2010: 81 close). NHTSA files the 2017 old and new generations under one COMPASS model year, so 2017 likely mixes both (like Wrangler 2018); 2018 is the first full year of the new generation. No gaps flagged)
- [x] Nissan Murano (MURANO) (2026-12-05: page `nissan/murano/2015`, 206 complaints, 5 recalls (2 park-it/park-outside warnings, 19V807000, 18V601000); power train most named (53, 26%), air bags next (38), service brakes (25). All 11 years 2010–2020 fetched: 193, 148, 135, 74, 145, 206, 108, 107, 18, 45, 49. 2018 (18; 2017: 107, 2019: 45) is above the 10% rule so not flagged, but it is not a changeover year (same generation 2015–2018), so treat it as a possible data gap; the hub names it "fewest". No page. 2010 and 2011 return 0 recalls (2012–2020: 1–5); not flagged by the rules, noted. Lower-volume model like 4Runner; Murano CrossCabriolet returns 0 complaints, not a separate series)
- Spot checks 2026-12-02 (complaintsByVehicle, 2010/2012/2014/2015/2017/2019): CHEVROLET SUBURBAN 0 in every year (spelling problem; find NHTSA's name before adding), CHEVROLET COLORADO 0/43/1/499/219/153 (2010 = 0 looks like a gap since the first generation was sold through 2012; 2014 = 1 is the no-US-model gap before the 2015 generation), NISSAN FRONTIER 0/80/42/33/38/28 (2010 = 0 looks like a gap; low volume), TOYOTA TUNDRA 0/156/93/51/79/76 (2010 = 0 looks like a gap, like Tacoma 2010), GMC YUKON 229/138/61/548/196/59 (plausible), FORD EXPEDITION 58/119/72/165/360/537 (plausible), JEEP COMPASS 81/184/308/113/229/333, JEEP PATRIOT 188/354/549/316/59/0, CHEVROLET IMPALA 442/258/639/301/117/28, NISSAN MURANO 193/135/145/206/107/45, VOLKSWAGEN JETTA 876/527/389/195/160/555. Best next new models: Jetta, Impala, Yukon, Expedition, Patriot (re-fetch all 11 years first).
- Chevrolet Suburban spelling (checked 2026-12-04): complaints are filed under `SUBURBAN 1500` (2010–2020: 170, 228, 101, 118, 59, 433, 220, 143, 84, 81, 47; `SUBURBAN` returns 0 complaints every year; `SUBURBAN 2500` 2012 returns the same 101). Recalls are split: `SUBURBAN` returns most campaigns (2015: 11, e.g. 14V152000, 26V289000), but for 2010–2011 `SUBURBAN 1500` returns different ones (2010: 10E043000; 2011: 11V339000, 11V007000) that `SUBURBAN` does not. A `nhtsa_complaints_model_by_year` map (SUBURBAN 1500 for every year, recalls on SUBURBAN) would work for 2012–2020 but would drop the 2010–2011 SUBURBAN 1500 campaigns. Decide whether to merge recalls from both names (needs a fetch-script change) before adding; 2015 (433) would be the top year. Not shipped.

## Component topics

A component page is one make, one model, and one NHTSA complaint component (not "Unknown or other").
Publish it only when every item below is true. Counts on the page are computed from `data/nhtsa`;
the numbers in this log are a snapshot, not the source of truth.

1. That group is the one owners named most often in at least three model years, and each of those
   years has at least 250 complaints in the group. API-gap years do not count.
2. Every year the page cites was just fetched from `complaintsByVehicle` and `recallsByVehicle`.
   Each matching recall also has a `campaignNumber` lookup.
3. A matching recall is one whose component top-level group is exactly that component. The page
   lists those notices separately from complaint counts, quotes NHTSA's text, and shows the
   campaign's model rows and potential-units figure when NHTSA provides them. That figure is for
   the whole campaign and is not a complaint count.
4. The page says the counts are not a reliability or safety ranking, and that VIN recall status
   has to be checked at https://www.nhtsa.gov/recalls.
5. The page is not a single model-year page under a new URL.

Published:
- [x] Ford Focus power train, `/ford/focus/power-train/` (fetched 2026-11-08). Power train is the
  most-named group in 2012–2018 (6,242 of 12,952 Focus complaints in years with records). The
  recalls API returned three power-train campaigns (26V376000, 18V845000, 18V169000). Their notices
  name particular engines and transmissions, and 2012–2014 — the highest power-train complaint
  counts — had no power-train campaign returned. Do not treat the complaint total as the recalled
  population.
- [x] Ford Fusion steering, `/ford/fusion/steering/` (fetched 2026-11-08). Steering is the
  most-named group in 2010–2014 (5,831 of 18,869 Fusion complaints in years with records). Five
  steering campaigns were returned. 2010 has the highest steering count and no steering campaign.
  Campaign potential-units figures (for example 15V340000) cover every model row in the campaign,
  not Fusion complaints.
- [x] Chevrolet Equinox engine, `/chevrolet/equinox/engine/` (fetched 2026-11-13). Engine is the most-named
  group in 2010–2014, 2016–2017 and 2019 (271, 386, 355, 412 in 2010–2013). The recalls API returned no
  campaign whose component is ENGINE for any 2010–2020 Equinox; the page leads with that. Not an oil-consumption page.
- [x] Ford Explorer steering, `/ford/explorer/steering/` (fetched 2026-11-13). Steering is the most-named
  group in 2011–2014 (744, 361, 837, 500). Steering campaigns returned: 14V286000 (2011–2013), 14E001000
  (2011–2012), 17V530000 (2017). 2014 (top group) and 2015–2016 returned no steering campaign.

- [x] Ford Explorer structure, `/ford/explorer/structure/` (fetched 2026-11-24; 3,132 complaints in 2015–2019). Structure is the
  most-named group in 2015–2019 (413, 594, 669, 288, 151); 2015–2018 each have at least 250. 5 matching STRUCTURE recalls returned
  (15V171000 for 2011–2013; 21V316000, 24V031000, 25V347000, 26V448000 for 2015–2019), each with a campaignNumber lookup done by the fetch.
  Top group is the complaint count only; not the recalled population.

- [x] Ford Escape engine, `/ford/escape/engine/` (fetched 2026-12-06). Engine is the most-named group in 2013-2014 and 2017-2019 (6,513 of 18,037 Escape complaints in years with records). 3 ENGINE campaigns returned; 2014 and 2017-2019 returned none. Page states the mismatch.

Meets the count bar, not published:
- (Published 2026-11-24, see above.) Ford Explorer structure. In the 2026-11-13 cache structure is top in 2015 (412), 2016 (594), 2017 (665), 2018 (288). In the 2026-11-06 cache, structure is the most-named group in 2015
  (411), 2016 (592), 2017 (665), and 2018 (288), with body recalls whose years overlap (including
  24V031000). Re-fetch Explorer before publishing. Same rules: the roof-rail and trim notices name
  the vehicles, and the complaint count is not that population.
- (Published 2026-12-06, see above.) Ford Escape engine. Engine is the most-named group in 2013 (1,269), 2014 (728), 2017 (1,585),
  2018 (1,173), and 2019 (322) in the 2026-11-07 cache. An ENGINE-component recall was returned for
  2013 (13V583000, 1.6L). 2014, 2017, 2018, and 2019 did not return an ENGINE campaign. 2014's
  related notice (17V209000) is filed under ENGINE AND ENGINE COOLING, a different group. Do not
  publish until the page leads with that mismatch. Do not imply the 2013 recall explains later years.

Do not publish:
- A cross-model "transmission", "engine", or "steering" page. The group is too broad to mix models.
- Air bags, until each model-year's own recall notice is what names the defect. Do not add a
  supplier or a defect name that the notice does not use.
- Any best-year or worst-year list. There is no exposure-normalized denominator in this cache.

## Blocked / needs a look
- 2026-12-06 re-check: Nissan Murano 2018 still 18 complaints (2 recalls) after the full refresh; still a possible gap, no page. Nissan Frontier: fetched 2026-12-06 but not published; highest year 2012 has only 80 complaints (top group air bags, 23), 2010 and 2020 return 0 complaints, and the other years are 25-64, too thin for a page. Frontier removed from `models:` and its cache deleted; revisit only if a better source of volume appears.
- Nissan Murano 2018: on 2026-12-05 the complaints API returned 18 (2017: 107, 2019: 45) with 2 recalls. Above the 10% rule so not flagged, and the model hub names it "fewest", but MY2018 is mid-generation, so this looks like a possible API gap rather than a quiet year. No page; re-check on the weekly refresh.
- Ford F-150: on 2026-10-31 the complaints API returned 0 for model `F-150` 2012 and 2015 and 94 for
  2018, while the recalls API returned 14 recalls for 2015. That can't be the full complaint count for
  America's best-selling truck. Find the spelling NHTSA uses for F-150 complaints before adding it.
- Toyota Camry 2014: complaints API returned 14 (2013: 301, 2015: 271). Flagged on the site as a likely gap.
- Chevrolet Silverado 1500 2010: complaints API returned 0 but 3 recalls. Flagged as a likely gap.
- Toyota Tacoma 2010: on 2026-11-18 the complaints API returned 0 for TACOMA 2010 but 13 recalls (2011: 186, 2012: 295). Flagged on the site as a likely gap; no page.
- Toyota Camry 2014: re-checked 2026-11-18, complaints API now returns 15. Still flagged.
- Kia Sorento 2010: on 2026-11-21 the complaints API returned 3 (2 recalls) vs 1,521 for 2011 and 55 for 2009. Likely a model-changeover year with very few US vehicles rather than an API gap, but the gap rule only checks years with two neighbours, so the Sorento model page currently names 2010 as the "fewest" year (same as Cruze 2010 with 2). No page. Consider an edge-year rule (e.g. under 10 complaints while the only neighbour has over 100) so near-empty first years aren't ranked; don't use a 10% rule there, it would wrongly flag Explorer 2010 (115) and Grand Cherokee 2010 (118).
- Ram 1500 2010: on 2026-11-22 the complaints API returned 0 for make RAM model 1500 2010 (4 recalls; 2011: 689). The 2010 truck was still branded Dodge: make DODGE model `RAM 1500` 2010 returned 489 complaints. The site flags 2010 as a likely API gap; no page. A later fix could map 2010 to DODGE / RAM 1500 (needs a per-year nhtsa_make override in the fetch script).
  Re-checked 2026-12-02, not shipped: DODGE / `RAM 1500` 2010 returns 489 complaints but 0 recalls; RAM / 1500 2010 returns 0 complaints and 4 recalls (17V821000, 18V160000, 12V474000, 13V038000); DODGE / `RAM` 2010 returns 0 complaints and 5 recalls (10V200000, 10V616000, 10V657000, 10V315000, 10V009000), and one of those (10V657000) is for Ram 4500/5500 chassis cabs, so DODGE / RAM is not a 1500-only list. `nhtsa_make_by_year` would move both endpoints to DODGE and drop the 4 RAM / 1500 recalls; there is no complaints-only make override yet. Needs a `nhtsa_complaints_make_by_year` (complaints only) map in `scripts/fetch-nhtsa.mjs`, keep recalls on RAM / 1500, and decide whether the DODGE / RAM 2010 campaigns belong on the page (only those whose notice names the Ram 1500, e.g. 10V315000). Still flagged as a gap; no page.
- GMC Sierra 1500 2012 and 2016: on 2026-11-23 the complaints API returned 49 (2011: 366, 2013: 168) and 54 (2015: 819, 2017: 433), while Chevrolet Silverado 1500 (same platform) returned 284 and 804. Both are above the 10% neighbour rule so they are not flagged, and the Sierra model page names 2012 as the "fewest" year. No alternative NHTSA spelling (SIERRA, SIERRA 1500 LIMITED/HD/DENALI) returned complaints. Treat as a possible gap; no page for either year. 2010 returned 0 complaints with 4 recalls and is flagged.

- Chrysler 200 2010: on 2026-11-25 the complaints API returned 13 complaints and 0 recalls for CHRYSLER 200 2010 (2011: 336). That is above the new 10-complaint near-empty rule, so the Chrysler 200 model page names 2010 as the "fewest" year. It looks like an edge-year oddity (very few records next to a 336-complaint year), not a real quiet year. No page. A later rule could treat an edge year under 5% of its only neighbour as near-empty.
- Chrysler Town & Country 2017 and 2018: on 2026-11-28 each returned 0 complaints and 1 recall (18V524000) under TOWN AND COUNTRY. The model ended after MY2016, so this is probably a recall vehicle-list quirk, but the gap rule flags both as "API count looks incomplete". Not ranked, no page. A later rule could treat zero-complaint years after the last year with complaints as no-records when the only recall is a multi-model campaign.
- Kia Sorento 2010 / Chevrolet Cruze 2010: since 2026-11-25 both are marked near-empty (fewer than 10 complaints) and no longer named "fewest".

## Done outside the backlog
- 2026-12-09: nightly batch of three model years via extra_pages (no new models): `jeep/cherokee/2016` (1,420 complaints, 9 recalls, 1 with a park-it/park-outside warning 23V338000; power train most named, 643, 45%; engine 315, unknown/other 313, electrical system 298), `ford/edge/2017` (1,399 complaints, 8 recalls; engine most named, 723, 52%; engine and engine cooling 266, power train 150) and `jeep/grand-cherokee/2015` (1,373 complaints, 10 recalls; power train most named, 353, 26%; seats 317, engine 205; 130 complaints report a crash). Taken in backlog order (highest-count years not yet live). Edge 2017 adds a second Edge year (only 2011 was live). 33/33 model-years fetched 2026-12-09 (CHEROKEE, EDGE, GRAND CHEROKEE); counts moved up by 0-4 (Cherokee 2016 1,419 -> 1,420, 2017 1,346 -> 1,348, 2019 1,700 -> 1,704, 2020 346 -> 347; Edge 2013 2,452 -> 2,453, 2015 734 -> 735, 2018 866 -> 867), none went down, recall counts unchanged. No new gap flags (Cherokee 2010-2013 remain no-records). Sitemap 224 -> 227, nothing dropped, no pins. Next: Jeep Cherokee 2017 (1,348), Ram 1500 2013 (1,287), Kia Sorento 2016 (1,270), Hyundai Sonata 2015 (1,159), Ford Edge 2012 (1,135), Dodge Grand Caravan 2010 (1,042), Jeep Wrangler 2019 (753) via extra_pages; Colorado 2015 (499); Ram 1500 2019 (DT/Classic mix), Suburban recall split, Ram 1500 2010 and Murano 2018 still held.
- 2026-12-08: nightly batch of three model years via extra_pages (no new models): `jeep/grand-cherokee/2011` (1,640 complaints, 6 recalls; electrical system most named, 780, 48%; engine 344, service brakes 324; 61 complaints report a fire), `ram/1500/2015` (1,467 complaints, 18 recalls; steering most named, 344, 23%; engine 336 close behind, power train 228) and `jeep/wrangler/2012` (836 complaints, 10 recalls, 3 with park-it warnings 19V018000, 18V021000, 16V352000; power train most named, 282, 34%; steering 204, engine 173). Wrangler 2012 taken ahead of Jeep Cherokee 2016 (1,419, already three Cherokee years live) as a search gap: Wrangler is a top seller with only 2018 live, and 2012 is its second-highest year (single JK generation, no generation mix). 33/33 model-years fetched 2026-12-08 (GRAND CHEROKEE, RAM 1500, WRANGLER); counts moved up by 1-2 (Grand Cherokee 2018 860 -> 861, Wrangler 2018 1,832 -> 1,833, Ram 1500 2016 1,582 -> 1,583, 2020 658 -> 660), none went down. No new gap flags; Ram 1500 2010 still 0 complaints (blocked). Sitemap 221 -> 224, nothing dropped, no pins. Next: Jeep Cherokee 2016 (1,419), Ford Edge 2017 (1,399), Jeep Grand Cherokee 2015 (1,373), Jeep Cherokee 2017 (1,346), Ram 1500 2013 (1,287), Kia Sorento 2016 (1,270), Hyundai Sonata 2015, Ford Edge 2012, Dodge Grand Caravan 2010, Jeep Wrangler 2019 (753) via extra_pages; Colorado 2015 (499); Ram 1500 2019 (DT/Classic mix), Suburban recall split and Ram 1500 2010 still held.
- 2026-12-07: nightly batch of three high-count years via extra_pages (no new models): `jeep/cherokee/2019` (1,700 complaints, 11 recalls; power train most named, 852, 50%; engine 461, electrical system 344), `jeep/grand-cherokee/2012` (1,646 complaints, 11 recalls; electrical system most named, 837, 51%; engine 286, service brakes 278; 105 complaints report a fire) and `ram/1500/2016` (1,582 complaints, 17 recalls; steering most named, 321, 20%; engine 297, service brakes 254). 33/33 model-years fetched 2026-12-07 (CHEROKEE, GRAND CHEROKEE, RAM 1500); all counts unchanged since the 2026-12-06 refresh. Taken ahead of Tundra 2011 (135 complaints) and Colorado 2015 (499) because these were the three highest-count model years not yet live. Ram 1500 2019 (1,514, 30 recalls) not taken: MY2019 likely mixes the new DT truck and the carried-over 1500 Classic under one NHTSA name; needs a look before a page. Ram 1500 2010 still blocked. Sitemap 218 -> 221, nothing dropped, no pins. Next: Jeep Grand Cherokee 2011 (1,640), Ram 1500 2015 (1,467), Jeep Cherokee 2016 (1,419), Ford Edge 2017 (1,399), Jeep Grand Cherokee 2015 (1,373), Jeep Cherokee 2017 (1,346), Ram 1500 2013 (1,287), Kia Sorento 2016 (1,270), Hyundai Sonata 2015 (1,159), Ford Edge 2012 (1,135), Dodge Grand Caravan 2010 (1,042) via extra_pages; Colorado 2015 (499); Tundra 2011 (135) is thin; Suburban recall split and Ram 1500 2010 still held.
- 2026-12-06: weekly full refresh (`npm run fetch` 649/649 model-years) plus nightly batch: Chevrolet Colorado (new model, page `chevrolet/colorado/2016`, 719 complaints, 4 recalls; steering most named, 467), Toyota Tundra (new model, page `toyota/tundra/2012`, 156 complaints, 4 recalls; engine most named, 57; 2010 returns 0 complaints, flagged gap) and the Ford Escape engine component topic. Honda Odyssey 2019 (1,032 complaints, 20 recalls) dropped out of the featured set after the refresh and was pinned in extra_pages so its live URL stays. Colorado 2013-2014 return 1 complaint each (no US Colorado those years), 2010 returns 0. Nissan Frontier skipped as too thin (see Blocked).
- 2026-12-05: nightly batch of three: Jeep Compass (new model, page `jeep/compass/2018`), Nissan Murano (new model, page `nissan/murano/2015`), plus `volkswagen/jetta/2019` (556 complaints, 11 recalls; power train most named, 163, 29%; electrical system 155, engine 150; one park-it warning, 19V879000) via extra_pages. 33/33 model-years fetched 2026-12-05 (COMPASS, MURANO, JETTA); Jetta 2019 555 -> 556, other Jetta years unchanged, none went down. No new gap flags; Murano 2018 (18) noted as a possible gap (see Blocked). Sitemap 208 -> 213, nothing dropped, no pins. Suburban (recall-spelling decision) and Ram 1500 2010 (complaints-only make override) still held. Next: Sunday 2026-12-06 weekly full refresh; new-model ideas to spot-check: Chevrolet Colorado (2010 looks like a gap), Nissan Frontier, Toyota Tundra (2010 looks like a gap), Hyundai Santa Fe XL only if more data; Ford Escape engine component topic (page must lead with the campaign mismatch).
- 2026-12-04: nightly batch of three: Ford Expedition (new model, page `ford/expedition/2019`), Jeep Patriot (new model, page `jeep/patriot/2014`), plus `toyota/prius/2012` (688 complaints, 6 recalls; service brakes most named, 322, 47%) via extra_pages. 33/33 model-years fetched 2026-12-04 (EXPEDITION, PATRIOT, PRIUS); Prius counts unchanged since 2026-12-02. No new gap flags. Sitemap 203 -> 208, nothing dropped, no pins. Suburban spelling found but not shipped (see the spot-check note below). Next: Jetta 2019 (555) via extra_pages; Chevrolet Suburban (needs a recall-spelling decision); Ram 1500 2010 complaints-only make override; Sunday 2026-12-06 weekly full refresh.
- 2026-12-03: nightly batch of three new models: Volkswagen Jetta (page `volkswagen/jetta/2010`, new make page `/volkswagen/`), Chevrolet Impala (page `chevrolet/impala/2014`), GMC Yukon (page `gmc/yukon/2015`). 33/33 model-years fetched 2026-12-03 (JETTA, IMPALA, YUKON). No new gap flags; Jetta 2018 (32) and Yukon 2014 (61) are changeover-year lows above the 10% rule (Jetta 2018 is named "fewest"); Impala 2014 likely mixes IMPALA and IMPALA LIMITED. Sitemap 196 -> 203, nothing dropped, no pins. Next: Ford Expedition (re-checked 2026-12-03: 58/0, 71/0, 119/3, 93/0, 72/0, 165/3, 217/3, 360/4, 390/14, 537/11, 436/18 for 2010–2020; plausible), Jeep Patriot; find the Suburban spelling; Prius 2012 (688) and Jetta 2019 (555) via extra_pages; Ram 1500 2010 still needs a complaints-only make override. Sunday 2026-12-06: weekly full refresh.
- 2026-12-02: nightly batch of three: Toyota Prius (new model, page `toyota/prius/2010`), plus `ford/mustang/2011` (467 complaints, 5 recalls; power train most named, 200; 3 park-it/park-outside recalls) and `kia/soul/2016` (836 complaints, 2 recalls; engine most named, 570) via extra_pages. 33/33 model-years fetched 2026-12-02 (MUSTANG, SOUL, PRIUS); Mustang unchanged, Soul 2015 911 -> 912, none went down. No new gap flags. Sitemap 192 -> 196, nothing dropped, no pins. Ram 1500 2010 override skipped (see Blocked: the recall spelling does not line up). Next: new models Volkswagen Jetta, Chevrolet Impala, GMC Yukon, Ford Expedition (spot-checked 2026-12-02, re-fetch first); find the Suburban spelling; Prius 2012 (688) via extra_pages. Sunday 2026-12-06: weekly full refresh.
- 2026-12-01: nightly batch of three: Chevrolet Tahoe (new model, page `chevrolet/tahoe/2015`), plus `hyundai/tucson/2017` (1,099 complaints, 3 recalls; engine most named, 606) and `kia/soul/2014` (908 complaints, 5 recalls; engine most named, 557) via extra_pages. 33/33 model-years fetched 2026-12-01 (TAHOE, TUCSON, SOUL); Tucson/Soul counts moved up by 0–2 since 2026-11-29, none went down. No new gap flags. Sitemap 188 -> 192, nothing dropped, no pins. Next: Mustang 2011 and Soul 2016 via extra_pages; Ram 1500 2010 via per-year make/model override (DODGE / RAM 1500, check recalls spelling); Santa Fe XL only if NHTSA adds years; new-model ideas to spot-check: Chevrolet Suburban, Chevrolet Colorado, Nissan Frontier, Toyota Tundra, GMC Yukon, Ford Expedition. Sunday 2026-12-06: weekly full refresh.
- 2026-11-30: nightly batch of three new models: Hyundai Santa Fe, Hyundai Santa Fe Sport (separate models per the 2026-11-30 decision) and Ford Mustang. 33/33 model-years fetched 2026-11-30 (SANTA FE, SANTA FE SPORT, MUSTANG). Santa Fe XL deferred (one year, 26 complaints: too thin). Sitemap 182 -> 188, nothing dropped, no pins. Next: Chevrolet Tahoe (re-check 2014), Santa Fe XL if it gets more data; Tucson 2017, Soul 2014 and Mustang 2011 via extra_pages; Ram 1500 2010 via per-year make/model override.
- 2026-11-29: nightly batch of three new models (Dodge Journey, Dodge Durango, GMC Acadia) plus the Sunday weekly refresh: `npm run fetch` 517/517 model-years on 2026-11-29. No complaint or recall count went down; flagged gaps unchanged (Camry 2014 now 16). The refresh made `honda/odyssey/2019` (1,025 complaints, 20 recalls; forward collision avoidance most named) Odyssey's automatic top-year page, so it ships tonight too, and the live `honda/odyssey/2018` is pinned. Santa Fe held back for the SANTA FE / SANTA FE SPORT split (see new-model backlog). Next: Santa Fe decision, Mustang, Tahoe; Tucson 2017 and Soul 2014 via extra_pages; Ram 1500 2010 via per-year make/model override.
- 2026-11-28: nightly batch of three new models: Chrysler Town & Country (needed the new per-endpoint/per-year NHTSA spelling override in `scripts/fetch-nhtsa.mjs`; model, model-year and llms-full templates name the 2010 complaints spelling), Hyundai Tucson, Kia Soul. 33/33 model-years fetched 2026-11-28. New-model backlog is now empty. Next ideas (spot-checked 2026-11-28 on complaintsByVehicle, 2012/2015/2017): Hyundai Santa Fe (356/255/979; check SANTA FE SPORT / SANTA FE XL split first), Dodge Journey (377/554/202), Dodge Durango (640/505/215), GMC Acadia (302/261/711), Ford Mustang (470/440/269), Chevrolet Tahoe (181/663/175); Tucson 2017 and Soul 2014 via extra_pages; Ram 1500 2010 could now use `nhtsa_make_by_year: { 2010: DODGE }` + `nhtsa_model_by_year: { 2010: RAM 1500 }` (check recalls spelling too).
- 2026-11-27: nightly batch of three: Chevrolet Traverse, Toyota 4Runner (new models) and Ford Edge 2011 via extra_pages (Edge re-fetched 11/11, 2011: 1,803 complaints, 3 recalls; electrical system most named). 33 model-years fetched 2026-11-27 (Traverse, 4Runner, Edge). Next: Chrysler Town & Country (needs per-year nhtsa_model override in the fetch script).
- 2026-11-26: nightly batch of three new models: Dodge Charger, Ford Edge, Jeep Wrangler (Wrangler taken ahead of Traverse as a missing top seller). 33/33 model-years fetched 2026-11-26. Next: Chevrolet Traverse, Toyota 4Runner, Chrysler Town & Country (needs per-year nhtsa_model override), Ford Edge 2011 via extra_pages.
- 2026-11-25: nightly batch of three new models: Honda Ridgeline, Toyota Sienna, Chrysler 200. Added a near-empty rule in `src/lib/data.js`: a year with fewer than 10 complaints that is not already a no-records or gap year is marked `sparse`, shown as "fewer than 10 complaints, too few to compare", and left out of the most/fewest order (model, model-year, topic, llms-full and about templates updated). This takes Cruze 2010 (2), Sorento 2010 (3), Ridgeline 2015 (2) and Chrysler 200 2018 (1) out of the "fewest" answers.
- 2026-11-24: nightly batch of three: Honda Pilot, Honda Odyssey (new models) and the Ford Explorer structure component topic. Explorer re-fetched 11/11 years. Sitemap compared with live: nothing dropped, so no new pins (146 live URLs -> 151).
- 2026-11-22: weekly full refresh, `npm run fetch` 308/308 model-years (shipped with the Outback/Forester/Ram 1500 pages).
- 2026-11-15: weekly full refresh, `npm run fetch` 187/187 model-years (shipped with the Cruze/Silverado pages).
- 2026-11-12: authorized search-impressions batch (not a nightly page). Model-year pages gained computed FAQ answers: most common
  problems, recall for the top component group, listed recall campaigns, "is it reliable". Model pages gained "years should I avoid"
  (no avoid list; raw counts and caveats only) and "most common problems" answers. IndexNow added (key file at the site root, ping step in the
  Pages workflow). Sitemap `lastmod` for model-year and model pages follows the later of the data-checked date and
  `model_year_content_updated` in `src/_data/site.json`; bump that date only when the template content changes. Component-topic pages use the same date.


## Decision 2026-11-30 (Jamal)
Hyundai Santa Fe: keep SANTA FE, SANTA FE SPORT, and SANTA FE XL as three separate models, each with its own hub and year pages under its NHTSA name. Do not combine them. Santa Fe is unblocked for the next nightly run.
