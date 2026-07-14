import { useEffect, useState } from 'react';

type Density = 'comfortable' | 'compact';
type Motion = 'full' | 'reduced';

function readAttr<T extends string>(name: string, fallback: T): T {
  const value = document.documentElement.getAttribute(name);
  return (value as T) || fallback;
}

export function ModeSwitcher() {
  const [density, setDensity] = useState<Density>(() =>
    readAttr('data-density', 'comfortable'),
  );
  const [motion, setMotion] = useState<Motion>(() => readAttr('data-motion', 'full'));

  useEffect(() => {
    document.documentElement.setAttribute('data-density', density);
  }, [density]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motion);
  }, [motion]);

  return (
    <div className="ws-modes-bar" aria-label="Display modes">
      <label className="ws-modes-bar__item">
        <span className="ws-modes-bar__label">Density</span>
        <select
          value={density}
          onChange={(event) => setDensity(event.target.value as Density)}
          aria-label="Density"
        >
          <option value="comfortable">Comfortable</option>
          <option value="compact">Compact</option>
        </select>
      </label>
      <span className="ws-modes-bar__sep" aria-hidden="true">
        ·
      </span>
      <label className="ws-modes-bar__item">
        <span className="ws-modes-bar__label">Motion</span>
        <select
          value={motion}
          onChange={(event) => setMotion(event.target.value as Motion)}
          aria-label="Motion"
        >
          <option value="full">Full</option>
          <option value="reduced">Reduced</option>
        </select>
      </label>
    </div>
  );
}
