import React, { useState } from 'react';
import {
  FiBarChart2,
  FiCalendar,
  FiDollarSign,
  FiGrid,
  FiMenu,
  FiPlus,
  FiUsers,
} from 'react-icons/fi';
import { FaBasketballBall, FaFutbol, FaTableTennis, FaTrophy } from 'react-icons/fa';

const menuItems = [
  { icon: FiGrid, label: 'Dashboard' },
  { icon: FiUsers, label: 'Players' },
  { icon: FiBarChart2, label: 'Stats' },
  { icon: FaFutbol, label: 'Football' },
  { icon: FiDollarSign, label: 'Markets' },
  { icon: FaTableTennis, label: 'Tennis' },
  { icon: FaTrophy, label: 'Trophy' },
  { icon: FaBasketballBall, label: 'Basketball' },
  { icon: FiCalendar, label: 'Calendar' },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Football');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <aside
      className="sidebar flex h-full flex-col items-center transition-colors duration-300"
      aria-label="Primary"
    >
      <button
        className="sidebar-menu-button ui-focus focus-inset hover-bright grid place-items-center"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-pressed={menuOpen}
        onClick={() => setMenuOpen((value) => !value)}
      >
        <FiMenu
          size={34}
          className={`sidebar-menu-icon ${menuOpen ? 'is-open' : ''}`}
        />
      </button>

      <nav className="sidebar-nav grid w-full justify-items-center pt-5">
        {menuItems.map(({ icon: Icon, label }) => {
          const active = activeItem === label;

          return (
            <button
              className={`sidebar-nav-button ui-focus focus-tight hover-red relative grid place-items-center ${
                active ? 'is-active' : ''
              }`}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              key={label}
              onClick={() => setActiveItem(label)}
            >
              {active && <span className="sidebar-active-marker absolute left-0 rounded-r" />}
              <Icon size={17} />
            </button>
          );
        })}
      </nav>

      <button
        className="sidebar-add-button ui-focus hover-soft mt-auto mb-5 grid place-items-center rounded-full"
        aria-label="Add match"
      >
        <FiPlus size={24} />
      </button>
    </aside>
  );
}
