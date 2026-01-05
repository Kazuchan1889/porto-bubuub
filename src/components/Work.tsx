import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  image: string;
  responsibilities: string[];
  category: string;
  isCurrent?: boolean;
}

const Work = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLDivElement>(null);

  const experiences: Experience[] = [
    {
      id: 1,
      title: 'Manajer Operasional',
      company: 'Plant Culture Restaurant',
      period: `2025 - ${t('present')}`,
      description: 'Memimpin dan mengoordinasikan tim operasional untuk memastikan kelancaran kegiatan harian sesuai standar perusahaan. Mengelola pelaksanaan event di Plant Culture dari tahap perencanaan hingga evaluasi, termasuk koordinasi lintas tim dan pihak terkait.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop',
      responsibilities: [
        'Memimpin tim operasional harian',
        'Koordinasi pelaksanaan event',
        'Evaluasi dan perbaikan proses'
      ],
      category: 'Management',
      isCurrent: true
    },
    {
      id: 2,
      title: 'Social Media Specialist',
      company: 'PT. Hexaon Business Mitrasindo',
      period: `2025 - ${t('present')}`,
      description: 'Merancang dan menjalankan rencana pemasaran digital. Mengelola dan menentukan strategi media sosial untuk setiap brand yang ditangani. Memonitor pelaksanaan campaign dan event yang sedang berjalan.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
      responsibilities: [
        'Perencanaan pemasaran digital',
        'Strategi media sosial',
        'Monitoring campaign & event'
      ],
      category: 'Marketing',
      isCurrent: true
    },
    {
      id: 3,
      title: 'Copywriter & Social Media Admin',
      company: 'ImagineSee',
      period: `2025 - ${t('present')}`,
      description: 'Menyusun content calender untuk marketing brand yang di bawah naungan agensi. Menjadi admin dan memantau aktivitas media sosial dari brand.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      responsibilities: [
        'Penyusunan content calendar',
        'Administrasi media sosial',
        'Monitoring aktivitas brand'
      ],
      category: 'Marketing',
      isCurrent: true
    },
    {
      id: 4,
      title: 'Kasir',
      company: 'Mini Market Mitra Setia',
      period: '2015 - 2016',
      description: 'Memiliki skill komunikasi verbal yang baik serta ramah dalam melayani customer. Kemampuan untuk bekerja di lingkungan yang serba cepat dan penuh tekanan.',
      image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=500&h=300&fit=crop',
      responsibilities: [
        'Pelayanan customer',
        'Transaksi penjualan',
        'Manajemen kasir'
      ],
      category: 'Retail'
    },
    {
      id: 5,
      title: 'Business Owner',
      company: 'Bisnis Online Shop',
      period: '2018 - 2020',
      description: 'Menjual berbagai macam produk import dari luar negeri seperti Malaysia. Melakukan promosi melalui platform Instagram (Instagram story maupun feeds).',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
      responsibilities: [
        'Manajemen bisnis online',
        'Import produk dari luar negeri',
        'Promosi melalui Instagram'
      ],
      category: 'Entrepreneurship'
    }
  ];

  const categories = ['All', 'Management', 'Marketing', 'Retail', 'Entrepreneurship'];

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

  const filteredExperiences = filter === 'All' ? experiences : experiences.filter(exp => exp.category === filter);

  return (
    <section id="work" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
{t('workTitle')}
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}></div>
          <p className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {t('workDescription')}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                filter === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white border border-purple-500/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-700 hidden md:block"></div>

          <div className="space-y-12">
            {filteredExperiences.map((experience, index) => (
              <div
                key={experience.id}
                className={`relative flex flex-col md:flex-row gap-4 sm:gap-6 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${900 + index * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full border-4 border-slate-900 hidden md:block"></div>

                {/* Image */}
                <div className="md:ml-20 flex-shrink-0">
                  <div className="relative overflow-hidden rounded-lg border border-purple-500/20 group">
                    <img
                      src={experience.image}
                      alt={experience.company}
                      className="w-full md:w-64 h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {experience.isCurrent && (
                      <div className="absolute top-4 right-4 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                        Current
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="md:ml-8 flex-1">
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 sm:p-6 rounded-lg border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-1">{experience.title}</h3>
                        <p className="text-purple-300 font-medium">{experience.company}</p>
                      </div>
                      <span className="text-gray-400 text-sm mt-2 sm:mt-0">{experience.period}</span>
                    </div>

                    <p className="text-gray-300 mb-4">{experience.description}</p>

                    {/* Responsibilities */}
                    <div className="mb-4">
                      <h4 className="text-white font-medium mb-2">Key Responsibilities:</h4>
                      <ul className="text-gray-400 text-sm space-y-1">
                        {experience.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-purple-400 mr-2">•</span>
                            {responsibility}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Category */}
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-purple-600/10 text-purple-300 text-xs rounded-full border border-purple-500/20">
                        {experience.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-1500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <a
            href="https://www.linkedin.com/in/melinda-eresia-39a13632a/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {t('viewLinkedIn')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
