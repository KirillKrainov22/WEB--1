import pharaoh from '../assets/pharaoh.jpg';
import scriptonite from '../assets/scriptonite.jpg';
import guf from '../assets/guf.jpg';
import fightClub from '../assets/fight-club.jpg';
import fastFurious from '../assets/fast-furious.jpg';
import casinoRoyale from '../assets/casino-royale.jpg';
import Basketball from './Basketball';
import ui from '../App.module.css';
import styles from './Favorites.module.css';

const albums = [
  { title: 'PHARAOH', image: pharaoh, alt: 'Обложка альбома PHARAOH' },
  { title: 'Скриптонит', image: scriptonite, alt: 'Обложка альбома Скриптонита' },
  { title: 'GUF', image: guf, alt: 'Обложка альбома GUF «Дома»' },
];
const movies = [
  { title: 'Бойцовский клуб', image: fightClub, alt: 'Постер фильма «Бойцовский клуб»' },
  { title: 'Форсаж', image: fastFurious, alt: 'Постер фильма «Форсаж»' },
  { title: 'Казино Рояль', image: casinoRoyale, alt: 'Постер фильма «Казино Рояль»' },
];

export default function Favorites() {
  return <section className={ui.section} aria-labelledby="favorites-title">
    <p className={ui.eyebrow}>То, что нравится</p>
    <h2 id="favorites-title">В свободное время</h2>
    <div className={styles.interest}>
      <h3>В наушниках</h3>
      <div className={`${styles.gallery} ${styles.albums}`}>
        {albums.map(item => <figure className={styles.media} key={item.title}>
          <img src={item.image} alt={item.alt} loading="lazy" /><figcaption>{item.title}</figcaption>
        </figure>)}
      </div>
    </div>
    <div className={styles.interest}>
      <h3>На экране</h3>
      <div className={`${styles.gallery} ${styles.posters}`}>
        {movies.map(item => <figure className={styles.media} key={item.title}>
          <img src={item.image} alt={item.alt} loading="lazy" /><figcaption>{item.title}</figcaption>
        </figure>)}
      </div>
    </div>
    <Basketball />
  </section>;
}
