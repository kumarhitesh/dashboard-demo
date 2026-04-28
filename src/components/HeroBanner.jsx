import React from 'react';
import { FiArrowRight, FiClock, FiMapPin } from 'react-icons/fi';
import { TeamBadge } from './TeamBadge.jsx';

export function HeroBanner({ match }) {
  return (
    <section
      className="hero-banner hover-shadow relative grid items-center overflow-hidden"
    >
      <span className="hero-shape-primary absolute rounded-full" />
      <span className="hero-shape-accent absolute rounded-full" />

      <div className="hero-player-wrap relative z-10 self-end">
        <img
          className="hero-player absolute -bottom-5 -left-3 object-contain object-bottom-left"
          src={match.image}
          alt=""
        />
      </div>

      <div className="hero-copy relative z-10 self-start">
        <h1 className="hero-title m-0 font-extrabold uppercase">
          {match.home.name}
          <span className="block">{match.away.name}</span>
        </h1>
        <div className="hero-versus inline-flex items-center gap-3 font-bold lowercase">
          <TeamBadge team={match.home} size="xs" />
          <span>vs</span>
          <TeamBadge team={match.away} size="xs" />
        </div>
        <div className="hero-meta mt-5 flex justify-center gap-6 font-bold">
          <span className="inline-flex items-center gap-2">
            <FiClock size={15} />
            {match.time}
          </span>
          <span className="inline-flex items-center gap-2">
            <FiMapPin size={15} />
            {match.location}
          </span>
        </div>
      </div>

      <aside className="hero-promo relative z-10 grid justify-self-center text-white">
        <strong className="block text-2xl font-bold leading-tight">{match.promoTitle}</strong>
        <span className="mt-1 block text-2xl font-bold leading-tight">{match.promoSubtitle}</span>
        <button className="hero-cta-button ui-action focus-white hover-lift hover-shadow mt-4 inline-flex items-center justify-center gap-2 rounded-full font-extrabold">
          {match.cta}
          <FiArrowRight size={16} />
        </button>
      </aside>
    </section>
  );
}
