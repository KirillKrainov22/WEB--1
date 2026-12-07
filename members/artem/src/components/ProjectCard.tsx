import type { Repository } from '../types';
import styles from './ProjectCard.module.css';

interface ProjectCardProps { project: Repository; }

export default function ProjectCard({ project }: ProjectCardProps) {
  return <article className={styles.card}>
    <h3>{project.name}</h3>
    <p className={styles.description}>{project.description || 'Описание пока не добавлено'}</p>
    <p className={styles.language}>{project.language || 'Язык не указан'}</p>
    <a className={styles.link} href={project.html_url} target="_blank" rel="noopener noreferrer"
      aria-label={`Открыть ${project.name} на GitHub (новая вкладка)`}>Открыть на GitHub ↗</a>
  </article>;
}
