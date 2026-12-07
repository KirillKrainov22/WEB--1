import { useEffect, useState } from 'react';
import { fetchRepositories } from '../api/github';
import type { Repository } from '../types';
import ProjectCard from './ProjectCard';
import ui from '../App.module.css';
import styles from './Projects.module.css';

export default function Projects() {
  const [projects, setProjects] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setProjects([]);
    setLoading(true);
    setError('');

    async function loadProjects() {
      try {
        const repositories = await fetchRepositories(controller.signal);
        if (!controller.signal.aborted) setProjects(repositories);
      } catch (reason: unknown) {
        if (controller.signal.aborted) return;
        setError(reason instanceof TypeError
          ? 'Не удалось загрузить проекты. Проверьте подключение к интернету и попробуйте ещё раз.'
          : reason instanceof Error ? reason.message : 'Не удалось загрузить проекты. Попробуйте ещё раз.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadProjects();
    return () => controller.abort();
  }, [requestVersion]);

  const message = loading ? 'Загрузка…' : error || (projects.length ? `Загружено проектов: ${projects.length}` : 'Ничего не найдено');

  return <section className={ui.section} aria-labelledby="projects-title">
    <div className={styles.header}>
      <div><p className={ui.eyebrow}>Разработка</p><h2 id="projects-title">Мои проекты</h2></div>
      <button id="projects-refresh" className={`${ui.button} ${ui.secondary}`} type="button"
        aria-controls="projects-list" disabled={loading}
        onClick={() => { setLoading(true); setRequestVersion(value => value + 1); }}>
        {error && !loading ? 'Повторить' : 'Обновить'}
      </button>
    </div>
    <p id="projects-status" className={styles.status} role="status" aria-live="polite" aria-atomic="true">{message}</p>
    <div id="projects-list" className={styles.list} aria-busy={loading}>
      {!loading && !error && projects.map(project => <ProjectCard key={project.id} project={project} />)}
    </div>
  </section>;
}
