import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MapPin, Search, ChevronDown, Check, Train } from 'lucide-react';
import { cn } from '../ui/utils';
import { metroStationsData } from '../../data/shaoxing_metro_stations';

export interface StationOption {
  id: number;
  name: string;
  nameEn: string;
}

// Extract station list from GeoJSON
const stationList: StationOption[] = metroStationsData.features.map((f) => ({
  id: f.properties.id,
  name: f.properties.name,
  nameEn: f.properties.name_en,
}));

interface StationSelectorProps {
  /** Currently selected station name */
  value: string;
  /** Callback when a station is selected */
  onChange: (station: StationOption) => void;
  /** Visual variant */
  variant?: 'badge' | 'inline';
  /** Optional class overrides */
  className?: string;
  /** Optional suffix appended to station name, e.g. "派出所" */
  suffix?: string;
}

export const StationSelector = ({
  value,
  onChange,
  variant = 'badge',
  className,
  suffix,
}: StationSelectorProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch('');
      }
    };
    if (open) {
      document.addEventListener('mousedown', handler);
    }
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Focus input when opened
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const filtered = useMemo(() => {
    if (!search.trim()) return stationList;
    const q = search.toLowerCase();
    return stationList.filter(
      (s) => s.name.toLowerCase().includes(q) || s.nameEn.toLowerCase().includes(q)
    );
  }, [search]);

  const displayName = value + (suffix || '');

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {/* Trigger */}
      {variant === 'badge' ? (
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200 group',
            'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/40 hover:bg-slate-800/80',
            open && 'border-cyan-500/50 bg-slate-800/80 ring-1 ring-cyan-500/20'
          )}
        >
          <MapPin size={14} className="text-cyan-400 shrink-0" />
          <span className="text-sm text-white whitespace-nowrap">{displayName}</span>
          <ChevronDown
            size={14}
            className={cn(
              'text-slate-400 transition-transform duration-200 shrink-0',
              open && 'rotate-180'
            )}
          />
        </button>
      ) : (
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'flex items-center gap-2 text-sm px-3 py-1.5 rounded-md transition-colors group',
            'text-slate-300 hover:text-white hover:bg-slate-800',
            open && 'text-white bg-slate-800'
          )}
        >
          <span className="whitespace-nowrap">{displayName}</span>
          <ChevronDown
            size={14}
            className={cn(
              'text-slate-500 transition-transform duration-200 shrink-0',
              open && 'rotate-180'
            )}
          />
        </button>
      )}

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 mt-2 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="bg-[#0B1528]/95 backdrop-blur-xl border border-slate-700/60 rounded-xl shadow-2xl shadow-black/50 overflow-hidden">
            {/* Search */}
            <div className="p-2 border-b border-slate-700/40">
              <div className="relative">
                <Search
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
                  size={14}
                />
                <input
                  ref={inputRef}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜索站点名称或拼音..."
                  className="w-full pl-8 pr-3 py-2 bg-slate-900/60 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
                />
              </div>
            </div>

            {/* Station List */}
            <div className="max-h-64 overflow-y-auto custom-scrollbar">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-500">
                  未找到匹配站点
                </div>
              ) : (
                <div className="p-1">
                  {filtered.map((station) => {
                    const isSelected = station.name === value;
                    return (
                      <button
                        key={station.id}
                        onClick={() => {
                          onChange(station);
                          setOpen(false);
                          setSearch('');
                        }}
                        className={cn(
                          'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150',
                          isSelected
                            ? 'bg-cyan-500/15 text-cyan-100'
                            : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                        )}
                      >
                        <div
                          className={cn(
                            'w-7 h-7 rounded-md flex items-center justify-center shrink-0 border transition-colors',
                            isSelected
                              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                              : 'bg-slate-800/60 border-slate-700/50 text-slate-500'
                          )}
                        >
                          <Train size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm truncate">{station.name}站</div>
                          <div className="text-[10px] text-slate-500 truncate">
                            {station.nameEn}
                          </div>
                        </div>
                        {isSelected && (
                          <Check size={16} className="text-cyan-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-3 py-2 border-t border-slate-700/40 text-[10px] text-slate-500 text-center">
              共 {stationList.length} 个站点 · 绍兴地铁1号线
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
