import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Home, Map, Heart, Info, Moon, Sun } from 'lucide-react';
import { useDarkModeStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import logoSekitarKampus from '../img/LogoSekitarKampus.webp';

const APP_NAME = 'DepokVista';
const APP_TAGLINE = 'Direktori Wisata Depok';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useDarkModeStore();

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleMenu = () => setIsOpen((v) => !v);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/map', label: 'Peta', icon: Map },
    { to: '/favorit', label: 'Favorit', icon: Heart },
    { to: '/about', label: 'Tentang', icon: Info },
  ];

  // Close menu when clicking outside (mobile UX)
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      const menuEl = menuRef.current;
      const btnEl = buttonRef.current;

      if (!menuEl || !btnEl) return;

      const clickedInsideMenu = menuEl.contains(e.target);
      const clickedButton = btnEl.contains(e.target);

      if (!clickedInsideMenu && !clickedButton) closeMenu();
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') closeMenu();
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-50 text-white shadow-lg bg-custom-primary dark:bg-gray-900">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between py-4">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={closeMenu}>
            <div className="bg-custom-accent p-1 rounded-lg group-hover:scale-110 transition-transform duration-300 w-10 h-10 flex items-center justify-center overflow-hidden">
              <img
                src={logoSekitarKampus}
                alt={`${APP_NAME} Logo`}
                className="w-8 h-8 object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="leading-tight">
              <h1 className="text-xl font-bold">{APP_NAME}</h1>
              <p className="text-xs text-custom-accent">{APP_TAGLINE}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden space-x-6 md:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-custom-accent text-custom-primary font-semibold'
                        : 'hover:bg-blue-700 dark:hover:bg-gray-800'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 transition-all duration-300 rounded-lg hover:bg-blue-700 dark:hover:bg-gray-800"
              aria-label="Toggle Dark Mode"
              type="button"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-custom-accent" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Dark Mode Toggle Mobile */}
            <button
              onClick={toggleDarkMode}
              className="p-2 transition-all duration-300 rounded-lg hover:bg-blue-700 dark:hover:bg-gray-800"
              aria-label="Toggle Dark Mode"
              type="button"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-custom-accent" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <button
              ref={buttonRef}
              onClick={toggleMenu}
              className="p-2 transition-all duration-300 rounded-lg hover:bg-blue-700 dark:hover:bg-gray-800"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              type="button"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav"
              ref={menuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="pb-4 md:hidden"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-custom-accent text-custom-primary font-semibold'
                          : 'hover:bg-blue-700 dark:hover:bg-gray-800'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
