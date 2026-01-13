import fs from "node:fs";

const OVERPASS_ENDPOINT = "https://overpass.private.coffee/api/interpreter";
const OUTPUT_FILE = "src/data/wisata_depok.json";
const TARGET_LIMIT = 30;

/* =====================
   Helper
===================== */

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

function buildAddress(tags) {
  return (
    [
      tags["addr:street"],
      tags["addr:suburb"],
      tags["addr:city"] || "Depok",
    ]
      .filter(Boolean)
      .join(", ") || "—"
  );
}

function pickCategory(tags) {
  if (tags.tourism === "museum") return "Museum";
  if (tags.leisure === "park") return "Taman";
  if (tags.leisure === "nature_reserve") return "Wisata Alam";
  if (tags.natural === "water") return "Wisata Alam";
  if (tags.amenity === "cinema") return "Hiburan";
  if (tags.amenity === "theatre") return "Seni & Budaya";
  if (tags.amenity === "arts_centre") return "Seni & Budaya";
  return "Wisata Umum";
}

function pickIndoorOutdoor(tags) {
  if (
    tags.tourism === "museum" ||
    tags.amenity === "cinema" ||
    tags.amenity === "theatre" ||
    tags.amenity === "arts_centre"
  ) {
    return "Indoor";
  }
  return "Outdoor";
}

function pickDistrict(tags) {
  return (
    tags["addr:district"] ||
    tags["addr:subdistrict"] ||
    tags["is_in:subdistrict"] ||
    "Tidak diketahui"
  );
}

/* =====================
   Overpass (FIXED)
===================== */

async function fetchWisataDepok() {
  const query = `
[out:json][timeout:25];

// Kota Depok via Wikidata (PALING STABIL)
area["wikidata"="Q1855"]->.depok;

(
  nwr(area.depok)["leisure"~"park|nature_reserve|garden|playground"]["name"];
  nwr(area.depok)["tourism"~"museum|attraction"]["name"];
  nwr(area.depok)["amenity"~"cinema|theatre|arts_centre"]["name"];
  nwr(area.depok)["natural"="water"]["name"];
);

out center tags;
`;

  const res = await fetch(OVERPASS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: new URLSearchParams({ data: query }),
  });

  if (!res.ok) {
    throw new Error(`Overpass error ${res.status}`);
  }

  const json = await res.json();
  return json.elements || [];
}

/* =====================
   Generate
===================== */

async function generateWisata() {
  const elements = await fetchWisataDepok();
  const seen = new Set();
  const results = [];

  for (const el of elements) {
    const tags = el.tags || {};
    if (!tags.name) continue;

    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (!lat || !lng) continue;

    const key = `${tags.name}|${lat.toFixed(5)}|${lng.toFixed(5)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    results.push({
      id: `wd-${String(results.length + 1).padStart(3, "0")}`,
      name: tags.name,
      slug: slugify(tags.name),
      category: pickCategory(tags),
      indoorOutdoor: pickIndoorOutdoor(tags),
      district: pickDistrict(tags),
      address: buildAddress(tags),
      city: "Kota Depok",
      location: { lat, lng },
      description: "Tempat wisata di Kota Depok (Sumber: OpenStreetMap)",
      source: {
        osm: `${el.type}-${el.id}`,
      },
      images: [],
    });
  }

  return results.slice(0, TARGET_LIMIT);
}

/* =====================
   Main
===================== */

async function main() {
  console.log("⏳ Mengambil data wisata Kota Depok...");

  const data = await generateWisata();

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(data, null, 2));

  console.log(`🎉 Selesai! Total wisata: ${data.length}`);
  console.log(`📁 Output: ${OUTPUT_FILE}`);
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
