import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import HeroCore from './components/HeroCore/HeroCore';
import ModulesLayout from './components/OrbitingModules/ModulesLayout';
import DigitalGrid from './components/Background/DigitalGrid';
import HUDOverlay from './components/UI/HUDOverlay';
import ModuleDetail from './components/ModuleDetail/ModuleDetail';
import './index.css';

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 to 10
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container">
      <DigitalGrid />
      <HUDOverlay />

      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {!loading && (
        <main className="main-interface fade-in" style={{ transform: 'translate(var(--mouse-x, 0), var(--mouse-y, 0))' }}>
          <HeroCore />
          <ModulesLayout />
        </main>
      )}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/module/:moduleId" element={<ModuleDetail />} />
    </Routes>
  );
}

export default App;
