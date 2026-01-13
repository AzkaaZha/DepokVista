import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Popup,
  useMap,
  CircleMarker,
} from "react-leaflet";
import { Link } from "react-router-dom";
import { MapPin, List, X, Maximize2 } from "lucide-react";
import L from "leaflet";
import { wisataData, getCategories } from "../data/wisata";
import "leaflet/dist/leaflet.css";

// Fix leaflet default icon issue (aman walau pakai CircleMarker)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL(
    "leaflet/dist/images/marker-icon-2x.png",
    import.meta.url
  ).toString(),
  iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).toString(),
  shadowUrl: new URL(
    "leaflet/dist/images/marker-shadow.png",
    import.meta.url
  ).toString(),
});

const MapController = ({ center, zoom, animate = false }) => {
  const map = useMap();

  useEffect(() => {
    if (!center || !zoom) return;
    map.setView(center, zoom, { animate, duration: 0.6 });
  }, [center, zoom, animate, map]);

  return null;
};

// Kecamatan Depok
const KECAMATAN_DEPOK = [
  "Semua",
  "Beji",
  "Bojongsari",
  "Cilodong",
  "Cimanggis",
  "Cinere",
  "Cipayung",
  "Limo",
  "Pancoran Mas",
  "Sawangan",
  "Sukmajaya",
  "Tapos",
];

const CATEGORY_COLORS = [
  "#ef4444", "#3b82f6", "#10b981", "#f59e0b",
  "#8b5cf6", "#06b6d4", "#ec4899", "#64748b",
];

const getColorForCategory = (category, categories) => {
  const idx = Math.max(0, categories.indexOf(category));
  return CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
};

// Kalau route kamu sudah jadi wisata, ganti:
const DETAIL_PATH = (slug) => `/umkm/${slug}`; // -> `/wisata/${slug}`

const MapPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedKecamatan, setSelectedKecamatan] = useState("Semua");
  const [focusedItem, setFocusedItem] = useState(null);

  const mapRef = useRef(null);
  const categories = useMemo(() => getCategories(), []);

  // Ambil field kecamatan dari data (fallback ke campus biar kompatibel)
  const getKecamatanOfItem = (item) =>
    (item?.kecamatan || item?.campus || "").trim();

  // Hitung center per kecamatan (rata-rata koordinat dari data)
  const kecamatanCenters = useMemo(() => {
    const sums = new Map(); // kecamatan -> {latSum,lngSum,count}
    const add = (k, lat, lng) => {
      if (!k) return;
      const cur = sums.get(k) || { latSum: 0, lngSum: 0, count: 0 };
      cur.latSum += lat;
      cur.lngSum += lng;
      cur.count += 1;
      sums.set(k, cur);
    };

    for (const item of wisataData) {
      const k = getKecamatanOfItem(item);
      const lat = item?.location?.lat;
      const lng = item?.location?.lng;
      if (typeof lat === "number" && typeof lng === "number") add(k, lat, lng);
    }

    // pusat "Semua" = rata-rata semua titik
    let allLat = 0, allLng = 0, allCount = 0;
    for (const item of wisataData) {
      const lat = item?.location?.lat;
      const lng = item?.location?.lng;
      if (typeof lat === "number" && typeof lng === "number") {
        allLat += lat; allLng += lng; allCount += 1;
      }
    }

    const centers = new Map();
    centers.set("Semua", allCount ? [allLat / allCount, allLng / allCount] : [-6.3630548, 106.8437469]);

    for (const [k, v] of sums.entries()) {
      if (v.count > 0) centers.set(k, [v.latSum / v.count, v.lngSum / v.count]);
    }

    return centers;
  }, []);

  // Base center & zoom
  const baseCenter = useMemo(() => {
    // kalau kecamatan belum punya data, fallback ke "Semua"
    return kecamatanCenters.get(selectedKecamatan) || kecamatanCenters.get("Semua");
  }, [kecamatanCenters, selectedKecamatan]);

  const baseZoom = selectedKecamatan === "Semua" ? 12 : 14;

  // Filter data
  const filteredItems = useMemo(() => {
    return wisataData
      .filter((u) => {
        if (selectedKecamatan === "Semua") return true;
        return getKecamatanOfItem(u) === selectedKecamatan;
      })
      .filter((u) => (selectedCategory === "Semua" ? true : u.category === selectedCategory));
  }, [selectedKecamatan, selectedCategory]);

  // Jika fokus, tampil 1 item saja
  const displayedItems = useMemo(() => {
    return focusedItem ? [focusedItem] : filteredItems;
  }, [focusedItem, filteredItems]);

  // Count per kategori (berdasarkan pool kecamatan)
  const categoryCount = useMemo(() => {
    const counts = new Map();
    for (const c of categories) counts.set(c, 0);

    const pool = wisataData.filter((u) =>
      selectedKecamatan === "Semua" ? true : getKecamatanOfItem(u) === selectedKecamatan
    );

    for (const u of pool) {
      counts.set(u.category, (counts.get(u.category) || 0) + 1);
    }

    counts.set("Semua", pool.length);
    return counts;
  }, [categories, selectedKecamatan]);

  const handleResetView = () => {
    setFocusedItem(null);
    const map = mapRef.current;
    if (map) map.closePopup();
  };

  const handleFocus = (item) => {
    if (focusedItem?.id === item.id) {
      handleResetView();
      return;
    }
    setFocusedItem(item);
    const map = mapRef.current;
    if (map) map.closePopup();
  };

  const mapCenter = focusedItem
    ? [focusedItem.location.lat, focusedItem.location.lng]
    : baseCenter;

  const mapZoom = focusedItem ? 16 : baseZoom;

  return (
    <div className="relative z-10 min-h-screen">
      {/* Header */}
      <div className="relative z-10 py-8 text-white shadow-lg bg-custom-primary dark:bg-gray-800">
        <div className="container px-4 mx-auto">
          <div>
            <div className="flex items-center mb-3 space-x-3">
              <MapPin className="w-8 h-8 text-custom-accent" />
              <h1 className="text-4xl font-bold md:text-5xl">Peta Interaktif</h1>
            </div>
            <p className="text-gray-200 dark:text-gray-400">
              {focusedItem
                ? `Menampilkan: ${focusedItem.name}`
                : "Pilih kecamatan & kategori untuk melihat lokasi wisata di Depok."}
            </p>
          </div>
        </div>
      </div>

      <div className="container relative z-10 px-4 py-8 mx-auto">
        {/* Filter Bar */}
        <div className="flex flex-col gap-3 mb-6 md:flex-row md:items-center md:gap-4">
          {/* Reset View */}
          {focusedItem && (
            <button
              type="button"
              onClick={handleResetView}
              className="flex items-center px-5 py-3 space-x-2 font-semibold transition-all duration-200 shadow-lg rounded-xl bg-custom-accent text-custom-primary hover:bg-yellow-500 w-fit"
            >
              <Maximize2 className="w-5 h-5" />
              <span>Lihat Semua</span>
            </button>
          )}

          {/* Dropdown Kecamatan */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Kecamatan:
            </span>
            <select
              value={selectedKecamatan}
              onChange={(e) => {
                setSelectedKecamatan(e.target.value);
                setFocusedItem(null);
                const map = mapRef.current;
                if (map) map.closePopup();
              }}
              className="px-4 py-3 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-2 border-gray-300 dark:border-gray-700 focus:outline-none focus:border-custom-primary dark:focus:border-custom-accent shadow-md"
            >
              {KECAMATAN_DEPOK.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          {/* Category Buttons (tetap tombol, tapi bisa juga dropdown kalau mau) */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setFocusedItem(null);
                  const map = mapRef.current;
                  if (map) map.closePopup();
                }}
                className={`px-5 py-3 rounded-xl font-semibold transition-all duration-200 shadow-md hover:-translate-y-0.5 ${
                  selectedCategory === cat
                    ? "bg-custom-primary dark:bg-custom-accent text-white dark:text-custom-primary"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                title={`Total: ${categoryCount.get(cat) || 0}`}
              >
                {cat} ({categoryCount.get(cat) || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Focus Banner */}
        {focusedItem && (
          <div className="p-4 mb-6 shadow-lg bg-gradient-to-r from-custom-accent to-yellow-400 text-custom-primary rounded-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{focusedItem.name}</p>
                <p className="text-sm opacity-90">
                  Klik item yang sama lagi untuk kembali melihat semua.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetView}
                className="p-2 text-white transition-colors rounded-lg bg-custom-primary hover:bg-blue-800"
                aria-label="Tutup fokus"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Map & Sidebar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Map */}
          <div className="overflow-hidden lg:col-span-2 card" style={{ height: "450px" }}>
            <MapContainer
              center={baseCenter}
              zoom={baseZoom}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom={true}
              preferCanvas={true}
              whenCreated={(map) => (mapRef.current = map)}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                updateWhenIdle={true}
                keepBuffer={2}
              />

              <MapController center={mapCenter} zoom={mapZoom} animate={Boolean(focusedItem)} />

              {displayedItems.map((item) => {
                const isSelected = focusedItem?.id === item.id;
                const color = getColorForCategory(item.category, categories);
                const radius = isSelected ? 11 : 8;

                return (
                  <CircleMarker
                    key={item.id}
                    center={[item.location.lat, item.location.lng]}
                    radius={radius}
                    pathOptions={{
                      color: isSelected ? "#fbbf24" : "#ffffff",
                      weight: isSelected ? 3 : 2,
                      fillColor: color,
                      fillOpacity: 0.9,
                    }}
                    eventHandlers={{ click: () => handleFocus(item) }}
                  >
                    <Popup>
                      <div className="p-2 text-center" style={{ minWidth: "240px" }}>
                        {/* Optional: kalau mau super ringan, hapus gambar ini */}
                        {item?.images?.[0] ? (
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="object-cover w-full h-28 mb-3 rounded-lg"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : null}

                        <span
                          className="inline-block px-2 py-1 mb-2 text-xs font-bold rounded-full"
                          style={{ background: "#fde68a", color: "#1f2937" }}
                        >
                          {item.category}
                        </span>

                        <h3 className="mb-1 text-lg font-bold text-custom-primary">{item.name}</h3>
                        <p className="mb-3 text-xs text-gray-600">
                          {(item.address || "").split(",")[0]}
                        </p>

                        <div className="flex flex-col space-y-2">
                          <Link
                            to={DETAIL_PATH(item.slug)}
                            className="inline-block px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 rounded-lg bg-custom-primary hover:bg-blue-800"
                          >
                            📋 Lihat Detail
                          </Link>
                          <a
                            href={`https://www.google.com/maps?q=${item.location.lat},${item.location.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 py-2 text-sm font-semibold transition-colors duration-200 rounded-lg bg-custom-accent text-custom-primary hover:bg-yellow-500"
                          >
                            🗺️ Buka di Maps
                          </a>
                        </div>
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="p-4 card" style={{ maxHeight: "450px", overflowY: "auto" }}>
              <h2 className="flex items-center mb-4 space-x-2 text-2xl font-bold text-custom-primary dark:text-custom-accent">
                <List className="w-6 h-6" />
                <span>Daftar Wisata ({displayedItems.length})</span>
              </h2>

              <div className="space-y-3">
                {displayedItems.map((item) => {
                  const isActive = focusedItem?.id === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleFocus(item)}
                      className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                        isActive
                          ? "bg-custom-primary dark:bg-custom-accent text-white dark:text-custom-primary shadow-lg ring-2 ring-custom-accent"
                          : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        {/* Optional thumbnail: hapus kalau masih berat */}
                        {item?.images?.[0] ? (
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="flex-shrink-0 object-cover w-16 h-16 rounded-lg"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-gray-300 dark:bg-gray-700 flex-shrink-0" />
                        )}

                        <div className="flex-grow min-w-0">
                          <h3 className="mb-1 text-sm font-bold truncate">{item.name}</h3>
                          <span
                            className={`inline-block text-xs font-bold px-2 py-1 rounded-full mb-1 ${
                              isActive ? "bg-white/20" : "bg-custom-accent text-custom-primary"
                            }`}
                          >
                            {item.category}
                          </span>
                          <p className="text-xs truncate opacity-80">
                            {(item.address || "").split(",")[0]}
                          </p>
                        </div>
                      </div>

                      <Link
                        to={DETAIL_PATH(item.slug)}
                        onClick={(e) => e.stopPropagation()}
                        className={`mt-3 block text-center px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-200 ${
                          isActive
                            ? "bg-white/20 hover:bg-white/30"
                            : "bg-custom-primary dark:bg-custom-accent text-white dark:text-custom-primary hover:bg-blue-800 dark:hover:bg-yellow-500"
                        }`}
                      >
                        📋 Lihat Detail
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="p-4 mt-6 card">
          <h3 className="mb-3 font-bold text-custom-primary dark:text-custom-accent">
            📌 Legenda & Petunjuk
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Warna Kategori:
              </p>

              <div className="flex flex-wrap gap-4">
                {categories
                  .filter((c) => c !== "Semua")
                  .map((c) => (
                    <div key={c} className="flex items-center space-x-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ background: getColorForCategory(c, categories) }}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{c}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Cara Pakai:
              </p>
              <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                <li>✅ Pilih kecamatan untuk membatasi area</li>
                <li>✅ Klik titik pada peta untuk fokus 1 wisata</li>
                <li>✅ Klik item yang sama lagi untuk kembali melihat semua</li>
                <li>✅ Gunakan “Lihat Semua” untuk reset</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MapPage;
