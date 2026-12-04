import styles from './Footer.module.css';

function Footer({ onNavigate }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandGroup}>
          <span className={styles.brand}>ENJOYABLE</span>
          <span className={styles.tagline}>
            A minimal video platform for creators and curious minds.
          </span>
        </div>

        <div className={styles.links}>
          <button type="button" className={styles.linkBtn} onClick={() => onNavigate('landing')}>
            About
          </button>
          <button type="button" className={styles.linkBtn} onClick={() => onNavigate('home')}>
            Home
          </button>
          <button type="button" className={styles.linkBtn} onClick={() => onNavigate('browse')}>
            Browse
          </button>
          <button type="button" className={styles.linkBtn} onClick={() => onNavigate('me')}>
            Me
          </button>
        </div>

        <span className={styles.copy}>© 2026 ENJOYABLE</span>
      </div>
    </footer>
  );
}

export default Footer;
