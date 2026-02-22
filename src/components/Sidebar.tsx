import { Building2, MapPin, Shield, Headphones, Eye } from 'lucide-react';
import type { Persona, PersonaInfo } from '../types';
import { personas } from '../data/mockData';

interface SidebarProps {
  activePersona: Persona;
  onPersonaChange: (persona: Persona) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={18} />,
  MapPin: <MapPin size={18} />,
  Shield: <Shield size={18} />,
  Headphones: <Headphones size={18} />,
};

export function Sidebar({ activePersona, onPersonaChange }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">
            <Eye size={24} />
          </div>
          <div className="logo-text">
            Bank<span>Lens</span>
          </div>
        </div>
      </div>

      <div className="persona-selector">
        <div className="persona-label">View As</div>
        <div className="persona-list">
          {personas.map((persona: PersonaInfo) => (
            <div
              key={persona.id}
              className={`persona-item ${activePersona === persona.id ? 'active' : ''}`}
              onClick={() => onPersonaChange(persona.id)}
            >
              <div className="persona-icon">
                {iconMap[persona.icon]}
              </div>
              <div className="persona-info">
                <div className="persona-name">{persona.name}</div>
                <div className="persona-title">{persona.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="data-freshness">
          <div className="freshness-dot"></div>
          <span>Data refreshed 2 min ago</span>
        </div>
      </div>
    </aside>
  );
}
