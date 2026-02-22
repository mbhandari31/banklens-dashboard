import { Calendar, RefreshCw } from 'lucide-react';
import type { Persona } from '../types';
import { personas, regions, timePeriods } from '../data/mockData';

interface HeaderProps {
  activePersona: Persona;
  selectedRegion: string;
  selectedPeriod: string;
  onRegionChange: (region: string) => void;
  onPeriodChange: (period: string) => void;
  onRefresh: () => void;
}

export function Header({
  activePersona,
  selectedRegion,
  selectedPeriod,
  onRegionChange,
  onPeriodChange,
  onRefresh,
}: HeaderProps) {
  const persona = personas.find((p) => p.id === activePersona);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">{getGreeting()}, {persona?.name}</h1>
        <p className="header-subtitle">{persona?.primaryQuestion}</p>
      </div>
      <div className="header-right">
        <div className="filter-group">
          <Calendar size={18} color="#6b7280" />
          <select
            className="filter-select"
            value={selectedPeriod}
            onChange={(e) => onPeriodChange(e.target.value)}
          >
            {timePeriods.map((period) => (
              <option key={period} value={period}>
                {period}
              </option>
            ))}
          </select>
        </div>
        {(activePersona === 'ceo' || activePersona === 'regional') && (
          <div className="filter-group">
            <select
              className="filter-select"
              value={selectedRegion}
              onChange={(e) => onRegionChange(e.target.value)}
            >
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        )}
        <button className="chart-action-btn" onClick={onRefresh}>
          <RefreshCw size={14} />
        </button>
      </div>
    </header>
  );
}
