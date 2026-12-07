import ui from '../App.module.css';
import styles from './Footer.module.css';

export default function Footer() {
  return <footer className={`${styles.footer} ${ui.wrap}`}>
    <span>© 2026 Артем Соловьев</span><a href="../../index.html#team">Все участники →</a>
  </footer>;
}
