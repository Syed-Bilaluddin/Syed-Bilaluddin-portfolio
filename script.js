const projectGrid = document.getElementById('projectGrid');
const tabs = [...document.querySelectorAll('.tab')];

function visualMarkup(kind) {
  if (kind === 'data') {
    return `<div class="data-visual" aria-hidden="true"><i class="data-bar"></i><i class="data-bar"></i><i class="data-bar"></i><i class="data-bar"></i><i class="data-bar"></i></div>`;
  }
  return `<div class="visual-window" aria-hidden="true"><div class="visual-top"><i></i><i></i><i></i></div><div class="visual-lines"><div><span class="accent">GET</span> /api/data</div><div>status: <span class="accent">200 OK</span></div><div>response = requests.json()</div><div>✓ data received</div></div></div>`;
}

function projectCard(project) {
  const github = project.githubUrl
    ? `<a href="${project.githubUrl}" target="_blank" rel="noopener">GitHub ↗</a>`
    : `<span class="disabled-link">GitHub link to be added</span>`;
  const demo = project.demoUrl
    ? `<a href="${project.demoUrl}" target="_blank" rel="noopener">Live demo ↗</a>`
    : '';
  return `<article class="project-card">
    <div class="project-visual">${visualMarkup(project.visual)}</div>
    <div class="project-body">
      <div class="project-type">${project.type} · ${project.status.toUpperCase()}</div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tag-list">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      <div class="project-links">${github}${demo}</div>
    </div>
  </article>`;
}

function showProjects(filter = 'api') {
  const visible = filter === 'all' ? projects : projects.filter(project => project.category === filter);
  projectGrid.innerHTML = visible.map(projectCard).join('');
}

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  });
  showProjects(tab.dataset.filter);
}));

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
showProjects('api');
