import HeroIllustration from '../../components/HeroIllustration/HeroIllustration';
import styles from './LandingPage.module.css';

function LandingPage({ onNavigate }) {
  return (
    <main className={styles.landing}>
      <section className={styles.hero} aria-label="About ENJOYABLE">
        <HeroIllustration />
        <div className={styles.vignette} />

        <div className={styles.heroContent}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>
              <span className={styles.dot} />
              <span>A Calm Video Platform</span>
            </div>

            <h1 className={styles.title}>ENJOYABLE</h1>

            <div className={styles.glassCard}>
              <p className={styles.lead}>
                A minimal, creator-first video platform built for everything worth
                watching—from engineering breakdowns and science deep dives to live
                music sessions, design talks, and independent vlogs.
              </p>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => onNavigate('home')}
                >
                  Open Home Feed
                </button>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  onClick={() => onNavigate('browse')}
                >
                  Browse Videos
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.aboutSection} aria-label="Platform overview">
        <div className={styles.aboutHeader}>
          <h2 className={styles.aboutTitle}>Built Around Focus</h2>
          <p className={styles.aboutSub}>
            Everything you expect from a modern video platform, stripped of noise.
          </p>
        </div>

        <div className={styles.pillarGrid}>
          <div className={styles.pillarCard}>
            <h3 className={styles.pillarTitle}>Creator Channels</h3>
            <p className={styles.pillarText}>
              Follow independent creators across tech, music, filmmaking, science,
              and everyday storytelling in one unified feed.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <h3 className={styles.pillarTitle}>Minimal Glass Interface</h3>
            <p className={styles.pillarText}>
              A dark, quiet visual system that keeps thumbnails, typography, and
              navigation clear without visual clutter.
            </p>
          </div>

          <div className={styles.pillarCard}>
            <h3 className={styles.pillarTitle}>Your Personal Space</h3>
            <p className={styles.pillarText}>
              Keep track of your subscriptions, playlists, and watch history inside
              your dedicated Me page.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
