import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const Skills = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills: Skill[] = [
    // Technical Skills - Software & Tools
    { name: 'Microsoft Office Suite', level: 95, category: 'Software & Tools' },
    { name: 'Canva (Graphic Design)', level: 90, category: 'Software & Tools' },
    { name: 'CapCut (Video Editing)', level: 85, category: 'Software & Tools' },
    { name: 'Picsart (Photo Editing)', level: 80, category: 'Software & Tools' },
    { name: 'Figma (UI/UX Design)', level: 85, category: 'Software & Tools' },

    // AI & Digital Tools
    { name: 'ChatGPT (AI Assistant)', level: 90, category: 'AI & Digital Tools' },
    { name: 'Gemini AI', level: 85, category: 'AI & Digital Tools' },
    { name: 'Blackbox AI', level: 80, category: 'AI & Digital Tools' },

    // Marketing & Business Skills
    { name: 'Digital Marketing', level: 90, category: 'Marketing & Business' },
    { name: 'Social Media Strategy', level: 95, category: 'Marketing & Business' },
    { name: 'Content Creation', level: 88, category: 'Marketing & Business' },
    { name: 'Copywriting', level: 85, category: 'Marketing & Business' },
    { name: 'Campaign Management', level: 87, category: 'Marketing & Business' },
    { name: 'Brand Management', level: 82, category: 'Marketing & Business' },

    // Soft Skills
    { name: 'Communication Skills', level: 95, category: 'Soft Skills' },
    { name: 'Decision Making', level: 88, category: 'Soft Skills' },
    { name: 'Creativity', level: 90, category: 'Soft Skills' },
    { name: 'Adaptability', level: 92, category: 'Soft Skills' },
    { name: 'Research & Analysis', level: 85, category: 'Soft Skills' },
    { name: 'Team Collaboration', level: 90, category: 'Soft Skills' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skills with delay
          skills.forEach((skill, index) => {
            setTimeout(() => {
              setAnimatedSkills(prev => {
                const newSet = new Set(prev);
                newSet.add(skill.name);
                return newSet;
              });
            }, index * 100);
          });
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [skills]);

  const categories = ['All', 'Software & Tools', 'AI & Digital Tools', 'Marketing & Business', 'Soft Skills'];

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryName)) {
        newSet.delete(categoryName);
      } else {
        newSet.add(categoryName);
      }
      return newSet;
    });
  };

  return (
    <section id="skills" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
{t('skillsTitle')}
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}></div>
          <p className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {t('skillsDescription')}
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-8">
          {categories.filter(cat => cat !== 'All').map((category, categoryIndex) => (
            <div key={category} className={`transition-all duration-1000 delay-${700 + categoryIndex * 200} ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              {/* Category Header with Toggle */}
              <div
                className="flex items-center justify-between cursor-pointer group mb-6"
                onClick={() => toggleCategory(category)}
              >
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-primary-300 transition-colors">
                    {category}
                  </h3>
                  <span className="px-2 py-1 bg-primary-600/20 text-primary-300 text-sm rounded-full">
                    {skills.filter(skill => skill.category === category).length} skills
                  </span>
                </div>
                <button
                  className="flex items-center justify-center w-8 h-8 bg-primary-600/20 hover:bg-primary-600/40 rounded-full transition-all duration-300 group"
                  aria-label={expandedCategories.has(category) ? 'Collapse category' : 'Expand category'}
                >
                  <svg
                    className={`w-4 h-4 text-primary-300 transition-transform duration-300 ${
                      expandedCategories.has(category) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Skills Grid - Only show when expanded */}
              {expandedCategories.has(category) && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fade-in overflow-hidden">
                  {skills
                    .filter(skill => skill.category === category)
                    .map((skill, index) => (
                    <div
                      key={skill.name}
                      className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 sm:p-6 rounded-lg border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primary-600/20 rounded-lg flex items-center justify-center group-hover:bg-primary-600/30 transition-colors">
                            {skill.category === 'Software & Tools' && <span className="text-primary-300">💻</span>}
                            {skill.category === 'AI & Digital Tools' && <span className="text-primary-300">🤖</span>}
                            {skill.category === 'Marketing & Business' && <span className="text-primary-300">📈</span>}
                            {skill.category === 'Soft Skills' && <span className="text-primary-300">🧠</span>}
                          </div>
                          <h4 className="text-white font-semibold group-hover:text-primary-300 transition-colors">
                            {skill.name}
                          </h4>
                        </div>
                        <span className="text-primary-400 font-bold bg-primary-600/10 px-2 py-1 rounded text-sm">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="w-full bg-slate-600 rounded-full h-3 mb-3 overflow-hidden border border-primary-500/30">
                        <div
                          className={`bg-gradient-to-r from-primary-300 via-primary-500 to-primary-700 h-3 rounded-full transition-all duration-1000 ease-out relative shadow-lg ${
                            animatedSkills.has(skill.name) ? 'w-full' : 'w-0'
                          }`}
                          style={{
                            width: animatedSkills.has(skill.name) ? `${skill.level}%` : '0%'
                          }}
                        >
                          <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse"></div>
                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full animate-pulse"></div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className={`mt-20 transition-all duration-1000 delay-1500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">Certifications & Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'TOEFL Certification',
                issuer: 'ENGLISHVIT',
                year: '2022',
                icon: '🎓'
              },
              {
                title: 'Business Analytics Research',
                issuer: 'International Conference',
                year: '2023',
                icon: '📊'
              },
              {
                title: 'Disability-Inclusive Communities',
                issuer: 'International Program',
                year: '2023',
                icon: '🤝'
              },
              {
                title: 'Global Sustainability Challenge',
                issuer: 'University Program',
                year: '2023',
                icon: '🌱'
              },
              {
                title: 'HashMicro HR Management',
                issuer: 'Professional Training',
                year: '2023-2024',
                icon: '💼'
              },
              {
                title: 'Social Media Marketing',
                issuer: 'MySkill Certification',
                year: '2025',
                icon: '📱'
              },
              {
                title: 'Marketing Management',
                issuer: 'MySkill Certification',
                year: '2025',
                icon: '📈'
              },
              {
                title: 'Goals in Copywriting',
                issuer: 'MySkill Certification',
                year: '2025',
                icon: '✍️'
              }
            ].map((cert, index) => (
              <div
                key={cert.title}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-4">{cert.icon}</div>
                <h4 className="text-white font-semibold mb-2">{cert.title}</h4>
                <p className="text-purple-300 text-sm mb-1">{cert.issuer}</p>
                <p className="text-gray-400 text-xs">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Languages Section */}
        <div className={`mt-20 text-center transition-all duration-1000 delay-1700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-2xl font-semibold text-white mb-8">{t('languages')}</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              {
                name: 'English',
                level: 'Intermediate',
                shortName: 'EN',
                flagSvg: (
                  <svg width="32" height="24" viewBox="0 0 32 24" className="rounded-sm border border-white/20">
                    <rect width="32" height="8" fill="#B22234"/>
                    <rect y="8" width="32" height="8" fill="#FFFFFF"/>
                    <rect y="16" width="32" height="8" fill="#B22234"/>
                    <rect width="12.8" height="14.4" fill="#3C3B6E"/>
                    <g fill="#FFFFFF">
                      <circle cx="2.4" cy="2.4" r="0.6"/>
                      <circle cx="6.4" cy="2.4" r="0.6"/>
                      <circle cx="10.4" cy="2.4" r="0.6"/>
                      <circle cx="2.4" cy="6.4" r="0.6"/>
                      <circle cx="6.4" cy="6.4" r="0.6"/>
                      <circle cx="10.4" cy="6.4" r="0.6"/>
                      <circle cx="2.4" cy="10.4" r="0.6"/>
                      <circle cx="6.4" cy="10.4" r="0.6"/>
                      <circle cx="10.4" cy="10.4" r="0.6"/>
                    </g>
                  </svg>
                )
              },
              {
                name: 'Bahasa Indonesia',
                level: 'Native',
                shortName: 'ID',
                flagSvg: (
                  <svg width="32" height="24" viewBox="0 0 32 24" className="rounded-sm border border-white/20">
                    <rect width="32" height="12" fill="#FF0000"/>
                    <rect y="12" width="32" height="12" fill="#FFFFFF"/>
                  </svg>
                )
              },
              {
                name: 'Tiochiu',
                level: 'Native',
                shortName: 'CN',
                flagSvg: (
                  <svg width="32" height="24" viewBox="0 0 32 24" className="rounded-sm border border-white/20">
                    <rect width="32" height="8" fill="#DE2910"/>
                    <rect y="8" width="32" height="8" fill="#FFDE00"/>
                    <rect y="16" width="32" height="8" fill="#DE2910"/>
                    <g fill="#DE2910">
                      <circle cx="4" cy="4" r="1.5"/>
                      <circle cx="8" cy="4" r="1.5"/>
                      <circle cx="12" cy="4" r="1.5"/>
                      <circle cx="16" cy="4" r="1.5"/>
                      <circle cx="20" cy="4" r="1.5"/>
                    </g>
                  </svg>
                )
              }
            ].map((language, index) => (
              <div
                key={`language-${language.shortName}-${index}`}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-2 flex justify-center items-center">
                  {language.flagSvg}
                </div>
                <div className="text-cyan-300 font-bold text-lg mb-1 text-center">{language.shortName}</div>
                <div className="text-purple-300 text-sm text-center">{language.level}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
