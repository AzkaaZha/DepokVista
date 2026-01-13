import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Mail, Compass } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-custom-primary dark:bg-gray-900 text-white mt-20 relative z-10">
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-custom-accent p-2 rounded-lg">
                <Compass className="w-6 h-6 text-custom-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">DepokVista</h3>
                <p className="text-xs text-custom-accent">Direktori Wisata Depok</p>
              </div>
            </div>

            <p className="text-sm text-gray-300 dark:text-gray-400 mb-4">
              Platform GIS sederhana untuk membantu pengguna menemukan tempat wisata di sekitar Depok
              berdasarkan kategori, area, dan lokasi terdekat.
            </p>

            <div className="flex items-center space-x-2 text-sm text-gray-300 dark:text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>Depok, Jawa Barat</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-4">Link Cepat</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('/')}
                  className="footer-link-button"
                  type="button"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/map')}
                  className="footer-link-button"
                  type="button"
                >
                  Peta Interaktif
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/favorit')}
                  className="footer-link-button"
                  type="button"
                >
                  Favorit Wisata
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/about')}
                  className="footer-link-button"
                  type="button"
                >
                  Tentang Aplikasi
                </button>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-4">Informasi</h3>
            <p className="text-sm text-gray-300 dark:text-gray-400 mb-4">
              Proyek ini dibuat untuk memenuhi Tugas SIG: membangun aplikasi GIS berbasis web
              dengan pemanfaatan Maps API, fitur pencarian/filter, dan input/output pengguna.
            </p>

            <div className="flex items-center space-x-2 text-sm text-gray-300 dark:text-gray-400 mb-2">
              <Mail className="w-4 h-4" />
              <span>depokvista@project.local</span>
            </div>

            <button
              onClick={() => handleNavigation('/about')}
              className="footer-profile-button"
              type="button"
            >
              <span>Profil Tim</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 dark:border-gray-800 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-300 dark:text-gray-400">
            <span>© {currentYear} DepokVista</span>
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            Jelajah Depok jadi lebih mudah
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
