import { useEffect, useState } from 'react';
import type { Theme } from './types';
import Header from './components/Header';
import Profile from './components/Profile';
import Favorites from './components/Favorites';
import Projects from './components/Projects';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import styles from './App.module.css';

function initialTheme(): Theme {
  try { return localStorage.getItem('artem-theme') === 'light' ? 'light' : 'dark'; }
  catch { return 'dark'; }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', theme === 'dark');
    try { localStorage.setItem('artem-theme', theme); }
    catch { /* Переключение работает и при недоступном хранилище. */ }
  }, [theme]);

  return <>
    <Header theme={theme} onToggleTheme={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} />
    <main className={styles.wrap}>
      <Profile />
      <Favorites />
      <Projects />
      <Contacts />
    </main>
    <Footer />
  </>;
}
