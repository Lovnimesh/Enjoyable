import styles from './VideoCard.module.css';

function VideoCard({ video }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumbWrap}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className={styles.thumb}
          loading="lazy"
        />
        <span className={styles.duration}>{video.duration}</span>
        <div className={styles.hoverGlass}>
          <span className={styles.hoverCategory}>{video.category}</span>
          <span className={styles.hoverWatch}>4K</span>
        </div>
      </div>

      <div className={styles.infoRow}>
        <div className={styles.avatar} aria-hidden="true">
          {video.channelInitials}
        </div>
        <div className={styles.textCol}>
          <h3 className={styles.title}>{video.title}</h3>
          <span className={styles.channel}>{video.channel}</span>
          <span className={styles.meta}>
            {video.views} • {video.uploadedAt}
          </span>
        </div>
      </div>
    </article>
  );
}

export default VideoCard;
