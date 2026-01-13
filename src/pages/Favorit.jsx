import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Frown } from 'lucide-react';
import { useFavoritesStore } from '../store/useStore';
import { wisataData } from '../data/wisata';
import UMKMCard from '../components/UMKMCard';

const Favorit = () => {
  const { favorites } = useFavoritesStore();

  // Filter wisata berdasarkan favorites ID (memo biar tidak hitung ulang terus)
  const favoriteWisata = useMemo(() => {
    const favSet = new Set(favorites || []);
    return wisataData.filter((item) => favSet.has(item.id));
  }, [favorites]);

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <div className="bg-custom-primary dark:bg-gray-800 text-white py-8 shadow-lg relative z-10">
        <div className="container mx-auto px-4">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
              <h1 className="text-4xl md:text-5xl font-bold">Favorit Wisata</h1>
            </div>
            <p className="text-gray-200 dark:text-gray-400">
              Koleksi tempat wisata yang kamu simpan untuk dikunjungi nanti
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {favoriteWisata.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <div className="card max-w-lg mx-auto p-12">
              <Frown className="w-20 h-20 text-gray-400 dark:text-gray-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Belum Ada Favorit
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Kamu belum menambahkan wisata favorit. Jelajahi DepokVista dan simpan tempat yang ingin kamu kunjungi!
              </p>
              <Link to="/" className="btn-primary">
                Jelajahi Wisata
              </Link>
            </div>
          </div>
        ) : (
          /* Favorites Grid */
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-custom-primary dark:text-custom-accent">
                Total: {favoriteWisata.length} Wisata Favorit
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteWisata.map((item) => (
                <UMKMCard key={item.id} umkm={item} />
              ))}
            </div>

            {/* Tips Section */}
            <div className="mt-12 bg-gradient-to-r from-custom-primary to-blue-600 dark:from-gray-800 dark:to-gray-900 text-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">💡 Tips</h3>
              <ul className="space-y-2 text-gray-200 dark:text-gray-300">
                <li>• Klik ikon ❤️ pada kartu wisata untuk menambah/menghapus favorit</li>
                <li>• Daftar favorit tersimpan otomatis di browser (localStorage)</li>
                <li>• Gunakan favorit untuk menyimpan destinasi yang ingin kamu kunjungi nanti</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorit;
