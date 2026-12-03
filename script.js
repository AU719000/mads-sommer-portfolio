// INDHOLD TIL PORTFOLIOET
// Redigér værdierne mellem anførselstegn. Skriv almindelig tekst, uden HTML.
// Brug dobbelte anførselstegn, hvis teksten indeholder en apostrof.
// Læg nye billeder i assets-mappen, og skriv stien her, fx 'assets/mit-projekt.png'.

// FORSIDEN — navn, tekst og foto ved overskriften.
const site = {
  firstName: 'Mads',
  lastName: 'Sommer',
  location: 'Aarhus, Denmark',
  intro: 'IT Product Development student at Aarhus University. I work with physical prototypes, UX/UI and design research.',
  photo: 'assets/mads-tivoli.jpg', // Brug '' for at skjule fotoet.
  photoAlt: 'Mads in sunglasses and a pink shirt blowing soap bubbles at Tivoli',
  // ABOUT ME — bio, arbejdsform, frivilligt engagement og kontakt.
  // Siden genbruger fotoet ovenfor. Tomme kontaktfelter viser pladsholdere.
  about: 'I’m Mads, an IT Product Development student at Aarhus University. I like taking an idea from a rough sketch to something people can hold, try, and respond to.',
  aboutMaking: 'For my bachelor project, TeamaGotchi, I designed and built handheld devices that help study groups check in before working together. I made the casings, assembled the electronics, and helped shape how people use the devices. I enjoy working across physical prototypes, interfaces, and design research.',
  aboutCommunity: 'I’m involved in student life through IT tutoring, IT-camp for piger, SOFA, and Kapsejlads planning. I received the Årets Ildsjæl award at Frivillig Galla 2026 for my voluntary work.',
  email: 'madssomski@gmail.com',
  phone: '+4520164271', // Skriv fx et nummer inkl. landekode.
  linkedin: 'https://www.linkedin.com/in/madshsommer/',
  cv: '', // Skriv fx 'assets/cv.pdf', når filen ligger i assets/.
  description: 'Mads Sommer, IT Product Development student at Aarhus University. Selected work in physical computing, data visualization and design research.',
  favicon: '', // Valgfrit faneikon, fx 'assets/favicon.png'.
};

// PRIS — fremhæves over de frivillige roller.
const volunteerAward = {
  title: 'Årets Ildsjæl',
  category: 'Frivillig Galla 2026',
  intro: 'I was named Årets Ildsjæl at Frivillig Galla 2026 in recognition of my voluntary work. On this page, you can see some of the communities I volunteer with, from student tutoring and IT-camp for piger to SOFA and Kapsejlads planning.',
  image: 'assets/aarets-ildsjael-2026.jpg',
  imageAlt: 'Mads holding a bouquet at Frivillig Galla 2026',
};

// VOLUNTARY WORK — felterne her udfylder både kort og case.
// category vises som årstal/periode. summary står på kortet, intro i casevinduet.
// image er valgfrit. Uden image bruges det første foto fra gallery som forsidebillede.
// Læg billeder i assets/, og tilføj en linje per billede i gallery, fx:
// arrow er valgfri. viewBox beskriver billedformatet, og path tegner pilen oven på fotoet.
// { src: 'assets/it-camp-1.jpg', alt: 'Beskrivelse af billedet', caption: 'Valgfri billedtekst' },
const volunteerRoles = [
  {
    title: 'IT-camp for piger',
    category: '2026',
    summary: 'IT camp for girls',
    intro: 'I volunteered at IT-camp for piger in 2026.',
    gallery: [{ src: 'assets/itcamp.png', alt: 'IT camp team at Aarhus University. Mads is in the back row, just left of center.', caption: 'IT-camp for piger, 2026', arrow: { viewBox: '0 0 950 638', path: 'M252 113 Q294 117 322 165 M293 154 L322 165 L318 137' } },{ src: 'assets/itcamp2.png', alt: 'Four IT camp volunteers around a table. Mads is second from the left.', caption: 'The IT camp team', arrow: { viewBox: '0 0 950 855', path: 'M308 165 Q359 174 393 238 M362 222 L393 238 L391 203' } }],
  },
  {
    title: 'IT-Tutor',
    category: '2024–present',
    summary: 'Student tutoring',
    intro: 'I have volunteered as an IT-Tutor since 2024.',
    gallery: [{ src: 'assets/tutor.png', alt: 'Tutor group in pink shirts. Mads is near the middle of the back row.', caption: 'The IT tutor team', arrow: { viewBox: '0 0 950 639', path: 'M413 130 Q467 145 487 198 M457 182 L487 198 L484 165' } }],

  },
  {
    title: 'SOFA',
    category: '2025–present',
    summary: 'Social events for IT Product Development',
    intro: 'I have been part of SOFA, the social events association for IT Product Development, since 2025.',
    gallery: [{ src: 'assets/sofa.png', alt: 'SOFA group at the gala. Mads is standing on the far right.', caption: 'SOFA at the gala', arrow: { viewBox: '0 0 950 936', path: 'M880 172 Q873 194 834 231 M843 201 L834 231 L863 223' } }],
  },
  {
    title: 'KapselKOOR',
    category: '2026–2027',
    summary: 'Kapsejlads planning',
    intro: 'I am part of the team planning Kapsejlads for 2026–2027.',
    gallery: [{ src: 'assets/kapsel.png', alt: 'Beskrivelse af billedet', caption: 'Valgfri billedtekst' }],
  },
];

// PROJEKTER — hvert objekt mellem { og } er ét kort og dets case.
// Kopiér et helt objekt inkl. kommaet efter }, og sæt det ind i den ønskede liste.
// Rækkefølgen her er rækkefølgen på siden. Flyt et objekt mellem listerne for at flytte kortet.
//
// title         Projektnavnet på kortet og i casevinduet.
// category      Kategori i casen. Brug cardCategory til en kortere kategori på kortet (valgfrit).
// summary       Den korte beskrivelse på kortet.
// image         Billedsti til både kort og case. Brug '' for at vise pladsholderen.
// imageAlt      Kort beskrivelse af billedet til skærmlæsere.
// gallery       Ekstra billeder i casen. Indsæt fx dette lige under imageAlt:
//               gallery: [
//                 { src: 'assets/prototype.jpg', alt: 'Prototype set fra siden', caption: 'Første prototype' },
//                 { src: 'assets/skitse.png', alt: 'Skitse med tre forslag' },
//               ],
//               Læg én linje ind per billede i den rækkefølge, du vil vise dem.
//               caption er valgfri. Forsidebilledet vises automatisk først i casen.
// intro         Indledning i casevinduet.
// challenge     Hvad var udfordringen?
// process       Hvad gjorde du, og hvordan?
// outcome       Hvad blev resultatet?
// note          Ekstra kontekst eller kreditering. Brug '' for at skjule noten.
// link          Valgfri adresse til projektet. Tilføj linkLabel for at ændre linkteksten.

// CURRENT WORK — igangværende projekter.
const currentProjects = [
  {
    cardCategory: 'Creating Wearables',
    summary: 'Textile prototypes that use touch and vibration to communicate.',
    imageAlt: 'Illustration of a textile armband with touch controls',
    category: 'Physical computing / Interaction design',
    title: 'Soft Wearables',
    image: 'assets/wearable.png',
    gallery: [
  {
    src: 'assets/bachelor.png',
    alt: 'Prototypen set fra siden',
    caption: 'Første fungerende prototype',
  },
  {
    src: 'assets/mirror.png',
    alt: 'Tre tidlige skitser',
  },
],
    intro: 'Exploring how we can communicate through textiles, subtle gestures and haptic feedback instead of another screen.',
    challenge: 'How might wearable technology make communication feel more natural and less disruptive? The project explored soft, body-worn interfaces that can receive input and deliver tactile feedback.',
    process: 'We experimented with conductive textiles, pressure inputs, wearable form factors and vibration. Our prototypes included a belt-and-vest communication concept and experiments with a magnetic, turn-taking armband.',
    outcome: 'A set of physical prototypes and design iterations that helped us investigate comfort, deliberate interactions, placement and tactile feedback.',
    note: 'University group project. The image is a concept illustration.',
  },
  {
    cardCategory: 'Data visualization',
    summary: 'Interactive maps of Eurovision voting patterns from 1956 to 2023.',
    imageAlt: 'Illustrated network of Eurovision voting relationships',
    category: 'Data visualization / Interactive web',
    title: 'Eurovision Geography',
    image: 'assets/eurovision.png',
    intro: 'Making decades of Eurovision voting relationships explorable through interactive maps and visual analysis.',
    challenge: 'Voting patterns are complex and unfold across countries, decades and voting systems. How can people discover relationships without getting lost in the data?',
    process: 'We worked with Eurovision voting data from 1956–2023, explored geographic patterns and designed interactions around overview first, details on demand. The project includes map-based exploration and filtering across time and vote types.',
    outcome: 'An interactive web visualization where people can explore geographic patterns in Eurovision voting.',
    note: 'University group project. The image is an illustration of voting relationships.',
    link: 'https://mikkelflassen.github.io/DataViz/index.html', linkLabel: 'Open live project ↗',
  },
  {
    cardCategory: 'Sustainable Interaction Design',
    summary: 'A shared garden concept that makes household water use visible.',
    imageAlt: 'Illustration of the shared garden concept',
    category: 'Sustainable design / Research',
    title: 'Water Awareness in Nye, Aarhus',
    image: 'assets/water.svg',
    intro: 'Can a community make everyday water use more understandable without asking residents to constantly look at a dashboard?',
    challenge: 'Nye, near Aarhus, has a dual-water system. Everyday water use can feel invisible — particularly when sustainable infrastructure works quietly in the background.',
    process: 'Our work involved field research, conversations with stakeholders, user journeys, service blueprints and systems mapping. One explored concept was a shared, anonymous flower garden that visually responds to household water use.',
    outcome: 'A research-informed speculative design direction for more subtle, community-oriented feedback about water. The garden is a concept, not a deployed installation.',
    note: 'University project. The illustration shows the garden concept.',
  },
];

// PREVIOUS WORK — dine tidligere projekter.
const previousProjects = [
  {
    category: 'Bachelor project / Physical computing and interaction design',
    cardCategory: 'Bachelor project',
    summary: 'A handheld check-in system that helps university study groups talk about workload and how they are working together.',
    title: 'TeamaGotchi',
    image: 'assets/bachelor.png',
    imageAlt: 'TeamaGotchi bachelor project preview',
    gallery: [
      {
        src: 'assets/teamagotchi-handheld.jpg',
        alt: 'Disassembled pink handheld with a rotary encoder, OLED screen, battery and ESP32 board',
        caption: 'Inside a handheld check-in device. Figure 9 from the report.',
      },
      {
        src: 'assets/teamagotchi-docking.jpg',
        alt: 'Two people placing their handheld devices in the shared dock beneath a tablet',
        caption: 'The shared hub waits until all three devices are docked. Figure 11 from the report.',
      },
      {
        src: 'assets/teamagotchi-fabrication.jpg',
        alt: 'Early mock-ups, 3D-printed parts and the assembled TeamaGotchi prototype',
        caption: 'From early mock-ups to the assembled prototype. Figure 15 from the report.',
      },
    ],
    link: 'assets/bachelor-teamagotchi.pdf',
    linkLabel: 'Read the full report (PDF) ↗',
    intro: 'TeamaGotchi gives university study groups a moment to check in before they start working. Each person answers three questions privately on a handheld device. Once everyone docks their device, a shared screen shows combined feedback for the group to discuss.',
    challenge: 'Uneven workload and unclear expectations can be hard to bring up in a study group. We wanted to give students a way to raise those issues together while keeping individual responses hidden.',
    process: 'A student survey informed the design. I designed and fabricated the handheld devices, assembled the electronics, and helped shape the interaction on the devices. As a team, we built a working system with ESP32 handhelds, RFID docking detection, a Flask backend and a tablet interface. We compared ordinary group work, verbal check-ins and TeamaGotchi check-ins with six study groups.',
    outcome: 'In the study, 16 of 18 participants agreed that the device made it easier to start a conversation about the group. The shared feedback gave them something concrete to discuss. The study also showed where to improve the prototype: explain why everyone needs to dock their device and make the hub feedback easier to read.',
    note: 'Bachelor project, Aarhus University, 2026. Developed with Anton Emil Juhl and Lea Marie Nielsen.',
  },
  {
    category: 'Shape-Changing Objects and Spaces',
    summary: '',
    title: 'Shape-Changing Mirror',
    image: 'assets/mirror.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
  {
    category: 'Multimodal Interaction',
    summary: '',
    title: 'Multimodal Icebreaker for LEGO',
    image: 'assets/lego.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
  {
    category: 'Design som Produkter, Services, Systemer og Oplevelser',
    summary: '',
    title: 'Designing a Hair Dryer for Different Time Periods',
    image: 'assets/designas.png',
    link: 'assets/design-as.pdf',
    linkLabel: 'Open project PDF ↗',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
   {
    category: 'Experimentel Systemudvikling',
    summary: '',
    title: 'Designing an App for Vinstuen, Aarhus',
    image: 'assets/vinstuen.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
   {
    category: 'Physical Computing',
    summary: '',
    title: 'Designing and Building a Toy',
    image: 'assets/codebreaker.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
    {
    category: 'IT Produktdesignprojekt',
    summary: '',
    title: 'GlazeMate - a Glazing Organizing System',
    image: 'assets/glaze.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
    {
    category: 'Grundlæggende IT-produktdesign',
    summary: '',
    title: 'Study Lamp for LynFabrikken',
    image: 'assets/lampe.png',
    intro: 'Add a short project introduction here.',
    challenge: 'What did you set out to solve?',
    process: 'How did you approach the project?',
    outcome: 'What did you make or learn?',
    note: '',
  },
];

// VISNING OG INTERAKTION — koden herunder genbruger ét layout til alle projekter.
const fullName = `${site.firstName} ${site.lastName}`;
const page = document.body.dataset.page;
const pageTitle = { work: 'Portfolio', about: 'About', volunteer: 'Voluntary Work' };
document.title = `${fullName} — ${pageTitle[page]}`;
document.querySelector('meta[name="description"]').content =
  page === 'about' ? site.about : page === 'volunteer' ? `Volunteer work by ${fullName}` : site.description;
document.getElementById('location').textContent = site.location;
document.getElementById('copyright').textContent = `© ${new Date().getFullYear()} ${fullName}`;

if (page === 'work') {
  document.getElementById('name').prepend(`${site.firstName} `);
  document.getElementById('last-name').textContent = site.lastName;
  document.getElementById('intro-text').textContent = site.intro;

  if (site.photo) {
    const figure = document.getElementById('intro-photo');
    const photo = document.createElement('img');
    photo.src = site.photo;
    photo.alt = site.photoAlt;
    figure.append(photo);
    figure.hidden = false;
  }
}

if (page === 'about') {
  document.getElementById('about-text').textContent = site.about;
  document.getElementById('about-making').textContent = site.aboutMaking;
  document.getElementById('about-community').textContent = site.aboutCommunity;
  if (site.photo) {
    const figure = document.getElementById('about-photo');
    const photo = document.createElement('img');
    photo.src = site.photo;
    photo.alt = site.photoAlt;
    figure.append(photo);
    figure.hidden = false;
  }

  const contacts = document.getElementById('contact-links');
  const contactLinks = [
    { title: 'Email', label: site.email, href: site.email && `mailto:${site.email}`, placeholder: 'name@example.com' },
    { title: 'Phone', label: site.phone, href: site.phone && `tel:${site.phone.replaceAll(' ', '')}`, placeholder: '+45 12 34 56 78' },
    { title: 'LinkedIn', label: 'View profile ↗', href: site.linkedin, placeholder: 'Profile link coming soon' },
    { title: 'CV', label: 'Read my CV ↗', href: site.cv, placeholder: 'CV coming soon' },
  ];

  for (const contact of contactLinks) {
    const item = document.createElement('div');
    const title = document.createElement('dt');
    title.textContent = contact.title;
    const value = document.createElement('dd');
    if (contact.href) {
      const link = document.createElement('a');
      link.href = contact.href;
      link.textContent = contact.label;
      value.append(link);
    } else {
      value.textContent = contact.placeholder;
    }
    item.append(title, value);
    contacts.append(item);
  }
}

if (site.favicon) {
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.href = site.favicon;
  document.head.append(icon);
}

const placeholderImage = 'assets/project-placeholder.svg';
// Work og Voluntary Work deler kortskabelon og casevindue.
if (page === 'work' || page === 'volunteer') {
  document.body.insertAdjacentHTML('beforeend', `
  <template id="project-card">
    <article class="project">
      <img class="project-image" alt="">
      <p class="project-type"></p>
      <div class="project-copy">
        <h3><button type="button" aria-haspopup="dialog"><span aria-hidden="true">↗</span></button></h3>
        <p></p>
      </div>
    </article>
  </template>

  <dialog class="case-dialog" id="caseDialog" aria-labelledby="caseTitle">
    <div class="dialog-head">
      <button type="button" id="closeDialog" autofocus>Close <span aria-hidden="true">×</span></button>
    </div>
    <div id="caseBody"></div>
  </dialog>`);
}

const cardTemplate = document.getElementById('project-card');
const dialog = document.getElementById('caseDialog');
const caseBody = document.getElementById('caseBody');
const closeButton = document.getElementById('closeDialog');
let opener = null;

function setProjectImage(image, project) {
  const firstPhoto = project.gallery?.[0];
  image.src = project.image || firstPhoto?.src || placeholderImage;
  image.alt = (project.image ? project.imageAlt : firstPhoto?.alt) || '';
}

function annotatePhoto(image, arrow, fit) {
  const wrapper = document.createElement('div');
  wrapper.className = 'annotated-photo';
  const ns = 'http://www.w3.org/2000/svg';
  const overlay = document.createElementNS(ns, 'svg');
  overlay.setAttribute('viewBox', arrow.viewBox);
  overlay.setAttribute('preserveAspectRatio', `xMidYMid ${fit}`);
  overlay.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', arrow.path);
  path.setAttribute('vector-effect', 'non-scaling-stroke');
  overlay.append(path);
  image.replaceWith(wrapper);
  wrapper.append(image, overlay);
}

function renderProjects(projects, grid) {
  for (const project of projects) {
    const card = cardTemplate.content.cloneNode(true);
    const image = card.querySelector('img');
    setProjectImage(image, project);
    const coverArrow = !project.image && project.gallery?.[0]?.arrow;
    if (coverArrow) annotatePhoto(image, coverArrow, 'slice');
    card.querySelector('.project-type').textContent = project.cardCategory || project.category;
    card.querySelector('.project-copy p').textContent = project.summary;

    const button = card.querySelector('button');
    button.prepend(`${project.title} `);
    button.addEventListener('click', () => openProject(project, button));
    grid.append(card);
  }
}

// Galleriet laves først, når casen åbnes. Forsidebilledet er første polaroid.
function renderGallery(gallery, project) {
  const photos = [...(project.gallery || [])];
  if (project.image || !photos.length) {
    photos.unshift({ src: project.image || placeholderImage, alt: project.imageAlt });
  }

  for (const [index, photo] of photos.entries()) {
    const frame = document.createElement('figure');
    frame.className = 'case-polaroid';

    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt || '';
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    frame.append(image);
    if (photo.arrow) annotatePhoto(image, photo.arrow, 'meet');

    if (photo.caption) {
      const caption = document.createElement('figcaption');
      caption.textContent = photo.caption;
      frame.append(caption);
    }

    gallery.append(frame);
  }
}

function openProject(project, button) {
  opener = button;
  caseBody.innerHTML = `
    <div class="case-content">
      <div class="case-eyebrow"></div>
      <h2 id="caseTitle"></h2>
      <p class="case-intro"></p>
      <div class="case-gallery"></div>
      ${page === 'work' ? `<div class="case-columns">
        <div><h3>Challenge</h3><p class="case-challenge"></p></div>
        <div><h3>Process</h3><p class="case-process"></p></div>
        <div><h3>Outcome</h3><p class="case-outcome"></p></div>
      </div>` : ''}
    </div>`;

  const content = caseBody.querySelector('.case-content');
  content.querySelector('.case-eyebrow').textContent = project.category;
  content.querySelector('#caseTitle').textContent = project.title;
  content.querySelector('.case-intro').textContent = project.intro;
  renderGallery(content.querySelector('.case-gallery'), project);
  if (page === 'work') {
    content.querySelector('.case-challenge').textContent = project.challenge;
    content.querySelector('.case-process').textContent = project.process;
    content.querySelector('.case-outcome').textContent = project.outcome;
  }

  if (project.link) {
    const link = document.createElement('a');
    link.className = 'case-link';
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = project.linkLabel || 'Open live project ↗';
    content.append(link);
  }

  if (project.note) {
    const note = document.createElement('p');
    note.className = 'case-note';
    note.textContent = project.note;
    content.append(note);
  }

  dialog.showModal();
  dialog.scrollTop = 0;
}

if (page === 'work') {
  renderProjects(currentProjects, document.getElementById('current-projects'));
  renderProjects(previousProjects, document.getElementById('previous-projects'));
} else if (page === 'volunteer') {
  const awardButton = document.getElementById('award-title');
  awardButton.textContent = volunteerAward.title;
  awardButton.addEventListener('click', () => openProject(volunteerAward, awardButton));
  document.getElementById('award-event').textContent = volunteerAward.category;
  const awardImage = document.getElementById('award-image');
  awardImage.src = volunteerAward.image;
  awardImage.alt = volunteerAward.imageAlt;
  renderProjects(volunteerRoles, document.getElementById('volunteer-roles'));
}

if (dialog) {
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus());
}
