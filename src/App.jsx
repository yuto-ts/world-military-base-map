import { useState, useCallback } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import MapView from './components/MapView';
import SidePanel from './components/SidePanel';
import allBases from './data/bases';
import './App.css';

function App() {
  const [selectedBase, setSelectedBase] = useState(null);
  const [filteredBases, setFilteredBases] = useState(allBases);

  const handleFilteredBasesChange = useCallback((bases) => {
    setFilteredBases(bases);
  }, []);

  return (
    <LanguageProvider>
      <div className="app">
        <SidePanel
          bases={allBases}
          selectedBase={selectedBase}
          onBaseSelect={setSelectedBase}
          onFilteredBasesChange={handleFilteredBasesChange}
        />
        <div className="map-container">
          <MapView
            bases={filteredBases}
            selectedBase={selectedBase}
            onBaseSelect={setSelectedBase}
          />
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
