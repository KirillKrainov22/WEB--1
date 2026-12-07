const username = 'Antei22';
const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

const refreshButton = document.querySelector('#projects-refresh');
const status = document.querySelector('#projects-status');
const projectsList = document.querySelector('#projects-list');

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  const title = document.createElement('h3');
  title.textContent = project.name;

  const description = document.createElement('p');
  description.className = 'project-description';
  description.textContent = project.description || 'Описание пока не добавлено';

  const language = document.createElement('p');
  language.className = 'project-language';
  language.textContent = project.language || 'Язык не указан';

  const link = document.createElement('a');
  link.className = 'project-link';
  link.textContent = 'Открыть на GitHub ↗';
  link.href = project.html_url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `Открыть ${project.name} на GitHub (новая вкладка)`);

  card.append(title, description, language, link);
  return card;
}

async function loadProjects() {
  if (refreshButton.disabled) return;

  refreshButton.disabled = true;
  refreshButton.textContent = 'Обновить';
  projectsList.replaceChildren();
  projectsList.setAttribute('aria-busy', 'true');
  status.textContent = 'Загрузка…';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error('GitHub временно ограничил запросы. Попробуйте позже.');
      }
      throw new Error('Не удалось загрузить проекты с GitHub. Попробуйте ещё раз.');
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error('GitHub вернул неожиданный ответ. Попробуйте ещё раз.');
    }

    const projects = repositories.filter(project => project.name.toLowerCase() !== 'metrica-frontend');
    const cards = document.createDocumentFragment();
    for (const project of projects) {
      cards.append(createProjectCard(project));
    }
    projectsList.append(cards);
    status.textContent = projects.length ? `Загружено проектов: ${projects.length}` : 'Ничего не найдено';
  } catch (error) {
    status.textContent = error instanceof TypeError
      ? 'Не удалось загрузить проекты. Проверьте подключение к интернету и попробуйте ещё раз.'
      : error.message;
    refreshButton.textContent = 'Повторить';
  } finally {
    refreshButton.disabled = false;
    projectsList.setAttribute('aria-busy', 'false');
  }
}

refreshButton.addEventListener('click', loadProjects);
loadProjects();
