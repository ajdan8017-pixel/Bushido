import React, { useState } from 'react';
import { Filter, Search, RotateCcw, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { FilterState } from '../types';
import { STEEL_GRADES, GRIND_TYPES } from '../data/products';

interface FilterModuleProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalResults: number;
  onReset: () => void;
}

export const FilterModule: React.FC<FilterModuleProps> = ({
  filters,
  setFilters,
  totalResults,
  onReset,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  const handleCategoryChange = (category: string) => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleSteelToggle = (steel: string) => {
    setFilters((prev) => {
      const exists = prev.steelGrades.includes(steel);
      const updated = exists
        ? prev.steelGrades.filter((s) => s !== steel)
        : [...prev.steelGrades, steel];
      return { ...prev, steelGrades: updated };
    });
  };

  const handleGrindToggle = (grind: string) => {
    setFilters((prev) => {
      const exists = prev.grindTypes.includes(grind);
      const updated = exists
        ? prev.grindTypes.filter((g) => g !== grind)
        : [...prev.grindTypes, grind];
      return { ...prev, grindTypes: updated };
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({
      ...prev,
      sortBy: e.target.value as FilterState['sortBy'],
    }));
  };

  const handleLengthPreset = (min: number, max: number) => {
    setFilters((prev) => ({ ...prev, bladeLengthRange: [min, max] }));
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6 shadow-xl text-zinc-200">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-zinc-800 rounded-lg text-zinc-300">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
              Модуль поиска и фильтрации каталога
            </h2>
            <p className="text-xs text-zinc-400">
              Найдено товаров: <span className="font-mono text-zinc-200">{totalResults}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Поиск по названию или марке стали..."
              value={filters.searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
            />
          </div>

          {/* Sort selector */}
          <select
            value={filters.sortBy}
            onChange={handleSortChange}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 transition-colors"
          >
            <option value="popular">По популярности</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="length-desc">Длина клинка: по убыванию</option>
            <option value="hrc-desc">Твердость (HRC)</option>
          </select>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 px-3 py-2 bg-zinc-800 text-xs font-medium text-zinc-300 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <span>{isExpanded ? 'Свернуть' : 'Фильтры'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-4 border-b border-zinc-800/65 scrollbar-none">
        {[
          { id: 'all', label: 'Все модели' },
          { id: 'katana', label: 'Катаны и Вакидзаси' },
          { id: 'tactical', label: 'Тактические ножи' },
          { id: 'hunting', label: 'Охотничьи и Бушкрафт' },
          { id: 'machete', label: 'Мачете и Кукри' },
          { id: 'tanto', label: 'Танто' },
          { id: 'kitchen', label: 'Кухонные шефы' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
              filters.category === cat.id
                ? 'bg-zinc-100 text-zinc-950 font-semibold shadow'
                : 'bg-zinc-950 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Collapsible Advanced Filters (Blade length, steel grade, grind type) */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {/* 1. Blade Length Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
              Длина клинка (см)
            </h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="120"
                value={filters.bladeLengthRange[0]}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    bladeLengthRange: [Number(e.target.value), prev.bladeLengthRange[1]],
                  }))
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-200"
                placeholder="Мин"
              />
              <span className="text-zinc-600">—</span>
              <input
                type="number"
                min="0"
                max="120"
                value={filters.bladeLengthRange[1]}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    bladeLengthRange: [prev.bladeLengthRange[0], Number(e.target.value)],
                  }))
                }
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-200"
                placeholder="Макс"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                onClick={() => handleLengthPreset(0, 15)}
                className="px-2.5 py-1 text-[11px] bg-zinc-950 border border-zinc-800 rounded text-zinc-400 hover:text-zinc-200"
              >
                Короткие (&lt;15см)
              </button>
              <button
                onClick={() => handleLengthPreset(15, 35)}
                className="px-2.5 py-1 text-[11px] bg-zinc-950 border border-zinc-800 rounded text-zinc-400 hover:text-zinc-200"
              >
                Ножи (15–35см)
              </button>
              <button
                onClick={() => handleLengthPreset(50, 120)}
                className="px-2.5 py-1 text-[11px] bg-zinc-950 border border-zinc-800 rounded text-zinc-400 hover:text-zinc-200"
              >
                Мечи / Катаны (&gt;50см)
              </button>
              <button
                onClick={() => handleLengthPreset(0, 150)}
                className="px-2.5 py-1 text-[11px] bg-zinc-950 border border-zinc-800 rounded text-zinc-400 hover:text-zinc-200"
              >
                Сбросить длину
              </button>
            </div>
          </div>

          {/* 2. Steel Grade Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
              Марка стали
            </h3>
            <div className="max-h-36 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
              {STEEL_GRADES.map((steel) => {
                const checked = filters.steelGrades.includes(steel);
                return (
                  <label
                    key={steel}
                    className="flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer hover:text-zinc-100"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleSteelToggle(steel)}
                      className="rounded bg-zinc-950 border-zinc-700 text-zinc-200 focus:ring-0 focus:ring-offset-0"
                    />
                    <span className="truncate">{steel}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 3. Grind / Sharpening Type Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
              Тип заточки и геометрия
            </h3>
            <div className="max-h-36 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
              {GRIND_TYPES.map((grind) => {
                const checked = filters.grindTypes.includes(grind);
                return (
                  <label
                    key={grind}
                    className="flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer hover:text-zinc-100"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleGrindToggle(grind)}
                      className="rounded bg-zinc-950 border-zinc-700 text-zinc-200 focus:ring-0 focus:ring-offset-0"
                    />
                    <span className="truncate">{grind}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Footer controls inside filter module */}
      <div className="flex items-center justify-between pt-6 mt-6 border-t border-zinc-800 text-xs">
        <div className="text-zinc-400">
          Активные фильтры:{' '}
          <span className="text-zinc-200 font-mono font-medium">
            {filters.steelGrades.length + filters.grindTypes.length + (filters.category !== 'all' ? 1 : 0)} выбрано
          </span>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Сбросить все фильтры</span>
        </button>
      </div>
    </div>
  );
};
