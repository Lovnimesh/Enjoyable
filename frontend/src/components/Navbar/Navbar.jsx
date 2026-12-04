import { useEffect, useState } from 'react';
import { MenuIcon, UserIcon } from '../Icons/Icons';
import SearchBar from '../SearchBar/SearchBar';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'landing', label: 'About' },
  { id: 'home', label: 'Home' },
  { id: 'browse', label: 'Browse' },
  { id: 'me', label: 'Me' },
];

function Navbar({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  showSidebarToggle,
  sidebarOpen,
  onToggleSidebar,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
      <div className={styles.leftGroup}>
        <div className={styles.brandCluster}>
          {showSidebarToggle && (
            <button
              type="button"
              className={styles.menuToggleBtn}
              onClick={onToggleSidebar}
              aria-expanded={sidebarOpen}
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <MenuIcon size={18} />
            </button>
          )}

          <button
            type="button"
            className={styles.brandBtn}
            onClick={() => onNavigate('landing')}
            aria-label="ENJOYABLE Landing Page"
          >
            <span className={styles.brandMark}>E</span>
            <span className={styles.brandText}>ENJOYABLE</span>
          </button>
        </div>

        <nav className={styles.navLinks} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className={styles.rightGroup}>
        <SearchBar
          value={searchQuery}
          onChange={(val) => {
            onSearchChange(val);
            if (val.trim() && activePage === 'landing') {
              onNavigate('browse');
            }
          }}
          placeholder="Search videos, channels..."
        />

        <button
          type="button"
          className={styles.iconBtn}
          aria-label="Me"
          onClick={() => onNavigate('me')}
        >
          <UserIcon size={17} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
