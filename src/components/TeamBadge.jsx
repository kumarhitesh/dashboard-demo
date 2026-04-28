import React from 'react';

const sizeClasses = {
  xs: 'team-badge-xs',
  sm: 'team-badge-sm',
  md: 'team-badge-md',
  lg: 'team-badge-lg',
};

export function TeamBadge({ team, size = 'md', className = '' }) {
  return (
    <span
      className={`team-badge grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ${sizeClasses[size]} ${className}`}
      aria-label={`${team.name} badge`}
    >
      {team.logo ? <img className="h-full w-full object-contain" src={team.logo} alt="" /> : team.badge}
    </span>
  );
}
