import { useState } from 'react';
import VideoCard from '../../components/VideoCard/VideoCard';
import { CHANNELS, USER_PLAYLISTS, USER_PROFILE } from '../../data/catalog';
import styles from './MePage.module.css';

const TABS = [
  { id: 'history', label: 'Watch History' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'subscriptions', label: 'Subscriptions' },
];

function MePage({ videos }) {
  const [activeTab, setActiveTab] = useState('history');
  const recentVideos = videos.slice(0, 4);

  return (
    <main className={styles.mePage}>
      <div className={styles.container}>
        <section className={styles.profileCard} aria-label="User profile">
          <div className={styles.identity}>
            <div className={styles.avatar}>{USER_PROFILE.initials}</div>
            <div>
              <h1 className={styles.name}>{USER_PROFILE.name}</h1>
              <span className={styles.handle}>{USER_PROFILE.handle}</span>
              <p className={styles.bio}>{USER_PROFILE.bio}</p>
            </div>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{CHANNELS.length}</span>
              <span className={styles.statLabel}>Channels</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{USER_PLAYLISTS.length}</span>
              <span className={styles.statLabel}>Playlists</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{recentVideos.length}</span>
              <span className={styles.statLabel}>History</span>
            </div>
          </div>
        </section>

        <div className={styles.tabs} role="tablist" aria-label="Personal sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'history' && (
          <div className={styles.videoGrid}>
            {recentVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}

        {activeTab === 'playlists' && (
          <div className={styles.cardGrid}>
            {USER_PLAYLISTS.map((playlist) => (
              <article key={playlist.id} className={styles.glassItemCard}>
                <h2 className={styles.cardTitle}>{playlist.name}</h2>
                <span className={styles.cardMeta}>{playlist.count} videos</span>
                <span className={styles.cardMeta}>{playlist.updated}</span>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'subscriptions' && (
          <div className={styles.cardGrid}>
            {CHANNELS.map((channel) => (
              <article key={channel.id} className={styles.glassItemCard}>
                <div className={styles.channelRow}>
                  <div className={styles.channelAvatar}>{channel.initials}</div>
                  <div>
                    <h2 className={styles.cardTitle}>{channel.name}</h2>
                    <span className={styles.cardMeta}>{channel.subscribers}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MePage;
