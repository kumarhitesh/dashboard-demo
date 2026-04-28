import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar.jsx';
import { TopBar } from './components/TopBar.jsx';
import { LiveMatchesPanel } from './components/LiveMatchesPanel.jsx';
import { HeroBanner } from './components/HeroBanner.jsx';
import { MatchList } from './components/MatchList.jsx';
import { useDashboardData } from './hooks/useDashboardData.js';

export default function App() {
  const { data, error, isLoading } = useDashboardData();
  const [theme, setTheme] = useState('light');
  const [activeNav, setActiveNav] = useState('');
  const [liveIndex, setLiveIndex] = useState(0);
  const [trendingIndex, setTrendingIndex] = useState(0);
  const themeClass = theme === 'dark' ? 'dark-theme' : '';

  function renderStatus(message) {
    return (
      <div className="dashboard-status grid h-full place-items-center p-6 text-center">
        <p className="dashboard-status-card rounded px-5 py-3 text-sm font-bold">
          {message}
        </p>
      </div>
    );
  }

  if (isLoading || error || !data) {
    return (
      <div className={`app-shell grid overflow-hidden ${themeClass}`}>
        <Sidebar />
        <main className="app-main overflow-x-hidden overflow-y-auto">
          {isLoading && renderStatus('Loading matches...')}
          {error && renderStatus(error.message)}
          {!isLoading && !error && !data && renderStatus('No dashboard data found.')}
        </main>
      </div>
    );
  }

  const liveMatch = data.liveScores[liveIndex];
  const trendingMatch = data.trendingScores[trendingIndex];
  const selectedNav = activeNav || data.navigation[0];

  function showPreviousLiveMatch() {
    if (liveIndex === 0) {
      setLiveIndex(data.liveScores.length - 1);
    } else {
      setLiveIndex(liveIndex - 1);
    }
  }

  function showNextLiveMatch() {
    if (liveIndex === data.liveScores.length - 1) {
      setLiveIndex(0);
    } else {
      setLiveIndex(liveIndex + 1);
    }
  }

  function showPreviousTrendingMatch() {
    if (trendingIndex === 0) {
      setTrendingIndex(data.trendingScores.length - 1);
    } else {
      setTrendingIndex(trendingIndex - 1);
    }
  }

  function showNextTrendingMatch() {
    if (trendingIndex === data.trendingScores.length - 1) {
      setTrendingIndex(0);
    } else {
      setTrendingIndex(trendingIndex + 1);
    }
  }

  return (
    <div className={`app-shell grid overflow-hidden ${themeClass}`}>
      <Sidebar />
      <main className="app-main overflow-x-hidden overflow-y-auto">
        <TopBar
          navigation={data.navigation}
          activeNav={selectedNav}
          onNavChange={setActiveNav}
          user={data.user}
          theme={theme}
          onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        />
        <div className="dashboard-grid grid">
          <LiveMatchesPanel
            liveMatch={liveMatch}
            trendingMatch={trendingMatch}
            tables={data.leagueTables}
            onLivePrev={showPreviousLiveMatch}
            onLiveNext={showNextLiveMatch}
            onTrendingPrev={showPreviousTrendingMatch}
            onTrendingNext={showNextTrendingMatch}
          />
          <section className="main-match-section grid content-start">
            <HeroBanner match={data.featuredMatch} />
            <MatchList filters={data.filters} matches={data.latestMatches} />
          </section>
        </div>
      </main>
    </div>
  );
}
