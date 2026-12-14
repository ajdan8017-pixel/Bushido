import React from 'react';
import { Shield, ArrowRight } from 'lucide-react';

interface HeroProps {
  onExploreCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCatalog }) => {
  return (
    <section className="relative bg-zinc-950 text-zinc-100 overflow-hidden border-b border-zinc-800/80">
      {/* Background Image Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_katana_banner_1797215705591.jpg"
          alt="Kurogane Forge Hero"
          className="w-full h-full object-cover opacity-35 filter brightness-75 scale-105 transform hover:scale-100 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col items-start justify-center min-h-[580px]">
        {/* Unboxed Metadata Kicker */}
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-4 tracking-wider uppercase">
          <span>Точная ковка</span>
          <span aria-hidden="true">·</span>
          <span>Ручная работа</span>
          <span aria-hidden="true">·</span>
          <span>Сталь премиум класса</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-100 max-w-3xl mb-6 leading-tight">
          Искусство стали. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-400 to-zinc-600">
            Катаны, ножи и мачете высшей пробы.
          </span>
        </h1>

        <p className="text-base md:text-lg text-zinc-400 max-w-xl mb-10 leading-relaxed">
          Проектирование и изготовление клинков по традиционным японским и современным тактическим стандартам. Уникальная геометрия, премиальные марки стали и бескомпромиссная надежность.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onExploreCatalog}
            className="flex items-center gap-3 px-6 py-3.5 bg-zinc-100 text-zinc-950 font-semibold rounded-lg hover:bg-zinc-200 transition-colors shadow-lg shadow-zinc-900/50"
          >
            <span>Перейти в каталог</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-zinc-800/80 w-full max-w-4xl text-left">
          <div>
            <div className="text-2xl md:text-3xl font-bold font-mono text-zinc-100">62 HRC</div>
            <div className="text-xs text-zinc-400 mt-1">Твердость закалки</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-mono text-zinc-100">100%</div>
            <div className="text-xs text-zinc-400 mt-1">Ручная ковка и подгонка</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-mono text-zinc-100">CPM & Дамаск</div>
            <div className="text-xs text-zinc-400 mt-1">Элитные марки стали</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold font-mono text-zinc-100">Пожизненная</div>
            <div className="text-xs text-zinc-400 mt-1">Гарантия производителя</div>
          </div>
        </div>
      </div>
    </section>
  );
};
