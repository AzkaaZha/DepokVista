import React, { useMemo } from "react";
import { MapPin } from "lucide-react";

const CampusFilter = ({ campuses, selectedCampus, setSelectedCampus }) => {
  const normalizedCampuses = useMemo(() => {
    // jaga-jaga kalau ada duplikat / null
    const clean = (campuses || []).filter(Boolean);
    return Array.from(new Set(clean));
  }, [campuses]);

  const getAreaLabel = (area) => {
    if (!area) return "";
    if (area === "Semua") return "Semua Area";
    return area; // biarkan nama area sesuai data kamu
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {normalizedCampuses.map((campus) => {
        const isActive = selectedCampus === campus;

        return (
          <button
            key={campus}
            type="button"
            onClick={() => setSelectedCampus(campus)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-md hover:-translate-y-0.5 ${
              isActive
                ? "bg-custom-primary dark:bg-custom-accent text-white dark:text-custom-primary shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
            aria-pressed={isActive}
          >
            <MapPin className="w-5 h-5" />
            <span>{getAreaLabel(campus)}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CampusFilter;
