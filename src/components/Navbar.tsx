import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollingTo, setScrollingTo] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'work', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    setScrollingTo(sectionId); // Set visual feedback

    const element = document.getElementById(sectionId);
    if (element) {
      // Menggunakan scrollIntoView dengan behavior smooth untuk animasi yang lebih baik
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });

      // Fallback untuk browser yang tidak support smooth scrolling
      if (!('scrollBehavior' in document.documentElement.style)) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }

    // Clear scrolling state and close mobile menu after animation completes
    setTimeout(() => {
      setScrollingTo(null);
      setIsMenuOpen(false);
    }, 1000); // Adjust timing based on scroll animation duration
  };

  return (
    <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-primary-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('hero')}
              className="hover:opacity-80 transition-opacity duration-300"
            >
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="Melinda Eresia"
                  className="h-12 w-auto object-contain"
                  onError={() => setLogoError(true)}
                  onLoad={() => setLogoError(false)}
                />
              ) : (
                <span className="text-white text-xl font-bold hover:text-primary-300 transition-colors">
                  Melinda
                </span>
              )}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection('hero')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'hero'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'hero'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('home')}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'about'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'about'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('about')}
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'skills'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'skills'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('skills')}
              </button>
              <button
                onClick={() => scrollToSection('work')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'work'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'work'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('work')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'contact'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'contact'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('contact')}
              </button>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-primary-300 transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-primary-500/50"
              >
                {language === 'en' ? 'ID' : 'EN'}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-purple-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/30 backdrop-blur-md rounded-lg mt-2 border border-primary-500/20">
              <button
                onClick={() => scrollToSection('hero')}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'hero'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'hero'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('home')}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'about'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'about'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('about')}
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'skills'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'skills'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('skills')}
              </button>
              <button
                onClick={() => scrollToSection('work')}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'work'
                    ? 'text-primary-200 bg-primary-600/40 animate-pulse'
                    : activeSection === 'work'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('work')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 transform hover:scale-105 ${
                  scrollingTo === 'contact'
                    ? 'text-purple-200 bg-purple-200/40 animate-pulse'
                    : activeSection === 'contact'
                    ? 'text-primary-300 bg-primary-600/20'
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {t('contact')}
              </button>

              {/* Language Switcher Mobile */}
              <button
                onClick={toggleLanguage}
                className="block px-3 py-2 rounded-md text-base font-medium w-full text-left text-white hover:text-primary-300 transition-all duration-300 transform hover:scale-105 border-t border-primary-500/20 pt-4 mt-2"
              >
                🌐 {language === 'en' ? 'Bahasa Indonesia' : 'English'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
