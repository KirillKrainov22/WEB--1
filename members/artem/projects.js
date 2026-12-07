const button = document.querySelector('#projects-refresh');
const status = document.querySelector('#projects-status');
const list = document.querySelector('#projects-list');
const url = 'https://api.github.com/users/Antei22/repos?sort=updated&per_page=100';

function createCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';
  const title = document.createElement('h3');
  title.textContent = project.name;
  const description = document.createElement('p');
  description.textContent = project.description || 'Описание пока не добавлено';
  const language = document.createElement('span');
  language.className = 'project-language';
  language.textContent = project.language || 'Язык не указан';
  const link = document.createElement('a');
  link.href = project.html_url;
  link.textContent = 'Открыть на GitHub ↗';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  card.append(title, description, language, link);
  return card;
}

async function loadProjects() {
  button.disabled = true;
  button.textContent = 'Обновить';
  list.replaceChildren();
  list.setAttribute('aria-busy', 'true');
  status.textContent = 'Загрузка…';
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(response.status === 403 || response.status === 429
      ? 'GitHub временно ограничил запросы. Попробуйте позже.'
      : 'Не удалось получить проекты с GitHub.');
    const projects = await response.json();
    if (!Array.isArray(projects)) throw new Error('GitHub вернул неожиданный ответ.');
    list.append(...projects.map(createCard));
    status.textContent = projects.length ? '' : 'Ничего не найдено';
  } catch (error) {
    status.textContent = error instanceof TypeError
      ? 'Не удалось загрузить проекты. Проверьте подключение к интернету.'
      : error instanceof Error ? error.message : 'Не удалось загрузить проекты.';
    button.textContent = 'Повторить';
  } finally {
    button.disabled = false;
    list.setAttribute('aria-busy', 'false');
  }
}
button.addEventListener('click', loadProjects);
loadProjects();
