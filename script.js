/* Mads Sommer / Creative Playground — vanilla JS, no build step required. */
const PROJECTS = {
  wearable: {
    index: '01', category: 'PHYSICAL COMPUTING / INTERACTION DESIGN',
    title: 'Soft Wearables', image: 'assets/wearable.svg',
    intro: 'Exploring how we can communicate through textiles, subtle gestures and haptic feedback instead of another screen.',
    tags: ['Interaction design', 'Textile prototyping', 'Physical computing', 'Haptics'],
    challenge: 'How might wearable technology make communication feel more natural and less disruptive? The project explored soft, body-worn interfaces that can receive input and deliver tactile feedback.',
    process: 'We experimented with conductive textiles, pressure inputs, wearable form factors and vibration. Our prototypes included a belt-and-vest communication concept and experiments with a magnetic, turn-taking armband.',
    outcome: 'A set of physical prototypes and design iterations that helped us investigate comfort, deliberate interactions, placement and tactile feedback.',
    note: 'University group project. Illustration is a placeholder — replace it with photos of your actual prototypes.',
  },
  eurovision: {
    index: '02', category: 'DATA VISUALIZATION / INTERACTIVE WEB',
    title: 'Eurovision Geography', image: 'assets/eurovision.svg',
    intro: 'Making decades of Eurovision voting relationships explorable through interactive maps and visual analysis.',
    tags: ['Data visualization', 'Interactive maps', 'Programming', 'Exploratory analysis'],
    challenge: 'Voting patterns are complex and unfold across countries, decades and voting systems. How can people discover relationships without getting lost in the data?',
    process: 'We worked with Eurovision voting data from 1956–2023, explored geographic patterns and designed interactions around overview first, details on demand. The project includes map-based exploration and filtering across time and vote types.',
    outcome: 'An interactive web visualization where people can explore geographic patterns in Eurovision voting.',
    note: 'University group project. The artwork shown here is illustrative, not a screenshot of the actual data.',
    link: 'https://antonjuhl.github.io/eurovision-geography/', linkLabel: 'OPEN LIVE PROJECT ↗',
  },
  water: {
    index: '03', category: 'SUSTAINABLE INTERACTION DESIGN / RESEARCH',
    title: 'Water Awareness in Nye', image: 'assets/water.svg',
    intro: 'Can a community make everyday water use more understandable without asking residents to constantly look at a dashboard?',
    tags: ['Sustainability', 'Design research', 'Systems thinking', 'Concept design'],
    challenge: 'Nye, near Aarhus, has a dual-water system. Everyday water use can feel invisible — particularly when sustainable infrastructure works quietly in the background.',
    process: 'Our work involved field research, conversations with stakeholders, user journeys, service blueprints and systems mapping. One explored concept was a shared, anonymous flower garden that visually responds to household water use.',
    outcome: 'A research-informed speculative design direction for more subtle, community-oriented feedback about water. The garden is a concept, not a deployed installation.',
    note: 'University project in a real-world context. The illustration is a concept visual, not a finished installation.',
  },

  mynewproject: {
  index: '04',
  category: 'INTERACTION DESIGN / PROTOTYPING',
  title: 'My New Project',
  image: 'assets/water.svg',

  intro: 'A short introduction to my project.',

  tags: ['Interaction design', 'Prototyping'],

  challenge: 'What problem was I trying to solve?',
  process: 'What did I design, build and test?',
  outcome: 'What was the result?',

  note: 'University project, 2026.',
  year: '2026',
},
eurovisionEXTRA: {
    index: '05', category: 'DATA VISUALIZATION / INTERACTIVE WEB',
    title: 'Eurovision Geography', image: 'assets/eurovision.svg',
    intro: 'Making decades of Eurovision voting relationships explorable through interactive maps and visual analysis.',
    tags: ['Data visualization', 'Interactive maps', 'Programming', 'Exploratory analysis'],
    challenge: 'Voting patterns are complex and unfold across countries, decades and voting systems. How can people discover relationships without getting lost in the data?',
    process: 'We worked with Eurovision voting data from 1956–2023, explored geographic patterns and designed interactions around overview first, details on demand. The project includes map-based exploration and filtering across time and vote types.',
    outcome: 'An interactive web visualization where people can explore geographic patterns in Eurovision voting.',
    note: 'University group project. The artwork shown here is illustrative, not a screenshot of the actual data.',
    link: 'https://antonjuhl.github.io/eurovision-geography/', linkLabel: 'OPEN LIVE PROJECT ↗',
  },
  // ADD ANOTHER PROJECT HERE (copy this example, delete the /* and */ markers):
  /*
  mynewproject: {
    index: '04',
    category: 'INTERACTION DESIGN / PROTOTYPING',
    title: 'My New Project',
    image: 'assets/my-project.jpg',
    intro: 'Two sentences explaining the idea.',
    tags: ['Interaction design', 'Prototyping'],
    challenge: 'What problem were you trying to solve?',
    process: 'What did you design, build or test?',
    outcome: 'What was the result?',
    note: 'University project, 2026.',
    year: '2026',
  },
  */
};

// Exactly the three hand-designed feature cards remain visible on the front page.
// Everything with index 04 and higher is generated automatically below them,
// in a collapsible archive, using the exact same pop-up window.
const additionalProjects = Object.entries(PROJECTS)
  .filter(([, project]) => Number(project.index) > 3)
  .sort((a, b) => Number(a[1].index) - Number(b[1].index));

const archiveToggle = document.getElementById('archiveToggle');
const archivePanel = document.getElementById('archivePanel');
const archiveGrid = document.getElementById('archiveGrid');

if (additionalProjects.length > 0) {
  archiveToggle.hidden = false;
  // Build extra cards from script.js; no need to edit index.html again.
  for (const [id, project] of additionalProjects) {
    const article = document.createElement('article');
    article.className = 'project project-archive';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-visual';
    button.dataset.project = id;
    button.setAttribute('aria-label', `Open ${project.title} case study`);
    const photo = document.createElement('img');
    photo.src = project.image;
    photo.alt = project.title;
    photo.loading = 'lazy';
    button.appendChild(photo);
    const stamp = document.createElement('span');
    stamp.className = 'project-stamp';
    stamp.textContent = 'MORE\nGOOD\nSTUFF';
    stamp.style.whiteSpace = 'pre-line';
    const arrow = document.createElement('span');
    arrow.className = 'project-visit';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    const number = document.createElement('span');
    number.className = 'visual-index';
    number.textContent = `[ ${project.index} ]`;
    button.append(stamp, arrow, number);

    const meta = document.createElement('div');
    meta.className = 'project-meta';
    const left = document.createElement('div');
    const kind = document.createElement('div');
    kind.className = 'project-kind';
    kind.textContent = project.category;
    const heading = document.createElement('h3');
    heading.textContent = project.title;
    const endMark = document.createElement('span');
    endMark.className = 'end-mark';
    endMark.textContent = ' ↗';
    heading.appendChild(endMark);
    left.append(kind, heading);
    const year = document.createElement('div');
    year.className = 'project-year';
    year.textContent = `${project.year || '2026'} / UNIVERSITY PROJECT`;
    meta.append(left, year);
    const blurb = document.createElement('p');
    blurb.className = 'project-blurb';
    blurb.textContent = project.intro;
    article.append(button, meta, blurb);
    archiveGrid.appendChild(article);
  }

  archiveToggle.textContent = `VIEW MORE PROJECTS (+${additionalProjects.length}) ↗`;
  archiveToggle.addEventListener('click', () => {
    const opening = archivePanel.hidden;
    archivePanel.hidden = !opening;
    archiveToggle.setAttribute('aria-expanded', String(opening));
    archiveToggle.textContent = opening
      ? 'HIDE EXTRA PROJECTS ↑'
      : `VIEW MORE PROJECTS (+${additionalProjects.length}) ↗`;
  });
}

const dialog = document.getElementById('caseDialog');
const body = document.getElementById('caseBody');
const closeButton = document.getElementById('closeDialog');
let opener = null;

document.addEventListener('click', event => {
    const openButton = event.target.closest('[data-project]');
    if (!openButton) return;
    const project = PROJECTS[openButton.dataset.project];
    if (!project) return;
    opener = openButton;
    body.innerHTML = `
      <div class="case-content">
        <div class="case-eyebrow">PROJECT ${project.index} / ${project.category}</div>
        <h2 id="caseTitle">${project.title}</h2>
        <p class="case-dek">${project.intro}</p>
        <img class="case-cover" src="${project.image}" alt="Illustration for ${project.title}" />
        <div class="case-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <div class="case-columns">
          <div><h3>01 / The question</h3><p>${project.challenge}</p></div>
          <div><h3>02 / The process</h3><p>${project.process}</p></div>
          <div><h3>03 / The outcome</h3><p>${project.outcome}</p></div>
          <div><h3>04 / The details</h3><p>${project.year || '2026'} · IT Product Development · Aarhus University. Project presented as part of my design and development work.</p></div>
        </div>
        ${project.link ? `<a class="case-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel}</a>` : ''}
        <div class="case-note">NOTE: ${project.note}</div>
      </div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
});
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus());

const paletteButton = document.getElementById('paletteButton');
const paletteStatus = document.getElementById('paletteStatus');
const vibeLabels = ['THE ORIGINAL MIX', 'SUNSET EXPERIMENT', 'PINK + GREEN MACHINE'];
paletteButton.addEventListener('click', () => {
  const root = document.documentElement;
  const next = (Number(root.dataset.vibe || 0) + 1) % vibeLabels.length;
  root.dataset.vibe = String(next);
  paletteStatus.textContent = `CURRENTLY: ${vibeLabels[next]}`;
});

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('is-visible'));
}

// Decorative stickers — intentionally draggable only with a pointer.
for (const sticker of document.querySelectorAll('[data-draggable]')) {
  let originX = 0, originY = 0, initialX = 0, initialY = 0, dragging = false;
  sticker.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    dragging = true;
    originX = event.clientX;
    originY = event.clientY;
    initialX = Number(sticker.dataset.x || 0);
    initialY = Number(sticker.dataset.y || 0);
    sticker.setPointerCapture(event.pointerId);
  });
  sticker.addEventListener('pointermove', event => {
    if (!dragging) return;
    const x = initialX + event.clientX - originX;
    const y = initialY + event.clientY - originY;
    // Keep the decoration near its original position rather than letting it disappear.
    const limitedX = Math.max(-165, Math.min(165, x));
    const limitedY = Math.max(-165, Math.min(165, y));
    sticker.dataset.x = String(limitedX);
    sticker.dataset.y = String(limitedY);
    sticker.style.setProperty('--drag-x', `${limitedX}px`);
    sticker.style.setProperty('--drag-y', `${limitedY}px`);
  });
  sticker.addEventListener('pointerup', () => { dragging = false; });
  sticker.addEventListener('pointercancel', () => { dragging = false; });
  sticker.addEventListener('lostpointercapture', () => { dragging = false; });
}

document.getElementById('currentYear').textContent = String(new Date().getFullYear());
