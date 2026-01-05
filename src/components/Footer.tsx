import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-primary-900/30 to-slate-800 border-t border-primary-500/30 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-transparent to-primary-600/10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-400/5 to-transparent"></div>
      </div>

      {/* Floating accent elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary-600/10 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary-400/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-primary-300 bg-clip-text text-transparent">
                Melinda Eresia
              </h2>
            </div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              {t('footerDescription')}
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/melinda-eresia-39a13632a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gradient-to-br from-primary-600/20 to-primary-700/20 hover:from-primary-600 hover:to-primary-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-primary-500/20 hover:border-primary-400/50 shadow-lg hover:shadow-primary-500/20"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 text-primary-300 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gradient-to-br from-slate-700/50 to-slate-800/50 hover:from-primary-600 hover:to-primary-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-600/30 hover:border-primary-400/50 shadow-lg hover:shadow-primary-500/20"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6 text-gray-400 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gradient-to-br from-slate-700/50 to-slate-800/50 hover:from-primary-600 hover:to-primary-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-600/30 hover:border-primary-400/50 shadow-lg hover:shadow-primary-500/20"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6 text-gray-400 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gradient-to-br from-slate-700/50 to-slate-800/50 hover:from-primary-600 hover:to-primary-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-slate-600/30 hover:border-primary-400/50 shadow-lg hover:shadow-primary-500/20"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6 text-gray-400 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.75.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.747-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-12C24.007 5.367 18.641.001.012.017z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-gray-400 hover:text-primary-300 transition-all duration-300 hover:scale-105 hover:translate-x-1">
                  {t('home')}
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-primary-300 transition-all duration-300 hover:scale-105 hover:translate-x-1">
                  {t('about')}
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-400 hover:text-primary-300 transition-all duration-300 hover:scale-105 hover:translate-x-1">
                  {t('skills')}
                </a>
              </li>
              <li>
                <a href="#work" className="text-gray-400 hover:text-primary-300 transition-all duration-300 hover:scale-105 hover:translate-x-1">
                  {t('work')}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-primary-300 transition-all duration-300 hover:scale-105 hover:translate-x-1">
                  {t('contact')}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t('services')}</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Social Media Marketing</li>
              <li className="text-gray-400">Content Creation</li>
              <li className="text-gray-400">Digital Marketing</li>
              <li className="text-gray-400">Brand Management</li>
              <li className="text-gray-400">Marketing Consulting</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-500/30 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm bg-gradient-to-r from-gray-300 to-primary-300 bg-clip-text text-transparent font-medium">
              © {currentYear} Melinda Eresia. {t('copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary-300 text-sm transition-all duration-300 hover:scale-105">
                {t('privacyPolicy')}
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-300 text-sm transition-all duration-300 hover:scale-105">
                {t('termsOfService')}
              </a>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-14 h-14 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:shadow-primary-500/30 transform hover:scale-110 transition-all duration-300 border-2 border-primary-400/20 hover:border-primary-300/40"
            aria-label={t('scrollToTop')}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
