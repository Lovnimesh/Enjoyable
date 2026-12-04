import { useState } from 'react';
import styles from './App.module.css';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import { CHANNELS, SIDEBAR_ITEMS, VIDEOS } from './data/catalog';
import BrowsePage from './pages/BrowsePage/BrowsePage';
import HomePage from './pages/HomePage/HomePage';
import LandingPage from './pages/LandingPage/LandingPage';
import MePage from './pages/MePage/MePage';

function App() {
  const [activePage, setActivePage] = useState('landing');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [browseItem, setBrowseItem] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const showSidebar = activePage !== 'landing';

  function handleNavigate(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectBrowseItem(itemId) {
    setBrowseItem(itemId);
    if (activePage !== 'browse') {
      setActivePage('browse');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <div className={styles.appShell}>
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSidebarToggle={showSidebar}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      {activePage === 'landing' ? (
        <LandingPage onNavigate={handleNavigate} />
      ) : (
        <div className={styles.workspaceShell}>
          {sidebarOpen && (
            <Sidebar
              activePage={activePage}
              onNavigate={handleNavigate}
              browseItems={SIDEBAR_ITEMS}
              activeBrowseItem={browseItem}
              onSelectBrowseItem={handleSelectBrowseItem}
              channels={CHANNELS}
              onSelectChannel={handleSelectBrowseItem}
            />
          )}

          <div className={styles.pageContent}>
            {activePage === 'home' && (
              <HomePage videos={VIDEOS} searchQuery={searchQuery} />
            )}
            {activePage === 'browse' && (
              <BrowsePage
                videos={VIDEOS}
                activeItem={browseItem}
                searchQuery={searchQuery}
              />
            )}
            {activePage === 'me' && <MePage videos={VIDEOS} />}
          </div>
        </div>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
