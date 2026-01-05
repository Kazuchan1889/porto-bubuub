import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'id';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    work: 'Work',
    contact: 'Contact',

    // Hero Section
    heroTitle: 'Hi, I\'m Melinda Eresia',
    heroSubtitle: 'Marketing & Administration Professional',
    heroDescription: 'A motivated 7th-semester International Business Management student with high enthusiasm and strong self-development orientation. Positive, creative, and adaptive personality with excellent communication skills. Great interest in marketing, public marketing, and management, ready to contribute through skills, learning spirit, and solid teamwork.',
    heroSkills: 'Marketing, Public Marketing, Administration, Social Media, Content Creation',

    // About Section
    aboutTitle: 'About Me',
    aboutSubtitle: 'Motivated Student & Aspiring Professional',
    aboutExperience: 'Years Experience',
    aboutProjects: 'Projects Completed',
    aboutClients: 'Happy Clients',
    aboutTechnologies: 'Technologies',
    aboutDescription1: 'I am a 7th-semester student majoring in International Business Management with high enthusiasm, strong motivation, and self-development orientation. I have a positive, creative, and adaptive personality with excellent communication skills.',
    aboutDescription2: 'I have great interest in marketing, public marketing, and management, and I am ready to contribute through my skills, learning spirit, and solid teamwork. I am prepared to work in an environment that allows me to apply my skills, continue learning, and contribute significantly.',
    aboutDescription3: 'Beyond academics, I actively participate in various organizations and continuously improve myself through certifications and training programs. I believe in the power of continuous learning and adapting to digital trends.',

    // Skills Section
    skillsTitle: 'My Skills',
    skillsDescription: 'Here are the technologies and tools I work with to bring your ideas to life',
    technicalSkills: 'Technical Skills',
    softSkills: 'Soft Skills',
    tools: 'Tools & Software',
    languages: 'Languages',

    // Work Section
    workTitle: 'My Experience',
    workDescription: 'Here is my professional journey and work experience',
    viewLinkedIn: 'View LinkedIn',
    present: 'Present',

    // Contact Section
    contactTitle: 'Get In Touch',
    contactDescription: 'Have a project in mind or just want to chat? I\'d love to hear from you. Send me a message and I\'ll get back to you as soon as possible.',
    contactInfo: 'Let\'s Connect',
    contactMessage: 'I\'m always open to discussing new opportunities, interesting projects, or just having a friendly chat about business and marketing.',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    sendMessage: 'Send Message',
    emailLabel: 'Email',
    locationLabel: 'Location',
    phoneLabel: 'Phone',

    // Footer
    footerDescription: 'Motivated marketing and administration professional ready to contribute and grow together.',
    quickLinks: 'Quick Links',
    services: 'Services',
    followMe: 'Follow Me',
    copyright: 'All rights reserved.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    scrollToTop: 'Scroll to top',

    // Common buttons
    downloadCV: 'Download CV',
    downloadResume: 'Download Resume',
  },
  id: {
    // Navigation
    home: 'Beranda',
    about: 'Tentang',
    skills: 'Keterampilan',
    work: 'Pengalaman',
    contact: 'Kontak',

    // Hero Section
    heroTitle: 'Hi, Saya Melinda Eresia',
    heroSubtitle: 'Profesional Marketing & Administrasi',
    heroDescription: 'Mahasiswa semester 7 Manajemen Bisnis Internasional yang termotivasi dengan antusiasme tinggi dan berorientasi pada pengembangan diri. Berkepribadian positif, kreatif, dan adaptif dengan kemampuan komunikasi yang baik. Memiliki minat besar di bidang marketing, public marketing, dan manajemen, siap berkontribusi melalui keterampilan, semangat belajar, dan kerja sama tim yang solid.',
    heroSkills: 'Marketing, Public Marketing, Administrasi, Media Sosial, Pembuatan Konten',

    // About Section
    aboutTitle: 'Tentang Saya',
    aboutSubtitle: 'Mahasiswa Termotivasi & Profesional Muda',
    aboutExperience: 'Tahun Pengalaman',
    aboutProjects: 'Proyek Selesai',
    aboutClients: 'Klien Puas',
    aboutTechnologies: 'Teknologi',
    aboutDescription1: 'Saya adalah mahasiswa semester 7 jurusan Manajemen Bisnis Internasional dengan antusiasme tinggi, motivasi kuat, serta berorientasi pada pengembangan diri. Berkepribadian positif, kreatif, dan adaptif dengan kemampuan komunikasi yang baik.',
    aboutDescription2: 'Memiliki minat besar di bidang marketing, public marketing, dan manajemen, serta siap berkontribusi melalui keterampilan, semangat belajar, dan kerja sama tim yang solid. Saya siap bekerja di lingkungan yang memungkinkan saya untuk menerapkan keterampilan saya, terus belajar, dan berkontribusi.',
    aboutDescription3: 'Di luar akademik, saya aktif berpartisipasi dalam berbagai organisasi dan terus meningkatkan diri melalui sertifikasi dan program pelatihan. Saya percaya pada kekuatan pembelajaran berkelanjutan dan adaptasi terhadap tren digital.',

    // Skills Section
    skillsTitle: 'Keterampilan Saya',
    skillsDescription: 'Berikut adalah teknologi dan tools yang saya gunakan untuk mewujudkan ide Anda',
    technicalSkills: 'Keterampilan Teknis',
    softSkills: 'Keterampilan Non-Teknis',
    tools: 'Tools & Software',
    languages: 'Bahasa',

    // Work Section
    workTitle: 'Pengalaman Saya',
    workDescription: 'Berikut adalah perjalanan profesional dan pengalaman kerja saya',
    viewLinkedIn: 'Lihat LinkedIn',
    present: 'Sekarang',

    // Contact Section
    contactTitle: 'Hubungi Saya',
    contactDescription: 'Punya proyek di pikiran atau ingin ngobrol saja? Saya senang mendengar dari Anda. Kirim pesan dan saya akan segera membalas.',
    contactInfo: 'Mari Terhubung',
    contactMessage: 'Saya selalu terbuka untuk mendiskusikan peluang baru, proyek menarik, atau sekadar ngobrol santai tentang bisnis dan marketing.',
    name: 'Nama',
    email: 'Email',
    subject: 'Subjek',
    message: 'Pesan',
    sendMessage: 'Kirim Pesan',
    emailLabel: 'Email',
    locationLabel: 'Lokasi',
    phoneLabel: 'Telepon',

    // Footer
    footerDescription: 'Profesional marketing dan administrasi yang termotivasi siap berkontribusi dan berkembang bersama.',
    quickLinks: 'Tautan Cepat',
    services: 'Layanan',
    followMe: 'Ikuti Saya',
    copyright: 'Seluruh hak cipta.',
    privacyPolicy: 'Kebijakan Privasi',
    termsOfService: 'Syarat Layanan',
    scrollToTop: 'Scroll ke atas',

    // Common buttons
    downloadCV: 'Download CV',
    downloadResume: 'Download Resume',
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
  };

  const t = (key: string): string => {
    const value = translations[language][key as keyof typeof translations.en];
    return (typeof value === 'string' ? value : key);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
      throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
  };
