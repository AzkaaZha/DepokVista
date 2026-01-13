import React, { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Link } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix leaflet default icon issue (Vite/React modern friendly)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).toString(),
  iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).toString(),
  shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).toString(),
});

// Center kampus (buat auto-center saat filter)
const CAMPUS_CENTER = {
  "STT NF Kampus A (Depok)": { lat: -6.3630548, lng: 106.8437469 },
  "STT NF Kampus B (Lenteng Agung)": { lat: -6.3529191685240205, lng: 106.83261287116372 },
};

const MapView = ({
  // === MODE 1: Single marker (kompatibel sama versi lama)
  location,
  name,
  address,
  slug,

  // === MODE 2: Multi marker
  items = [],          // array umkm
  campus = "Semua",    // filter kampus aktif

  zoom = 16,
  height = "400px",
  showPopup = true,
  scrollWheelZoom = false,
}) => {
  const isMulti = Array.isArray(items) && items.length > 0;

  const center = useMemo(() => {
    // Kalau multi mode & kampus dipilih, center ke kampus
    if (isMulti && campus !== "Semua" && CAMPUS_CENTER[campus]) {
      return CAMPUS_CENTER[campus];
    }

    // Kalau multi mode tanpa kampus, center ke titik pertama
    if (isMulti) return items[0].location;

    // Kalau single mode
    if (location) return location;

    // fallback
    return CAMPUS_CENTER["STT NF Kampus A (Depok)"];
  }, [isMulti, campus, items, location]);

  return (
    <div className="overflow-hidden shadow-lg rounded-xl" style={{ height }}>
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={scrollWheelZoom}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* MULTI MODE */}
        {isMulti &&
          items.map((u) => (
            <Marker key={u.id} position={[u.location.lat, u.location.lng]}>
              {showPopup && (
                <Popup>
                  <div className="p-2" style={{ minWidth: 220 }}>
                    <h3 className="mb-1 font-bold text-custom-primary">{u.name}</h3>
                    <p className="mb-2 text-xs text-gray-600">{u.campus}</p>

                    <div className="text-sm text-gray-700">
                      <div>
                        <span className="font-semibold">Kategori:</span> {u.category}
                      </div>
                      {u.distanceKm != null && (
                        <div>
                          <span className="font-semibold">Jarak:</span> {u.distanceKm} km
                        </div>
                      )}
                      {u.address && u.address !== "—" && (
                        <div className="mt-1">{u.address}</div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <Link
                        to={`/umkm/${u.slug}`}
                        className="inline-block px-3 py-2 text-xs font-semibold text-white transition-colors duration-300 rounded-lg bg-custom-primary hover:bg-blue-800"
                      >
                        Lihat Detail
                      </Link>

                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${u.location.lat},${u.location.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-3 py-2 text-xs font-semibold transition-colors duration-300 rounded-lg bg-custom-accent text-custom-primary hover:bg-yellow-500"
                      >
                        Rute
                      </a>
                    </div>
                  </div>
                </Popup>
              )}
            </Marker>
          ))}

        {/* SINGLE MODE (kompatibel sama kode lama kamu) */}
        {!isMulti && location && (
          <Marker position={[location.lat, location.lng]}>
            {showPopup && (
              <Popup>
                <div className="p-2 text-center">
                  <h3 className="mb-2 font-bold text-custom-primary">{name}</h3>
                  <p className="mb-3 text-sm text-gray-600">{address}</p>

                  {slug && (
                    <Link
                      to={`/umkm/${slug}`}
                      className="inline-block px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 rounded-lg bg-custom-primary hover:bg-blue-800"
                    >
                      Lihat Detail
                    </Link>
                  )}

                  <a
                    href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 ml-2 text-sm font-semibold transition-colors duration-300 rounded-lg bg-custom-accent text-custom-primary hover:bg-yellow-500"
                  >
                    Buka di Maps
                  </a>
                </div>
              </Popup>
            )}
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
