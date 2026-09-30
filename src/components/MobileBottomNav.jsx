import React from 'react';
import { Calendar, CheckSquare, BarChart2, SlidersHorizontal } from 'lucide-react';

export default function MobileBottomNav({
  activeTab,
  setActiveTab,
  onToggleCharts,
  onToggleControls
}) {
  return (
    <nav className="mobile-bottom-nav">
      <button
        type="button"
        className={`mobile-nav-btn ${activeTab === 'daily' ? 'active' : ''}`}
        onClick={() => {
          setActiveTab('daily');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <Calendar size={20} />
        <span>Daily</span>
      </button>

      <button
        type="button"
        className={`mobile-nav-btn ${activeTab === 'weekly' ? 'active' : ''}`}
        onClick={() => {
          setActiveTab('weekly');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <CheckSquare size={20} />
        <span>Weekly</span>
      </button>

      <button
        type="button"
        className="mobile-nav-btn"
        onClick={onToggleCharts}
      >
        <BarChart2 size={20} />
        <span>Charts</span>
      </button>

      <button
        type="button"
        className="mobile-nav-btn"
        onClick={onToggleControls}
      >
        <SlidersHorizontal size={20} />
        <span>Options</span>
      </button>
    </nav>
  );
}
