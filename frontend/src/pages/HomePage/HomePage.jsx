import { useMemo, useState } from 'react';
import VideoCard from '../../components/VideoCard/VideoCard';
import { CATEGORIES } from '../../data/catalog';
import styles from './HomePage.module.css';

function HomePage({ videos, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return videos.filter((video) => {
      if (selectedCategory !== 'All' && video.category !== selectedCategory) {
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
  }, [videos, selectedCategory, searchQuery]);

  return (
    <main className={styles.home}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Home</h1>

          <div className={styles.chips} role="tablist" aria-label="Video categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`${styles.chip} ${selectedCategory === category ? styles.chipActive : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredVideos.length > 0 ? (
          <div className={styles.grid}>
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            No videos match your current filter.
          </div>
        )}
      </div>
    </main>
  );
}

export default HomePage;
