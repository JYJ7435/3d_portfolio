import { useState } from 'react';
import CanvasComponents from '@/components/canvas';
import './App.css';

function App() {
  const [isZoom, setIsZoom] = useState(false);

  return (
    <section
      className="app"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          setIsZoom(true);
        } else if (e.key === 'Escape') {
          setIsZoom(false);
        }
      }}
    >
      <CanvasComponents isZoom={isZoom} setIsZoom={setIsZoom} />
    </section>
  );
}

export default App;
