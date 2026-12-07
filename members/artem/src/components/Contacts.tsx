import ui from '../App.module.css';
import styles from './Contacts.module.css';

export default function Contacts() {
  return <section className={`${ui.section} ${styles.contact}`} aria-labelledby="contacts-title">
    <div><p className={ui.eyebrow}>Остаёмся на связи</p><h2 id="contacts-title">Где меня найти</h2></div>
    <div className={styles.links}>
      <a className={ui.button} href="https://t.me/Solovievrtem">Telegram ↗</a>
      <a className={`${ui.button} ${ui.secondary}`} href="https://github.com/Antei22">GitHub ↗</a>
    </div>
  </section>;
}
