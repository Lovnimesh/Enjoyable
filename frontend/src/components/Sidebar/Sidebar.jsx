import {
  CompassIcon,
  FilmIcon,
  FlameIcon,
  TvIcon,
  UserIcon,
} from '../Icons/Icons';
import styles from './Sidebar.module.css';

const PAGE_LINKS = [
  { id: 'home', label: 'Home', icon: TvIcon },
  { id: 'browse', label: 'Browse', icon: CompassIcon },
  { id: 'me', label: 'Me', icon: UserIcon },
];

function Sidebar({
  activePage,
  onNavigate,
  browseItems,
  activeBrowseItem,
  onSelectBrowseItem,
  channels,
  onSelectChannel,
}) {
  return (
    <aside className={styles.sidebar} aria-label="Sidebar navigation">
      <div>
        <h2 className={styles.sectionTitle}>Menu</h2>
        <ul className={styles.navList}>
          {PAGE_LINKS.map((page) => {
            const Icon = page.icon;
            const isActive = activePage === page.id;
            return (
              <li key={page.id}>
                <button
                  type="button"
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                  onClick={() => onNavigate(page.id)}
                >
                  <Icon size={16} />
                  <span>{page.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.divider} />

      <div>
        <h2 className={styles.sectionTitle}>Explore</h2>
        <ul className={styles.navList}>
          {browseItems.map((item) => {
            const isActive = activePage === 'browse' && activeBrowseItem === item.id;
            const Icon =
              item.id === 'trending'
                ? FlameIcon
                : item.id === 'all'
                  ? CompassIcon
                  : FilmIcon;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                  onClick={() => onSelectBrowseItem(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.divider} />

      <div>
        <h2 className={styles.sectionTitle}>Subscriptions</h2>
        <div className={styles.channelList}>
          {channels.map((channel) => (
            <button
              key={channel.id}
              type="button"
              className={styles.channelItem}
              onClick={() => onSelectChannel(channel.category)}
            >
              <span className={styles.channelDot} />
              <span>{channel.name}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
