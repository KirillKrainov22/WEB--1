import type { Theme } from '../types';
import ui from '../App.module.css';
import styles from './Header.module.css';

interface HeaderProps { theme: Theme; onToggleTheme: () => void; }

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  return <header className={`${styles.header} ${ui.wrap}`}>
    <a href="../../index.html">← На главную</a>
    <span className={styles.number}>УЧАСТНИК / 04</span>
    <button id="theme-button" className={`${ui.button} ${ui.secondary}`} type="button" onClick={onToggleTheme}>
      {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
    </button>
  </header>;
}
