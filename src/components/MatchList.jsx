import React, { useMemo, useState } from 'react';
import { FiArrowRight, FiChevronDown, FiClock, FiHeart, FiMapPin } from 'react-icons/fi';
import { TeamBadge } from './TeamBadge.jsx';

function MatchCard({ match, favorite, onToggleFavorite }) {
  return (
    <article
      className={`match-card hover-card grid items-center gap-2 ${match.highlight ? 'is-highlighted' : ''}`}
    >
      <div className="match-card-teams grid items-center">
        <div className="match-team-row flex min-w-0 items-center gap-3 font-medium">
          <TeamBadge team={match.home} />
          <span className="truncate">{match.home.name}</span>
        </div>
        <span className="match-card-vs relative grid place-items-center font-extrabold uppercase">
          <span className="relative z-10">vs</span>
        </span>
        <div className="match-team-row flex min-w-0 items-center gap-3 font-medium">
          <TeamBadge team={match.away} />
          <span className="truncate">{match.away.name}</span>
        </div>
      </div>

      <div className="match-time flex items-center gap-2">
        <FiClock size={15} />
        <span>{match.time}</span>
      </div>

      <div className="match-location flex items-center gap-2">
        <FiMapPin size={15} />
        <span>{match.location}</span>
      </div>

      <button
        className={`favorite-button ui-action hover-red hover-scale grid place-items-center rounded-full ${
          favorite ? 'is-favorite' : ''
        }`}
        aria-label={favorite ? 'Remove favorite' : 'Add favorite'}
        aria-pressed={favorite}
        onClick={onToggleFavorite}
      >
        <FiHeart size={18} fill="currentColor" />
      </button>

      <button className="view-details-button ui-simple hover-red flex items-center justify-end gap-2">
        View Details
        <FiArrowRight size={16} />
      </button>
    </article>
  );
}

export function MatchList({ filters, matches }) {
  const [sport, setSport] = useState(filters.sport);
  const [region, setRegion] = useState(filters.region);
  const [favorites, setFavorites] = useState(() => matches.map((match) => Boolean(match.favorite)));

  const visibleMatches = useMemo(() => {
    if (region === 'Anywhere') return matches;
    return matches.filter((match) => match.location === region);
  }, [matches, region]);

  function chooseNextSport() {
    const currentIndex = filters.sports.indexOf(sport);
    const nextIndex = currentIndex + 1;

    if (nextIndex === filters.sports.length) {
      setSport(filters.sports[0]);
    } else {
      setSport(filters.sports[nextIndex]);
    }
  }

  function chooseNextRegion() {
    const currentIndex = filters.regions.indexOf(region);
    const nextIndex = currentIndex + 1;

    if (nextIndex === filters.regions.length) {
      setRegion(filters.regions[0]);
    } else {
      setRegion(filters.regions[nextIndex]);
    }
  }

  function resetFilters() {
    setSport(filters.sport);
    setRegion(filters.region);
  }

  function toggleFavorite(matchIndex) {
    const updatedFavorites = [...favorites];
    updatedFavorites[matchIndex] = !updatedFavorites[matchIndex];
    setFavorites(updatedFavorites);
  }

  return (
    <section className="match-list">
      <div className="match-list-header flex items-center justify-between gap-3">
        <h2 className="m-0 text-base font-bold leading-none">Latest Matches</h2>
        <div className="match-filter-bar flex items-center gap-3">
          <span>Filter :</span>
          <button
            className="match-filter-button ui-action hover-filter inline-flex items-center justify-center gap-1.5 rounded-full"
            onClick={chooseNextSport}
          >
            {sport}
            <FiChevronDown size={13} />
          </button>
          <button
            className="match-filter-button ui-action hover-filter inline-flex items-center justify-center gap-1.5 rounded-full"
            onClick={chooseNextRegion}
          >
            {region}
            <FiChevronDown size={13} />
          </button>
          <button
            className="view-all-button ui-action hover-red"
            onClick={resetFilters}
          >
            View All
          </button>
        </div>
      </div>

      <div className="match-list-grid grid">
        {visibleMatches.map((match) => {
          const index = matches.indexOf(match);

          return (
            <MatchCard
              match={match}
              favorite={favorites[index]}
              key={`${match.home.name}-${match.away.name}-${index}`}
              onToggleFavorite={() => toggleFavorite(index)}
            />
          );
        })}
      </div>
    </section>
  );
}
