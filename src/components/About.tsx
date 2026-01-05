import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { language, t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
{t('aboutTitle')}
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left side - Image */}
          <div className={`relative transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg blur-2xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-lg border border-purple-500/20">
                  <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-400 mb-2">3</div>
                    <div className="text-gray-400">{t('aboutExperience')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-300 mb-2">5+</div>
                    <div className="text-gray-400">{t('aboutProjects')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-400 mb-2">5</div>
                    <div className="text-gray-400">{t('aboutClients')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-300 mb-2">10+</div>
                    <div className="text-gray-400">{t('aboutTechnologies')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className={`transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <h3 className="text-2xl font-semibold text-white mb-6">{t('aboutSubtitle')}</h3>

            <div className="space-y-4 text-gray-300">
              <p>
                {t('aboutDescription1')}
              </p>

              <p>
                {t('aboutDescription2')}
              </p>

              <p>
                {t('aboutDescription3')}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/CV Melinda Eresia.pdf';
                  link.download = 'CV_Melinda_Eresia.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {language === 'id' ? t('downloadCV') : t('downloadResume')}
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
                className="px-6 py-3 border-2 border-primary-500 text-primary-300 font-semibold rounded-lg hover:bg-primary-500 hover:text-white transform hover:scale-105 transition-all duration-300"
              >
                {t('contact')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
