import React from 'react';
import { CheckCircle2, Grid3X3, Target, BarChart3, SlidersHorizontal } from 'lucide-react';

export default function MobileBottomNav({
  activePage,
  setActivePage,
  onOpenOptions
}) {
  const goTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      <button
        type="button"
        className={`mobile-nav-item ${activePage === 'today' ? 'active' : ''}`}
        onClick={() => goTo('today')}
      >
        <CheckCircle2 size={20} />
        <span>Today</span>
      </button>

      <button
        type="button"
        className={`mobile-nav-item ${activePage === 'matrix' ? 'active' : ''}`}
        onClick={() => goTo('matrix')}
      >
        <Grid3X3 size={20} />
        <span>Matrix</span>
      </button>

      <button
        type="button"
        className={`mobile-nav-item ${activePage === 'weekly' ? 'active' : ''}`}
        onClick={() => goTo('weekly')}
      >
        <Target size={20} />
        <span>Weekly</span>
      </button>

      <button
        type="button"
        className={`mobile-nav-item ${activePage === 'insights' ? 'active' : ''}`}
        onClick={() => goTo('insights')}
      >
        <BarChart3 size={20} />
        <span>Insights</span>
      </button>

      <button
        type="button"
        className="mobile-nav-item"
        onClick={onOpenOptions}
      >
        <SlidersHorizontal size={20} />
        <span>Options</span>
      </button>
    </nav>
  );
}
