import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CEODashboard } from './components/dashboards/CEODashboard';
import { RegionalDashboard } from './components/dashboards/RegionalDashboard';
import { RiskDashboard } from './components/dashboards/RiskDashboard';
import { FrontlinerDashboard } from './components/dashboards/FrontlinerDashboard';
import type { Persona } from './types';

function App() {
  const [activePersona, setActivePersona] = useState<Persona>('ceo');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');

  const handleRefresh = () => {
    // Simulate data refresh
    console.log('Refreshing dashboard data...');
  };

  const renderDashboard = () => {
    switch (activePersona) {
      case 'ceo':
        return <CEODashboard />;
      case 'regional':
        return <RegionalDashboard />;
      case 'risk':
        return <RiskDashboard />;
      case 'frontliner':
        return <FrontlinerDashboard />;
      default:
        return <CEODashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar
        activePersona={activePersona}
        onPersonaChange={setActivePersona}
      />
      <main className="main-content">
        <Header
          activePersona={activePersona}
          selectedRegion={selectedRegion}
          selectedPeriod={selectedPeriod}
          onRegionChange={setSelectedRegion}
          onPeriodChange={setSelectedPeriod}
          onRefresh={handleRefresh}
        />
        {renderDashboard()}
      </main>
    </div>
  );
}

export default App;
