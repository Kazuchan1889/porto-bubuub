import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-left lg:text-left animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up">
              {t('heroTitle')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                Melinda Eresia
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {t('heroSubtitle')}
            </h2>

            <p className="text-lg text-gray-400 mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {t('heroDescription')}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mb-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              {t('heroSkills').split(', ').map((skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium hover:bg-purple-600/30 transition-colors duration-300 animate-float"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '1s' }}>
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                View My Work
              </button>
              <button className="px-8 py-3 border-2 border-purple-500 text-purple-300 font-semibold rounded-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                Download CV
              </button>
            </div>
          </div>

          {/* Photo/Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>

              {/* Profile image placeholder */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-float">
                <div className="w-60 h-60 sm:w-72 sm:h-72 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center">
                  <svg
                    className="w-32 h-32 sm:w-40 sm:h-40 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating elements for animation */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-400 rounded-full animate-bounce-slow"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 -left-8 w-4 h-4 bg-yellow-400 rounded-full animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 rounded-full p-2"
          aria-label="Scroll to About section"
        >
          <svg
            className="w-6 h-6 text-white hover:text-purple-300 transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
