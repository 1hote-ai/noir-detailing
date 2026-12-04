import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const content = {
  EN: {
    desc: 'Premium automotive detailing studio concept demonstrating modern web design generated with AI.',
    services: 'Services',
    company: 'Navigation',
    social: 'Prototype',
    rights: '© 2026 Noir Detailing. Demo Concept.',
    s1: 'Paint Correction',
    s2: 'Ceramic Coating',
    s3: 'PPF Installation',
    s4: 'Interior Restoration',
    c1: 'Before & After',
    c2: 'Our Process',
    c3: 'Portfolio',
    c4: 'Booking',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    demoNotice: 'Demo prototype notice: external social profiles and legal pages are disabled in this educational project.'
  },
  RU: {
    desc: 'Демонстрационный веб-прототип студии автодетейлинга, созданный в рамках учебного исследования.',
    services: 'Услуги',
    company: 'Разделы',
    social: 'Прототип',
    rights: '© 2026 Noir Detailing. Учебный демо-проект.',
    s1: 'Коррекция ЛКП',
    s2: 'Керамическое покрытие',
    s3: 'Антигравийная пленка',
    s4: 'Реставрация салона',
    c1: 'До и После',
    c2: 'Наш процесс',
    c3: 'Портфолио',
    c4: 'Запись',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    demoNotice: 'Уведомление: внешние соцсети и юридические документы отключены, так как это демонстрационный учебный прототип.'
  }
};

export const Footer = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const [notice, setNotice] = useState(false);

  return (
    <footer className="bg-bg py-16 px-4 md:px-8 border-t border-ink/10">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex flex-col tracking-[0.2em] leading-tight font-display font-medium text-xl uppercase mb-6">
              <span>Noir</span>
              <span className="text-[0.55em] text-ink/70">Detailing</span>
            </div>
            <p className="text-ink/50 text-sm leading-relaxed max-w-xs font-body">
              {t.desc}
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-6">{t.services}</h4>
            <ul className="flex flex-col gap-4 text-sm text-ink/60 font-body">
              <li><a href="#services" className="hover:text-accent transition-colors">{t.s1}</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">{t.s2}</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">{t.s3}</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">{t.s4}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-6">{t.company}</h4>
            <ul className="flex flex-col gap-4 text-sm text-ink/60 font-body">
              <li><a href="#transformation" className="hover:text-accent transition-colors">{t.c1}</a></li>
              <li><a href="#process" className="hover:text-accent transition-colors">{t.c2}</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">{t.c3}</a></li>
              <li><a href="#booking" className="hover:text-accent transition-colors">{t.c4}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-6">{t.social}</h4>
            <ul className="flex flex-col gap-4 text-sm text-ink/60 font-body">
              <li><button type="button" onClick={() => setNotice(true)} className="hover:text-accent transition-colors cursor-pointer">Instagram</button></li>
              <li><button type="button" onClick={() => setNotice(true)} className="hover:text-accent transition-colors cursor-pointer">YouTube</button></li>
              <li><button type="button" onClick={() => setNotice(true)} className="hover:text-accent transition-colors cursor-pointer">TikTok</button></li>
            </ul>
          </div>
        </div>

        {notice && (
          <div className="mb-6 p-4 border border-accent/40 bg-accent/5 text-xs text-ink/80 flex items-center justify-between gap-4">
            <span>{t.demoNotice}</span>
            <button type="button" onClick={() => setNotice(false)} className="text-accent uppercase tracking-widest font-semibold cursor-pointer">OK</button>
          </div>
        )}

        <div className="pt-8 border-t border-ink/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ink/40 font-body">
          <p>{t.rights}</p>
          <div className="flex gap-6">
            <button type="button" onClick={() => setNotice(true)} className="hover:text-ink transition-colors cursor-pointer">{t.privacy}</button>
            <button type="button" onClick={() => setNotice(true)} className="hover:text-ink transition-colors cursor-pointer">{t.terms}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
