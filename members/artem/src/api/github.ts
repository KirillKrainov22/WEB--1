import type { Repository } from '../types';

export const repositoriesUrl = 'https://api.github.com/users/Antei22/repos?sort=updated&per_page=100';

function isRepository(value: unknown): value is Repository {
  if (typeof value !== 'object' || value === null) return false;
  const project = value as Record<string, unknown>;
  return typeof project.id === 'number'
    && typeof project.name === 'string'
    && (project.description === null || typeof project.description === 'string')
    && (project.language === null || typeof project.language === 'string')
    && typeof project.html_url === 'string';
}

export async function fetchRepositories(signal: AbortSignal): Promise<Repository[]> {
  const response = await fetch(repositoriesUrl, { signal });
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub временно ограничил запросы. Попробуйте позже.');
    }
    throw new Error('Не удалось загрузить проекты с GitHub. Попробуйте ещё раз.');
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isRepository)) {
    throw new Error('GitHub вернул неожиданный ответ. Попробуйте ещё раз.');
  }

  return data.filter(project => project.name.toLowerCase() !== 'metrica-frontend');
}
