import { UniverseProvider } from './state/useUniverseState';
import UniverseScene from './components/scene/UniverseScene';
import HudOverlay from './components/ui/HudOverlay';
import UniverseErrorBoundary from './components/ui/UniverseErrorBoundary';

export default function App() {
  return (
    <UniverseProvider>
      <main className="universe-shell">
        <UniverseErrorBoundary>
          <UniverseScene />
        </UniverseErrorBoundary>
        <HudOverlay />
      </main>
    </UniverseProvider>
  );
}
