import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Gallery", path: "/gallery" },
    { name: "Amenities", path: "/amenities" },
    { name: "Location", path: "/location" },
    { name: "Contact", path: "/contact" },
  ];

  const navClasses = isScrolled || !isHome
    ? "bg-surface text-text-primary shadow-[0px_2px_12px_rgba(28,16,8,0.06)]"
    : "bg-transparent text-surface";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${navClasses}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="Avadhut Residency Bhakta Niwas – Home">
              <img
                src="/images/logo.png"
                alt="Avadhut Residency & Bhakta Niwas Logo"
                className={`h-16 w-auto object-contain transition-all duration-300 group-hover:opacity-85 ${
                  isScrolled || !isHome
                    ? "drop-shadow-none"
                    : "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                }`}
              />
              <span className={`font-serif text-sm sm:text-xl md:text-2xl font-semibold tracking-wide ${
                isScrolled || !isHome ? "text-accent-primary" : "text-surface drop-shadow-md"
              }`}>
                {t("Avadhut Residency Bhakta Niwas")}
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-xs font-semibold tracking-[0.1em] uppercase hover:text-accent-primary transition-colors duration-300"
                >
                  {t(link.name)}
                </Link>
              ))}
              <button
                onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
                className="flex items-center gap-2 hover:text-accent-primary transition-colors"
                title="Toggle Language"
              >
                <Globe className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase">{lang === 'en' ? 'मराठी' : 'EN'}</span>
              </button>
              <a
                href="tel:9418589888"
                className="bg-accent-primary text-surface px-7 py-3 rounded-lg font-medium shadow-cta hover-spring group flex items-center gap-2"
              >
                {t("Book Now")}
                <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">→</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 focus:outline-none"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-primary origin-left"
        />
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0)" }}
            animate={{ clipPath: "circle(150% at 100% 0)" }}
            exit={{ clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[60] bg-bg-secondary text-text-primary flex flex-col"
          >
            <div className="flex justify-end p-6 h-24 items-center">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X className="w-8 h-8 text-text-primary" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-grow gap-8 px-6">
              <button
                onClick={() => {
                  setLang(lang === 'en' ? 'mr' : 'en');
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-2xl font-medium tracking-wide mb-4 text-accent-primary"
              >
                <Globe className="w-6 h-6" />
                <span>{lang === 'en' ? 'मराठी मध्ये वाचा' : 'Read in English'}</span>
              </button>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif font-medium tracking-wide"
                >
                  {t(link.name)}
                </Link>
              ))}
              <a
                href="tel:9418589888"
                className="mt-8 bg-accent-primary text-surface px-8 py-4 rounded-lg font-medium shadow-cta w-full text-center text-lg flex justify-center items-center gap-2 group"
              >
                {t("Book Now")}
                <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
