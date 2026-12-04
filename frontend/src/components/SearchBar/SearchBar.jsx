import { useState } from 'react';
import { CloseIcon, SearchIcon } from '../Icons/Icons';
import styles from './SearchBar.module.css';

function SearchBar({ value, onChange, placeholder = 'Titles, genres, directors...' }) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`${styles.searchWrapper} ${focused ? styles.searchWrapperFocused : ''}`}
      role="search"
    >
      <span className={styles.searchIconBtn} aria-hidden="true">
        <SearchIcon size={16} />
      </span>
      <input
        type="text"
        className={styles.searchInput}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        aria-label="Search titles"
      />
      {value && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <CloseIcon size={13} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
