import { useEffect, useState } from 'react';
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import './navbar.css';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 150;
      let current = '';
      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <div
        className={`mobile-backdrop ${open ? 'active' : ''}`}
        onClick={closeMenu}
      />
      <header className="navbar-outer">
        <nav className="navbar" aria-label="Primary navigation">
          <a href="#hero" className="logo" onClick={closeMenu}>
            Harshita<span className="logo-dot">.</span>
          </a>

          <div className={`nav-links ${open ? 'active' : ''}`}>
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={closeMenu}
                className={activeSection === l.id ? 'active-link' : ''}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-btn"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>

            <button
              type="button"
              className="hamburger"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
