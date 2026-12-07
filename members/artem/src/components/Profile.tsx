import photo from '../assets/photo.jpg';
import ui from '../App.module.css';
import styles from './Profile.module.css';

export default function Profile() {
  return <section className={styles.hero}>
    <div>
      <p className={ui.eyebrow}>Спорт. Музыка. Путешествия.</p>
      <h1>Артем<br />Соловьев<span className={styles.dot}>.</span></h1>
      <p className={styles.lead}>Люблю движение — на баскетбольной площадке и за её пределами.</p>
      <p>Занимаюсь спортом с трёх лет: в детстве это была борьба, позже — тайский бокс. Но главным спортом для меня остаётся баскетбол ❤️ Люблю путешествовать, открывать новые места и вести активный образ жизни.</p>
      <div className={styles.tags}><span>🏀 Баскетбол</span><span>Путешествия</span><span>Активный отдых</span></div>
    </div>
    <figure className={styles.portrait}>
      <img src={photo} alt="Артем на сапборде во время путешествия" width="1152" height="2048" />
    </figure>
  </section>;
}
