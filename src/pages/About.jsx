import React from "react";
import { Info, Target, Users, Code, MapPinned, Search, Heart } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: "🔍",
      title: "Pencarian & Filter",
      description:
        "Cari tempat wisata dengan cepat menggunakan pencarian dan filter berdasarkan kategori serta area.",
    },
    {
      icon: "🗺️",
      title: "Peta Interaktif",
      description:
        "Melihat persebaran lokasi wisata di Depok melalui peta interaktif dengan marker.",
    },
    {
      icon: "❤️",
      title: "Favorit",
      description:
        "Simpan wisata favorit (tersimpan di localStorage) agar mudah diakses kembali.",
    },
    {
      icon: "📍",
      title: "Wisata Terdekat",
      description:
        "Rekomendasi tempat wisata terdekat berdasarkan lokasi kamu saat ini (geolocation).",
    },
    {
      icon: "🌙",
      title: "Dark Mode",
      description:
        "Mode gelap untuk kenyamanan visual, bisa diaktifkan lewat tombol toggle.",
    },
    {
      icon: "📄",
      title: "Detail Informasi",
      description:
        "Setiap wisata memiliki halaman detail berisi deskripsi, alamat, jam buka, dan kontak (jika tersedia).",
    },
  ];

  const techStack = [
    { name: "React.js", icon: "⚛️", description: "UI komponen modern" },
    { name: "Tailwind CSS", icon: "🎨", description: "Styling cepat & rapi" },
    { name: "React Router", icon: "🔗", description: "Navigasi SPA" },
    { name: "React Leaflet", icon: "🗺️", description: "Peta interaktif (Maps API)" },
    { name: "Fuse.js", icon: "🔍", description: "Fuzzy search" },
    { name: "Zustand", icon: "📦", description: "State management" },
    { name: "Lucide React", icon: "🧩", description: "Ikon modern" },
    { name: "LocalStorage", icon: "💾", description: "Simpan favorit lokal" },
  ];

  const team = [
    {
      name: "Azka Zharari",
      role: "Frontend & Integrasi Fitur",
      points: ["Halaman Home & UI utama", "Optimasi performa", "Integrasi pencarian/filter"],
      initial: "AZ",
    },
    {
      name: "Fadhilah Neza Solikhah",
      role: "Data & Dokumentasi",
      points: ["Kurasi & input data wisata Depok", "Validasi kategori/area", "Dokumentasi laporan & skenario demo"],
      initial: "FN",
    },
    {
      name: "Mushab Al Mubarok",
      role: "Peta & Fitur Lokasi",
      points: ["Integrasi peta interaktif", "Marker lokasi wisata", "Fitur jarak/terdekat (geolocation)"],
      initial: "MA",
    },
  ];

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <div className="bg-custom-primary dark:bg-gray-800 text-white py-12 shadow-lg relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Info className="w-10 h-10 text-custom-accent" />
              <h1 className="text-4xl md:text-5xl font-bold">Tentang DepokVista</h1>
            </div>
            <p className="text-xl text-gray-200 dark:text-gray-400 max-w-2xl mx-auto">
              Mengenal lebih dekat aplikasi GIS untuk direktori wisata di Depok
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Project Overview */}
        <div className="card p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Target className="w-8 h-8 text-custom-primary dark:text-custom-accent" />
            <h2 className="text-3xl font-bold text-custom-primary dark:text-custom-accent">
              Tentang Proyek
            </h2>
          </div>

          <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              <strong className="text-custom-primary dark:text-custom-accent">DepokVista</strong>{" "}
              adalah aplikasi <strong>GIS berbasis web</strong> yang membantu pengguna menemukan
              tempat wisata di sekitar Depok. Aplikasi menampilkan informasi wisata dalam bentuk
              daftar dan peta, dilengkapi pencarian, filter kategori/area, serta fitur favorit.
            </p>

            <p>
              Proyek ini dikembangkan untuk memenuhi <strong>Tugas SIG</strong> (Sistem Informasi
              Geografis) dengan ketentuan: memanfaatkan <em>Maps API</em>, menyelesaikan masalah
              tertentu, memiliki input/output pengguna, dan (opsional) pemanfaatan basis data.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Search className="w-5 h-5 text-custom-primary dark:text-custom-accent" />
                  <h3 className="font-bold text-custom-primary dark:text-custom-accent">
                    Masalah
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Informasi wisata sering tersebar, sulit dibandingkan, dan tidak terpetakan dengan
                  jelas untuk pengguna yang ingin cepat memilih destinasi.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <MapPinned className="w-5 h-5 text-custom-primary dark:text-custom-accent" />
                  <h3 className="font-bold text-custom-primary dark:text-custom-accent">
                    Solusi
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Menyediakan direktori wisata dengan peta interaktif, filter, dan detail informasi
                  agar pengguna bisa memilih destinasi lebih cepat.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-custom-primary dark:text-custom-accent" />
                  <h3 className="font-bold text-custom-primary dark:text-custom-accent">
                    Output
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Rekomendasi wisata (termasuk terdekat), daftar hasil pencarian, dan wishlist/favorit
                  yang bisa dilihat kembali kapan saja.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-custom-primary dark:text-custom-accent mb-8 text-center">
            ✨ Fitur Utama
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card p-6 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-custom-primary dark:text-custom-accent mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="card p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Code className="w-8 h-8 text-custom-primary dark:text-custom-accent" />
            <h2 className="text-3xl font-bold text-custom-primary dark:text-custom-accent">
              Teknologi yang Digunakan
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl text-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <div className="text-3xl mb-2">{tech.icon}</div>
                <h4 className="font-bold text-custom-primary dark:text-custom-accent mb-1">
                  {tech.name}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mt-6">
            <strong>Maps API:</strong> React Leaflet (berbasis OpenStreetMap tiles). <br />
            <strong>Input pengguna:</strong> pencarian, filter, favorit, dan izin lokasi. <br />
            <strong>Output:</strong> daftar wisata, marker peta, detail wisata, dan rekomendasi terdekat.
          </p>
        </div>

        {/* Team Section */}
        <div className="card p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Users className="w-8 h-8 text-custom-primary dark:text-custom-accent" />
            <h2 className="text-3xl font-bold text-custom-primary dark:text-custom-accent">
              Tim Pengembang
            </h2>
          </div>

          <div className="text-center mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              Kami adalah tim mahasiswa dari <strong>STT Terpadu Nurul Fikri (STT NF)</strong> yang
              mengembangkan DepokVista sebagai proyek tugas SIG.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((m) => (
              <div
                key={m.name}
                className="bg-gradient-to-br from-custom-primary to-blue-600 dark:from-gray-800 dark:to-gray-900 text-white rounded-2xl p-6 text-center"
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-custom-accent bg-custom-accent flex items-center justify-center">
                  <span className="text-3xl font-bold text-custom-primary">{m.initial}</span>
                </div>

                <h3 className="text-xl font-bold mb-1">{m.name}</h3>
                <p className="text-custom-accent font-semibold mb-3">{m.role}</p>

                <div className="text-sm text-gray-200 dark:text-gray-300 space-y-1">
                  {m.points.map((p, idx) => (
                    <p key={idx}>• {p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              <strong>DepokVista</strong> — Aplikasi GIS Direktori Wisata Depok
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
