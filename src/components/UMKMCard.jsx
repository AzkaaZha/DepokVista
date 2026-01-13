import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Heart, Navigation } from "lucide-react";
import { useFavoritesStore } from "../store/useStore";
import { formatDistance } from "../utils/helpers";

const UMKMCard = ({ umkm, showDistance = false }) => {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(umkm.id);

  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(umkm.id);
  };

  const areaLabel = useMemo(() => {
    // Data masih pakai field "campus" -> kita tampilkan sebagai "Area"
    if (!umkm?.campus) return "";
    // Kalau kamu punya nama area panjang, bisa dipendekin di sini
    const s = String(umkm.campus).trim();
    return s;
  }, [umkm]);

  const primaryImage = useMemo(() => {
    const img = umkm?.images?.[0];
    return typeof img === "string" ? img : "";
  }, [umkm]);

  const shortAddress = useMemo(() => {
    const addr = (umkm?.address || "").trim();
    if (!addr) return "";
    return addr.split(",")[0] || addr;
  }, [umkm]);

  // Kalau routing kamu sudah diganti ke wisata, ubah ini:
  // const detailUrl = `/wisata/${umkm.slug}`;
  const detailUrl = `/umkm/${umkm.slug}`;

  return (
    <div className="card group overflow-hidden hover:-translate-y-1 transition-transform duration-200">
      <Link to={detailUrl} className="block">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
          {/* Skeleton */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-700" />
          )}

          {primaryImage && !imgError ? (
            <img
              src={primaryImage}
              alt={umkm?.name || "Wisata"}
              className={`w-full h-full object-cover transition-transform duration-300 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              } group-hover:scale-105`}
              loading="lazy"
              decoding="async"
              fetchpriority="low"
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgError(true);
                setImgLoaded(true);
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
              <span className="text-sm">Gambar tidak tersedia</span>
            </div>
          )}

          {/* Favorite Button */}
          <button
            type="button"
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/80 backdrop-blur p-2 rounded-full shadow hover:scale-105 transition-transform duration-200 z-10"
            aria-label="Toggle Favorite"
            title={favorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
          >
            <Heart
              className={`w-5 h-5 ${
                favorite
                  ? "fill-red-500 text-red-500"
                  : "text-gray-700 dark:text-gray-200"
              }`}
            />
          </button>

          {/* Category + Area Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {umkm?.category && <span className="badge">{umkm.category}</span>}

            {areaLabel && (
              <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-md inline-flex items-center gap-1 w-fit">
                <Navigation className="w-3 h-3" />
                {areaLabel}
              </span>
            )}
          </div>

          {/* Distance Badge (if available) */}
          {showDistance && umkm?.distance !== undefined && (
            <div className="absolute bottom-3 left-3">
              <span className="bg-custom-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                📍 {formatDistance(umkm.distance)}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Name & Slogan */}
          <h3 className="text-xl font-bold text-custom-primary dark:text-custom-accent mb-1 line-clamp-1">
            {umkm?.name}
          </h3>

          {umkm?.slogan && (
            <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-3 line-clamp-1">
              "{umkm.slogan}"
            </p>
          )}

          {/* Description */}
          {umkm?.description && (
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
              {umkm.description}
            </p>
          )}

          {/* Info */}
          <div className="space-y-2">
            {/* Address */}
            {shortAddress && (
              <div className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-1">{shortAddress}</span>
              </div>
            )}

            {/* Open Hours */}
            {umkm?.openHours && (
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span className="line-clamp-1">{umkm.openHours}</span>
              </div>
            )}

            {/* Contact */}
            {umkm?.contact && (
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="line-clamp-1">{umkm.contact}</span>
              </div>
            )}
          </div>

          {/* View Details */}
          <div className="mt-4">
            <span className="inline-block text-custom-primary dark:text-custom-accent font-semibold text-sm group-hover:translate-x-1 transition-transform duration-200">
              Lihat Detail →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default UMKMCard;
