import React, { useState } from 'react';
import { FiBell, FiChevronDown, FiHeart, FiMail, FiMoon, FiSearch, FiSun, FiUser } from 'react-icons/fi';

export function TopBar({ navigation, activeNav, onNavChange, user, theme, onThemeChange }) {
  const [query, setQuery] = useState('');
  const isThemeDark = theme === 'dark';

  return (
    <header
      className="top-bar grid items-center gap-2.5 shadow-sm transition-colors duration-300"
    >
      <nav className="top-bar-nav flex gap-4 overflow-hidden" aria-label="Dashboard sections">
        {navigation.map((item) => {
          const active = activeNav === item;

          return (
            <button
              className={`top-bar-nav-button ui-simple hover-red shrink-0 rounded px-1 py-1 font-bold ${
                active ? 'is-active' : ''
              }`}
              key={item}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavChange(item)}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <label
        className="top-bar-search search-field flex items-center gap-2 rounded-full px-4"
      >
        <FiSearch size={16} aria-hidden="true" />
        <input
          className="flex-1 bg-transparent outline-none"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Matches, Players, Stats ..."
        />
      </label>

      <div className="top-bar-actions flex min-w-max items-center gap-3">
        <button className="top-bar-icon-button ui-simple hover-soft relative grid place-items-center rounded-full" aria-label="Notifications">
          <FiBell size={17} />
          <span className="notification-dot absolute right-0 top-0 rounded-full" />
        </button>
        <button className="top-bar-icon-button ui-simple hover-soft grid place-items-center rounded-full" aria-label="Messages">
          <FiMail size={17} />
        </button>
        <button className="top-bar-icon-button ui-simple hover-red grid place-items-center rounded-full" aria-label="Favorites">
          <FiHeart size={18} />
        </button>
        <button
          className="theme-toggle-button top-bar-icon-button ui-simple hover-soft grid place-items-center rounded-full"
          onClick={onThemeChange}
          aria-label={`Switch to ${isThemeDark ? 'light' : 'dark'} mode`}
        >
          {isThemeDark ? <FiSun size={17} /> : <FiMoon size={17} />}
        </button>
        <button className="profile-button ui-simple hover-soft flex items-center gap-2 rounded-full" aria-label="Open profile">
          <span className="profile-avatar grid place-items-center overflow-hidden rounded-full bg-slate-300">
            {user.avatar ? <img className="h-full w-full object-cover" src={user.avatar} alt="" /> : user.avatarInitials || <FiUser size={15} />}
          </span>
          <span className="profile-button-name font-bold">{user.name}</span>
          <FiChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
