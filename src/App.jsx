import { UniverseProvider } from './state/useUniverseState';
import UniverseScene from './components/scene/UniverseScene';
import HudOverlay from './components/ui/HudOverlay';

export default function App() {
  return (
    <UniverseProvider>
      <main className="universe-shell">
        <UniverseScene />
        <HudOverlay />
      </main>
    </UniverseProvider>
  );
}
