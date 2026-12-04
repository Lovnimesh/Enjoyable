import { useMemo } from 'react';
import VideoCard from '../../components/VideoCard/VideoCard';
import { SIDEBAR_ITEMS } from '../../data/catalog';
import styles from './BrowsePage.module.css';

function BrowsePage({ videos, activeItem, searchQuery }) {
  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return videos.filter((video) => {
      if (activeItem === 'trending') {
        if (!video.views.includes('M') && parseInt(video.views, 10) < 300) {
          return false;
        }
      } else if (activeItem !== 'all' && video.category !== activeItem) {
        return false;
      }

      if (query) {
        return (
          video.title.toLowerCase().includes(query) ||
          video.channel.toLowerCase().includes(query) ||
          video.category.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [videos, activeItem, searchQuery]);

  const activeLabel =
    SIDEBAR_ITEMS.find((item) => item.id === activeItem)?.label || 'All Videos';

  return (
    <main className={styles.browsePage}>
      <div className={styles.topBar}>
        <h1 className={styles.pageTitle}>{activeLabel}</h1>
        <span className={styles.count}>{filteredVideos.length} videos</span>
      </div>

      {filteredVideos.length > 0 ? (
        <div className={styles.videoGrid}>
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyPanel}>
          No videos found for this filter.
        </div>
      )}
    </main>
  );
}

export default BrowsePage;
