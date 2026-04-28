import React from 'react';
import { FiArrowLeft, FiArrowRight, FiChevronRight } from 'react-icons/fi';
import { TeamBadge } from './TeamBadge.jsx';

function ArrowButton({ label, direction = 'left', onClick, isDanger = false }) {
  const Icon = direction === 'left' ? FiArrowLeft : FiArrowRight;

  return (
    <button
      className={`arrow-button ui-action hover-lift hover-soft grid place-items-center rounded-full ${
        isDanger ? 'is-danger' : ''
      }`}
      aria-label={label}
      onClick={onClick}
    >
      <Icon size={17} />
    </button>
  );
}

function MiniScoreCard({ match }) {
  return (
    <article
      className="mini-score-card hover-card grid items-center gap-2 rounded"
      aria-live="polite"
    >
      <div className="grid min-w-0 justify-items-center gap-1">
        <TeamBadge team={match.home} size="lg" />
        <span className="score-team-name overflow-hidden text-ellipsis whitespace-nowrap font-bold">{match.home.short}</span>
      </div>
      <div className="score-meta grid justify-items-center gap-1">
        <small className="score-league font-semibold">{match.league}</small>
        <strong className="score-value font-extrabold leading-none">{match.score}</strong>
        <em className="score-minute not-italic">
          {match.minute}
        </em>
      </div>
      <div className="grid min-w-0 justify-items-center gap-1">
        <TeamBadge team={match.away} size="lg" />
        <span className="score-team-name overflow-hidden text-ellipsis whitespace-nowrap font-bold">{match.away.short}</span>
      </div>
      <div className="col-span-3 mt-1 grid grid-cols-3 gap-5">
        {['1.8', '2.1', '1.3'].map((odd) => (
          <button
            className="bet-button ui-action hover-filter hover-lift rounded font-bold"
            key={odd}
          >
            {odd}
          </button>
        ))}
      </div>
    </article>
  );
}

function LeagueTable({ table }) {
  return (
    <section className="league-table overflow-hidden rounded">
      <button
        className="league-toggle ui-action focus-tight hover-soft flex w-full items-center justify-between px-2.5"
        aria-label={`Open ${table.name}`}
      >
        <span className="league-toggle-label flex items-center gap-2 font-extrabold">
          <img className="table-flag object-contain" src={table.flag} alt="" />
          {table.name}
          <em className="league-country font-medium not-italic">{table.country}</em>
        </span>
        <FiChevronRight size={14} />
      </button>
      <table className="league-table-grid w-full border-collapse">
        <thead>
          <tr>
            <th className="table-head-cell text-left font-bold">Team</th>
            <th className="table-head-cell text-center font-bold">D</th>
            <th className="table-head-cell text-center font-bold">L</th>
            <th className="table-head-cell text-center font-bold">Ga</th>
            <th className="table-head-cell text-center font-bold">Gd</th>
            <th className="table-head-cell text-center font-bold">Pts</th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, index) => (
            <tr className="league-table-row" key={`${table.name}-${row.team}-${index}`}>
              <td className="table-row-cell flex items-center gap-1.5 pl-3 text-left">
                <img className="table-team-logo object-contain" src={row.logo} alt="" />
                {row.team}
              </td>
              {[row.d, row.l, row.ga, row.gd, row.pts].map((value, valueIndex) => (
                <td className="table-row-cell text-center" key={valueIndex}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function LiveMatchesPanel({
  liveMatch,
  trendingMatch,
  tables,
  onLivePrev,
  onLiveNext,
  onTrendingPrev,
  onTrendingNext,
}) {
  return (
    <aside className="live-matches-panel flex flex-col">
      <div className="live-matches-header flex items-center justify-between gap-3">
        <h2 className="m-0 text-base font-bold leading-none">Live Matches</h2>
        <div className="flex items-center gap-2">
          <ArrowButton label="Previous live match" onClick={onLivePrev} />
          <ArrowButton label="Next live match" direction="right" onClick={onLiveNext} isDanger />
        </div>
      </div>

      <MiniScoreCard match={liveMatch} />

      {tables.map((table) => (
        <LeagueTable table={table} key={table.name} />
      ))}

      <section className="trending-panel overflow-hidden rounded">
        <div className="trending-panel-header flex items-center justify-between gap-3">
          <h2 className="m-0 text-base font-bold leading-none">Trending Now</h2>
          <div className="flex items-center gap-2">
            <ArrowButton label="Previous trending match" onClick={onTrendingPrev} />
            <ArrowButton label="Next trending match" direction="right" onClick={onTrendingNext} isDanger />
          </div>
        </div>
        <div className="trending-score-wrap">
          <MiniScoreCard match={trendingMatch} />
        </div>
      </section>
    </aside>
  );
}
