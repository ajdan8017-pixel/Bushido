import React from 'react';
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react';

export const CraftSection: React.FC = () => {
  return (
    <section className="bg-zinc-950 py-16 px-6 text-zinc-100 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-zinc-800 shadow-2xl">
          <img
            src="/src/assets/images/craftsmanship_forging_1797215707693.jpg"
            alt="Kurogane Forging Craft"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Традиции японских мастеров</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-100">
            Философия Bushido 武士道
          </h2>

          <p className="text-sm text-zinc-400 leading-relaxed">
            Каждый клинок в нашей кузне рождается в огне и под ударами молота опытного оружейника. Мы сочетаем вековые традиции изготовления самурайских катан с передовыми достижениями порошковой металлургии.
          </p>

          <div className="space-y-3 pt-2">
            {[
              'Многослойный пакет стали и зонная закалка Хамон',
              'Строгий контроль твердости по шкале Роквелла (60-62 HRC)',
              'Ручная полировка на водных камнях и микроскопический контроль заточки',
              'Пожизненная гарантия на конструктивную целостность клинка',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
