import { useState } from 'react';
import basketball from '../assets/basketball.jpg';
import ui from '../App.module.css';
import styles from './Basketball.module.css';

export default function Basketball() {
  const [score, setScore] = useState(0);

  return <article className={styles.card}>
    <img className={styles.photo} src={basketball} alt="Баскетболист с мячом" loading="lazy" />
    <div className={styles.copy}>
      <p className={ui.eyebrow}>На площадке</p>
      <h3>Баскетбол — моя игра</h3>
      <p>Мой основной спорт и любимый способ провести время.</p>
      <button id="basket-button" className={ui.button} type="button" onClick={() => setScore(value => value + 1)}>
        Бросить мяч <span key={score} className={score > 0 ? styles.shot : undefined}>🏀</span>
      </button>
      <p id="basket-result" className={styles.result} aria-live="polite">{score > 0 ? '🏀 ' : ''}Попадания: {score}</p>
    </div>
  </article>;
}
