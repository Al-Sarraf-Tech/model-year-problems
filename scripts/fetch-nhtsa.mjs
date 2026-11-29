#!/usr/bin/env node
// Fetches NHTSA complaints + recalls for every model-year in vehicles.yaml and writes
// a lean cache to data/nhtsa/<make>-<model>-<year>.json (committed to the repo).
// The site build reads only this cache, so builds are reproducible and never hit the API.
//
//   node scripts/fetch-nhtsa.mjs                 # everything in vehicles.yaml
//   node scripts/fetch-nhtsa.mjs honda-accord     # one model, all years
//   node scripts/fetch-nhtsa.mjs honda-accord-2014
//
// Complaint narratives are NOT stored or published: owner reports can contain personal
// details, and the site only publishes counts. Recall records are stored in full
// (they are short NHTSA notices about the vehicle, not about people).
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "data/nhtsa");
const cfg = yaml.load(fs.readFileSync(path.join(ROOT, "vehicles.yaml"), "utf8"), { schema: yaml.CORE_SCHEMA });
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const filter = process.argv[2] ? slug(process.argv[2]) : null;
const jobs = [];
for (const m of cfg.models) {
  for (let y = cfg.years[0]; y <= cfg.years[1]; y++) {
    const key = `${slug(m.make)}-${slug(m.model)}-${y}`;
    if (filter && !(key === filter || key.startsWith(filter + "-"))) continue;
    // Per-year spelling overrides. NHTSA sometimes files one model under different names in
    // different years, and even differently in its complaints and recalls data. Example:
    // CHRYSLER 2010 complaints are under "TOWN & COUNTRY" while 2010 recalls and all 2011+
    // records are under "TOWN AND COUNTRY". Each map takes a year -> exact API value:
    //   nhtsa_make_by_year / nhtsa_model_by_year      both endpoints
    //   nhtsa_complaints_model_by_year                complaintsByVehicle only
    const { nhtsa_model_by_year, nhtsa_make_by_year, nhtsa_complaints_model_by_year, ...base } = m;
    const nhtsa_make = nhtsa_make_by_year?.[y] ?? m.nhtsa_make;
    const nhtsa_model = nhtsa_model_by_year?.[y] ?? m.nhtsa_model;
    const nhtsa_complaints_model = nhtsa_complaints_model_by_year?.[y] ?? nhtsa_model;
    jobs.push({ ...base, nhtsa_make, nhtsa_model, nhtsa_complaints_model, year: y, key });
  }
}

async function getJson(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "ModelYearProblems/1.0 (+https://modelyearproblems.com/about/)" } });
      if (res.status === 400 || res.status === 404) return null; // NHTSA answers 400 when it has no records
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (attempt === 4) throw new Error(`${url}: ${e.message}`);
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
}

const isoFromNhtsa = (s, order) => {
  // complaints use MM/DD/YYYY, recalls use DD/MM/YYYY
  if (!s) return null;
  const [a, b, y] = s.split("/");
  const [mm, dd] = order === "mdy" ? [a, b] : [b, a];
  return `${y}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
};

// recallsByVehicle does not include how many vehicles a campaign might cover.
// campaignNumber does, as one figure for the whole campaign (every model row
// repeats it). Cached so each campaign is requested once per run.
const campaignCache = new Map();
function campaignInfo(num) {
  if (!campaignCache.has(num)) campaignCache.set(num, loadCampaign(num));
  return campaignCache.get(num);
}
async function loadCampaign(num) {
  const url = `https://api.nhtsa.gov/recalls/campaignNumber?campaignNumber=${encodeURIComponent(num)}`;
  const empty = {
    has_potential_units: false,
    potential_units: null,
    potential_units_source_url: null,
    potential_units_source_title: null,
    campaign_vehicle_count: null,
    campaign_vehicles: [],
    campaign_vehicles_truncated: false,
  };
  let data;
  try { data = await getJson(url); } catch (e) { console.error(`✗ campaign ${num}: ${e.message}`); return empty; }
  const rows = data?.results || [];
  if (!rows.length) return empty;
  const units = [...new Set(rows.map((r) => r.PotentialNumberofUnitsAffected).filter((v) => v !== undefined && v !== null && v !== "").map(Number))].filter((n) => Number.isFinite(n));
  const seen = new Set();
  const vehicles = [];
  for (const r of rows) {
    const key = `${r.ModelYear}|${r.Make}|${r.Model}`;
    if (seen.has(key)) continue;
    seen.add(key);
    vehicles.push({ year: String(r.ModelYear ?? ""), make: String(r.Make ?? ""), model: String(r.Model ?? "") });
  }
  return {
    has_potential_units: units.length === 1,
    potential_units: units.length === 1 ? units[0] : null,
    potential_units_source_url: url,
    potential_units_source_title: "NHTSA Recalls API (campaignNumber)",
    campaign_vehicle_count: vehicles.length,
    campaign_vehicles: vehicles.slice(0, 24),
    campaign_vehicles_truncated: vehicles.length > 24,
  };
}

async function run(job) {
  const q = `make=${encodeURIComponent(job.nhtsa_make)}&model=${encodeURIComponent(job.nhtsa_model)}&modelYear=${job.year}`;
  const qc = `make=${encodeURIComponent(job.nhtsa_make)}&model=${encodeURIComponent(job.nhtsa_complaints_model)}&modelYear=${job.year}`;
  const complaintsUrl = `https://api.nhtsa.gov/complaints/complaintsByVehicle?${qc}`;
  const recallsUrl = `https://api.nhtsa.gov/recalls/recallsByVehicle?${q}`;
  const [c, r] = await Promise.all([getJson(complaintsUrl), getJson(recallsUrl)]);
  // Compact rows (see complaints_fields) keep the committed cache small.
  const complaints = (c?.results || []).map((x) => [
    x.odiNumber,
    isoFromNhtsa(x.dateComplaintFiled, "mdy"),
    String(x.components || ""),
    x.crash ? 1 : 0,
    x.fire ? 1 : 0,
    Number(x.numberOfInjuries || 0),
    Number(x.numberOfDeaths || 0),
  ]);
  const recalls = (r?.results || []).map((x) => ({
    campaign: x.NHTSACampaignNumber,
    received: isoFromNhtsa(x.ReportReceivedDate, "dmy"),
    manufacturer: x.Manufacturer,
    component: x.Component,
    summary: x.Summary,
    consequence: x.Consequence,
    remedy: x.Remedy,
    park_it: !!x.parkIt,
    park_outside: !!x.parkOutSide,
    over_the_air: !!x.overTheAirUpdate,
  }));
  const infos = new Map();
  for (const num of new Set(recalls.map((r) => r.campaign).filter(Boolean))) infos.set(num, await campaignInfo(num));
  for (const r of recalls) Object.assign(r, infos.get(r.campaign) || {});
  const out = {
    make: job.make,
    model: job.model,
    year: job.year,
    nhtsa_make: job.nhtsa_make,
    nhtsa_model: job.nhtsa_model,
    // Only present when the complaints spelling differs from nhtsa_model for this year.
    ...(job.nhtsa_complaints_model !== job.nhtsa_model ? { nhtsa_complaints_model: job.nhtsa_complaints_model } : {}),
    checked: today,
    complaints_source_url: complaintsUrl,
    complaints_source_title: "NHTSA Complaints API (complaintsByVehicle)",
    complaints_reported_count: c?.count ?? 0,
    recalls_source_url: recallsUrl,
    recalls_source_title: "NHTSA Recalls API (recallsByVehicle)",
    recalls_reported_count: r?.Count ?? 0,
    complaints_fields: ["odi_number", "date_filed", "components_raw", "crash", "fire", "injuries", "deaths"],
    complaints,
    recalls,
  };
  fs.writeFileSync(path.join(OUT, `${job.key}.json`), JSON.stringify(out) + "\n");
  return `${job.key}: ${complaints.length} complaints (API count ${out.complaints_reported_count}), ${recalls.length} recalls`;
}

fs.mkdirSync(OUT, { recursive: true });
let i = 0, failed = 0;
async function worker() {
  while (i < jobs.length) {
    const job = jobs[i++];
    try { console.log(await run(job)); } catch (e) { failed++; console.error(`✗ ${job.key}: ${e.message}`); }
    await new Promise((r) => setTimeout(r, 250));
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log(`Done: ${jobs.length - failed}/${jobs.length} model-years fetched on ${today}.`);
if (failed) process.exit(1);
