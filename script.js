// INDHOLD TIL PORTFOLIOET
// Redigér værdierne mellem anførselstegn. Skriv almindelig tekst, uden HTML.
// Brug dobbelte anførselstegn, hvis teksten indeholder en apostrof.
// Læg nye billeder i assets-mappen, og skriv stien her, fx 'assets/projects/mit-projekt/cover.webp'.

// FORSIDEN — navn, tekst og foto ved overskriften.
const site = {
  firstName: 'Mads',
  lastName: 'Sommer',
  location: 'Aarhus, Denmark',
  intro: 'IT Product Development student at Aarhus University. I work with physical prototypes, UX/UI and design research.',
  photo: 'assets/site/mads-tivoli.jpg', // Brug '' for at skjule fotoet.
  photoAlt: 'Mads in sunglasses and a pink shirt blowing soap bubbles at Tivoli',
  // ABOUT ME — bio, arbejdsform, frivilligt engagement og kontakt.
  // About Me viser forsidefotoet og dette ekstra foto. Brug '' for at skjule det ekstra.
  aboutPhoto: 'assets/site/mads-doorway.jpg',
  aboutPhotoAlt: 'Mads in a pink striped shirt standing in a doorway',
  // Tomme kontaktfelter viser pladsholdere.
  about: 'I’m Mads, an IT Product Development student at Aarhus University. I like taking an idea from a rough sketch to something people can hold, try, and respond to.',
  aboutMaking: 'For my bachelor project, TeamaGotchi, I designed and built handheld devices that help study groups check in before working together. I made the casings, assembled the electronics, and helped shape how people use the devices. Across my group projects, my role often centers on building the prototype so we have something concrete to try together.',
  aboutCommunity: 'I’m involved in student life through IT tutoring, IT-camp for piger, SOFA, and Kapsejlads planning. I received the Årets Ildsjæl award at Frivillig Galla 2026 for my voluntary work.',
  email: 'madssomski@gmail.com',
  phone: '+4520164271', // Skriv fx et nummer inkl. landekode.
  linkedin: 'https://www.linkedin.com/in/madshsommer/',
  cv: '', // Skriv fx 'assets/site/cv.pdf', når filen ligger i assets/.
  description: 'Mads Sommer, IT Product Development student at Aarhus University. Selected work in physical computing, data visualization and design research.',
  favicon: '', // Valgfrit faneikon, fx 'assets/site/favicon.png'.
};

// PRIS — fremhæves over de frivillige roller.
const volunteerAward = {
  title: 'Årets Ildsjæl',
  category: 'Frivillig Galla 2026',
  intro: 'I was named Årets Ildsjæl at Frivillig Galla 2026 in recognition of my voluntary work. On this page, you can see some of the communities I volunteer with, from student tutoring and IT-camp for piger to SOFA and Kapsejlads planning.',
  image: 'assets/volunteer/aarets-ildsjael/cover.jpg',
  imageCaption: 'Frivillig Galla 2026.',
  imageAlt: 'Mads holding a bouquet at Frivillig Galla 2026',
};

// VOLUNTARY WORK — felterne her udfylder både kort og case.
// category vises som årstal/periode. summary står på kortet, intro i casevinduet.
// image er valgfrit. Uden image bruges det første foto fra gallery som forsidebillede.
// Læg billeder i den relevante mappe under assets/volunteer/, og tilføj en linje per billede i gallery, fx:
// arrow er valgfri. viewBox beskriver billedformatet, og path tegner pilen oven på fotoet.
// { src: 'assets/volunteer/it-camp/it-camp-1.jpg', alt: 'Beskrivelse af billedet', caption: 'Valgfri billedtekst' },
const volunteerRoles = [
  {
    title: 'IT-camp for piger',
    category: '2026',
    summary: 'Branding, print and merchandise',
    intro: 'I was responsible for the visual identity for IT-camp for piger in 2026. I designed the posters and brochure, then carried the same look through to T-shirts, tote bags, keyrings and stickers.',
    gallery: [
      { src: 'assets/volunteer/it-camp/itcamp.webp', alt: 'IT camp team at Aarhus University. Mads is in the back row, just left of center.', caption: 'IT-camp for piger, 2026', arrow: { viewBox: '0 0 950 638', path: 'M252 113 Q294 117 322 165 M293 154 L322 165 L318 137' } },
      { src: 'assets/volunteer/it-camp/itcamp2.webp', alt: 'Four IT camp volunteers around a table. Mads is second from the left.', caption: 'The IT camp team', arrow: { viewBox: '0 0 950 855', path: 'M308 165 Q359 174 393 238 M362 222 L393 238 L391 203' } },
      { src: 'assets/volunteer/it-camp/itcamp-poster.webp', alt: 'Olive and pink IT-Camp poster with retro computer illustrations', caption: 'The poster I designed for the 2026 camp.' },
      { src: 'assets/volunteer/it-camp/itcamp-keyrings.webp', alt: 'Pink carabiner with colorful acrylic IT-Camp charms', caption: 'Keyrings from the camp merchandise.' },
      { src: 'assets/volunteer/it-camp/itcamp-stickers.webp', alt: 'Printed IT-Camp stickers with retro computer motifs', caption: 'Printed stickers using the camp’s visual identity.' },
    ],
  },
  {
    title: 'IT-Tutor',
    category: 'Since 2024',
    summary: 'Student tutoring',
    intro: 'I have volunteered as an IT-Tutor since 2024.',
    gallery: [{ src: 'assets/volunteer/it-tutor/tutor.webp', alt: 'Tutor group in pink shirts. Mads is near the middle of the back row.', caption: 'The IT tutor team', arrow: { viewBox: '0 0 950 639', path: 'M413 130 Q467 145 487 198 M457 182 L487 198 L484 165' } }],

  },
  {
    title: 'SOFA',
    category: 'Since 2025',
    summary: 'Website and information screen',
    intro: 'I look after the website for SOFA, the social and academic association for IT Product Development students. I built the association’s new website in Danish and English, keep it up to date and build pages for the programme’s information screen.',
    gallery: [{ src: 'assets/volunteer/sofa/sofa.webp', alt: 'SOFA group at the gala. Mads is standing on the far right.', caption: 'SOFA at the gala', arrow: { viewBox: '0 0 950 936', path: 'M880 172 Q873 194 834 231 M843 201 L834 231 L863 223' } }],
    link: 'https://sofa-it.dk/',
    linkLabel: 'Visit the SOFA website ↗',
  },
  {
    title: 'KapselKOOR',
    category: '2026 to 2027',
    summary: 'PR for Kapsejlads',
    intro: 'I’m on the KapselKOOR PR team for 2026 to 2027. My work is still getting started, with most of the promotion and social media work planned for spring 2027.',
    gallery: [{ src: 'assets/volunteer/kapselkoor/kapsel.webp', alt: 'Person wearing a KapselKOOR crew shirt', caption: 'KapselKOOR at Kapsejlads.' }],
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
// imageCaption  Tekst under forsidebilledet, når man åbner casen.
// imageFit      Sæt til 'contain' for at vise hele forsidebilledet uden beskæring.
// gallery       Ekstra billeder i casen. Indsæt fx dette lige under imageAlt:
//               gallery: [
//                 { src: 'assets/projects/mit-projekt/prototype.jpg', alt: 'Prototype set fra siden', caption: 'Første prototype' },
//                 { src: 'assets/projects/mit-projekt/skitse.png', alt: 'Skitse med tre forslag' },
//               ],
//               Læg én linje ind per billede i den rækkefølge, du vil vise dem.
//               caption er valgfri. Forsidebilledet vises automatisk først i casen.
// videos        Valgfri liste med videoer. Læg MP4-filerne i projektets mappe og skriv fx:
//               videos: [
//                 { src: 'assets/projects/mit-projekt/demo.mp4', title: 'Prototype demo', caption: 'A quick walkthrough.' },
//               ],
//               Du kan også angive poster: 'assets/projects/mit-projekt/demo.jpg' og captions: 'assets/projects/mit-projekt/demo.vtt'.
//               captionsLang styrer sproget for undertekster. Standard er 'en'.
//               Brug portrait: true til videoer optaget på højkant.
//               Brug withSound: true, hvis videoen skal starte med lyd.
//               Upload en lydløs eksport, hvis videoen ikke skal kunne afspille lyd.
// intro         Indledning i casevinduet.
// challenge     Hvad var udfordringen?
// process       Hvad gjorde du, og hvordan?
// outcome       Hvad blev resultatet?
// note          Ekstra kontekst eller kreditering. Brug '' for at skjule noten.
// link          Valgfri adresse til projektet. Tilføj linkLabel for at ændre linkteksten.

// CURRENT WORK — igangværende projekter.
const currentProjects = [
  {
    title: 'SOFA 2.0',
    category: 'Web development',
    summary: 'A bilingual website for SOFA, the student association for IT Product Development.',
    image: 'assets/projects/sofa-website/cover.webp',
    imageAlt: 'SOFA homepage with a purple navigation bar, an introduction and the association logo',
    imageCaption: 'The homepage introduces SOFA and links to the main sections of the site.',
    gallery: [
      { src: 'assets/projects/sofa-website/merchandise.webp', alt: 'SOFA merchandise page with information about ordering shirts', caption: 'The merchandise page explains how to order a shirt and where to find updates.' },
    ],
    intro: 'As SOFA’s web lead, I built a new website for the students who use the association and the volunteers who run it.',
    challenge: 'The site needed to serve people looking for different things, from finding an event to contacting the board or ordering a shirt.',
    process: 'I built a homepage that introduces the association and gave events, merchandise and contact information their own pages in the main menu.',
    outcome: 'The site is live at sofa-it.dk. Students can browse events, contact details and the association’s statutes in Danish or English, and the site remembers their language choice.',
    link: 'https://sofa-it.dk/',
    linkLabel: 'Visit the SOFA website ↗',
  },
  {
    cardCategory: 'Creating Wearables',
    summary: "Three connected leather wristbands for taking turns and reacting without interrupting a conversation.",
    imageAlt: "YourTurn wristbands worn during a group conversation",
    category: 'Physical computing / Interaction design',
    title: "Soft Wearables: YourTurn",
    image: 'assets/projects/yourturn/cover.webp',
    imageCaption: 'Trying the YourTurn wristbands in a group conversation.',
    gallery: [
      { src: 'assets/projects/yourturn/yourturn-pointer.jpg', alt: "A wearer adjusting the leather pointer on a wristband", caption: "The movable pointer snaps into different positions to select a signal." },
      { src: 'assets/projects/yourturn/yourturn-leather.jpg', alt: "Cut leather pieces and wristband shells on a work surface", caption: "We tried different ways to cut, layer and fasten the leather." },
      { src: 'assets/projects/yourturn/yourturn-electronics.webp', alt: "ESP32, battery, vibration motor, buttons and charging module laid out on a cutting mat", caption: "The electronics inside each wristband." },
    ],
    intro: "YourTurn is a set of three wirelessly connected leather wristbands. Wearers can ask for a turn, signal agreement or disagreement, or request a break. The wristbands pass these signals through vibration.",
    challenge: "In a group conversation, asking to speak or reacting can interrupt the person talking. We wanted to see whether a tactile interface could make those intentions easier to share without drawing attention to a screen.",
    process: "We tried early interactions on our own bodies and explored how to cut and layer leather. I helped turn those material tests into three working wristbands with ESP32 boards. A movable leather pointer snaps into different positions, while buttons beneath the leather register agreement and disagreement. We tried the bands in two of our own meetings and ran a guided session with one external participant.",
    outcome: "People could feel the vibrations, but several patterns were difficult to tell apart while talking. Our familiarity with the devices had made them seem more intuitive than they were. The tests also showed that layering the leather around the electronics made some parts of the bands stiffer than we expected.",
    note: "University group project with Mikkel Lassen and Anton Emil Juhl.",
  },
  {
    cardCategory: 'Data visualization',
    summary: 'Interactive maps of Eurovision voting patterns from 1956 to 2023.',
    imageAlt: 'Illustrated network of Eurovision voting relationships',
    category: 'Data visualization / Interactive web',
    title: 'Eurovision Geography',
    image: 'assets/projects/eurovision/cover.webp',
    imageCaption: 'The interactive map shows how Eurovision voting varies across countries.',
    gallery: [
      { src: 'assets/projects/eurovision/eurovision-voting-blocs.webp', alt: 'Voting matrix with outlined clusters and a map of the voting blocs', caption: 'Voting blocs: the matrix groups countries that tend to give one another higher scores.' },
      { src: 'assets/projects/eurovision/eurovision-bloc-points.webp', alt: 'Grouped bar chart comparing extra points awarded within voting blocs', caption: 'Points within blocs: the bars compare how much extra support countries give their own bloc under different voting systems.' },
      { src: 'assets/projects/eurovision/eurovision-jury-televote.webp', alt: 'Scatter plot comparing jury and televote scores, with Sweden selected', caption: 'Jury versus televote: the diagonal marks equal scores from the two voting groups.' },
    ],
    intro: 'Making decades of Eurovision voting relationships explorable through interactive maps and visual analysis.',
    challenge: 'Voting patterns are complex and unfold across countries, decades and voting systems. How can people discover relationships without getting lost in the data?',
    process: 'We worked with Eurovision voting data from 1956 to 2023, explored geographic patterns and designed interactions around overview first, details on demand. The project includes map-based exploration and filtering across time and vote types.',
    outcome: 'An interactive web visualization where people can explore geographic patterns in Eurovision voting.',
    note: 'University group project. The image is an illustration of voting relationships.',
    link: 'https://mikkelflassen.github.io/DataViz/index.html', linkLabel: 'Open live project ↗',
  },
  {
    cardCategory: 'Sustainable Interaction Design',
    summary: 'A shape-changing display and app that show how a household in Nye uses its two water supplies.',
    imageAlt: 'Concept sketch of blue and lilac accordion forms rising to different heights on a shared base',
    category: 'Sustainable design / Research',
    title: 'Water Portrait: Water Awareness in Nye',
    image: 'assets/projects/water-portrait/cover.webp',
    imageCaption: 'The blue form shows drinking water use and the lilac form shows secondary water use. Both rise on the same scale as litres add up during the week.',
    gallery: [
      { src: 'assets/projects/water-portrait/water-portrait-nye.webp', alt: 'Homes in Nye beside a pond surrounded by greenery', caption: 'Nye, Aarhus, the neighbourhood the project was designed for.' },
      { src: 'assets/projects/water-portrait/water-portrait-mechanism.webp', alt: 'Sketch of a scissor lift under a folding surface', caption: 'An early sketch of a possible mechanism for raising each form.' },
      { src: 'assets/projects/water-portrait/water-portrait-overview.webp', alt: 'App overview showing example water readings and the two display forms', caption: 'The app overview shows exact litres for both supplies using example readings.' },
      { src: 'assets/projects/water-portrait/water-portrait-history.webp', alt: 'App history view with a bar chart of water use', caption: 'The history view lets residents compare their use with an earlier week.' },
      { src: 'assets/projects/water-portrait/water-portrait-goal.webp', alt: 'App screen for setting an optional weekly water goal', caption: 'Households can set an optional goal for their combined weekly use.' },
    ],
    intro: 'Water Portrait pairs a physical display with a companion app. Two folded forms rise as the household uses water and reset at the start of each week. The display gives a quick comparison, while the app shows exact litres, past readings and an optional goal.',
    challenge: 'In Nye, treated rainwater and surface water are supplied separately for toilets and laundry. Residents can use both supplies without changing their routines, so the difference is easy to miss. I wanted people to be able to check their water use when it mattered to them.',
    process: 'I visited Nye, spoke informally with residents and mapped how household routines connect to the water service. Those conversations helped me decide what the display should show at a glance and what belonged in the app. I sketched a possible lifting mechanism and prototyped the app views with example readings.',
    outcome: 'The project produced a display concept, an app prototype and a plan for a household pilot. The pilot would compare the same app with and without the display to see how each setup changes when people check their water use. Water savings have yet to be measured.',
    note: 'Individual project in Sustainable Interaction Design, 2026.',
  },
];

// PREVIOUS WORK — dine tidligere projekter.
const previousProjects = [
  {
    category: 'Bachelor project / Physical computing and interaction design',
    cardCategory: 'Bachelor project',
    summary: 'A handheld check-in system that helps university study groups talk about workload and how they are working together.',
    title: 'TeamaGotchi',
    videos: [
      { src: 'assets/projects/teamagotchi/teamagotchi-web.mp4', title: 'TeamaGotchi prototype demo', portrait: true },
    ],
    image: 'assets/projects/teamagotchi/cover.webp',
    imageCaption: 'One of the handheld TeamaGotchi check-in devices.',
    imageAlt: 'TeamaGotchi bachelor project preview',
    gallery: [
      {
        src: 'assets/projects/teamagotchi/teamagotchi-handheld.jpg',
        alt: 'Disassembled pink handheld with a rotary encoder, OLED screen, battery and ESP32 board',
        caption: 'Inside a handheld check-in device. Figure 9 from the report.',
      },
      {
        src: 'assets/projects/teamagotchi/teamagotchi-docking.jpg',
        alt: 'Two people placing their handheld devices in the shared dock beneath a tablet',
        caption: 'The shared hub waits until all three devices are docked. Figure 11 from the report.',
      },
      {
        src: 'assets/projects/teamagotchi/teamagotchi-fabrication.jpg',
        alt: 'Early mock-ups, 3D-printed parts and the assembled TeamaGotchi prototype',
        caption: 'From early mock-ups to the assembled prototype. Figure 15 from the report.',
      },
    ],
    link: 'assets/projects/teamagotchi/bachelor-teamagotchi.pdf',
    linkLabel: 'Read the full report (PDF) ↗',
    intro: 'TeamaGotchi gives university study groups a moment to check in before they start working. Each person answers three questions privately on a handheld device. Once everyone docks their device, a shared screen shows combined feedback for the group to discuss.',
    challenge: 'Uneven workload and unclear expectations can be hard to bring up in a study group. We wanted to give students a way to raise those issues together while keeping individual responses hidden.',
    process: 'A student survey informed the design. I designed and fabricated the handheld devices, assembled the electronics, and helped shape the interaction on the devices. As a team, we built a working system with ESP32 handhelds, RFID docking detection, a Flask backend and a tablet interface. We compared ordinary group work, verbal check-ins and TeamaGotchi check-ins with six study groups.',
    outcome: 'In the study, 16 of 18 participants agreed that the device made it easier to start a conversation about the group. The shared feedback gave them something concrete to discuss. The study also showed where to improve the prototype: explain why everyone needs to dock their device and make the hub feedback easier to read.',
    note: 'Bachelor project, Aarhus University, 2026. Developed with Anton Emil Juhl and Lea Marie Nielsen.',
  },
  {
    category: 'Shape-Changing Objects and Spaces',
    summary: "A bathroom mirror that changes shape to hint that a roommate is waiting outside.",
    title: 'Shape-Changing Mirror',
    image: 'assets/projects/shape-changing-mirror/cover.webp',
    videos: [
      { src: 'assets/projects/shape-changing-mirror/mirror-waiting.mp4', title: 'Waiting mode', caption: 'Waiting mode: subtle movement signals that someone is outside.', portrait: true },
      { src: 'assets/projects/shape-changing-mirror/mirror-urgent.mp4', title: 'Urgent mode', caption: 'Urgent mode: stronger movement signals more urgency.', portrait: true },
    ],
    imageCaption: 'The mirror distorts the reflection as its surface changes shape.',
    gallery: [
      { src: 'assets/projects/shape-changing-mirror/mirror-actuators.jpg', alt: "Back of the mirror frame with hardware attached at the four corners", caption: "Behind the reflective surface, four servos can move independently." },
      { src: 'assets/projects/shape-changing-mirror/mirror-controls.jpg', alt: "Browser control panel for tuning mirror movement", caption: "We used the control panel to adjust movement and timing during prototyping." },
    ],
    imageAlt: "Prototype of the shape-changing bathroom mirror",
    intro: "This mirror uses movement and reflected light to communicate that someone is waiting outside a shared bathroom. Small ripples suggest someone is nearby, while stronger movements signal more urgency.",
    challenge: "Knocking on a bathroom door can feel intrusive, but it can also be awkward to wait without knowing when the room will be free. We wanted to make someone’s presence noticeable while respecting the privacy of the person inside.",
    process: "We explored the door handle, floor mat and mirror before choosing the object people already look at during their bathroom routine. I helped build the working mirror, which uses a flexible reflective surface, four servos, hallway motion sensing and an LED strip. A browser-based control panel let us tune how far, how fast and in what rhythm the surface moved.",
    outcome: "In our prototype explorations, small rhythmic movements were often enough to make someone’s presence felt. Stronger deformations could feel more unsettling. The mirror received Prototype of the Year at the 2026 SOFA Awards at Aarhus University.",
    note: "University group project with Anton Emil Juhl and Lea Marie R. Nielsen.",
  },
  {
    title: 'Graduation Poster 2026',
    category: 'Graphic design / Aarhus University',
    cardCategory: 'Poster design',
    summary: 'A graduation poster for the 2026 IT Product Development master’s graduates at Aarhus University.',
    image: 'assets/projects/graduation-poster/cover.webp',
    imageFit: 'contain',
    imageAlt: 'Graduation poster with a shopping cart full of objects beneath a bird and a disco ball',
    imageCaption: 'The finished poster for the IT Product Development MSc Class of 2026.',
    intro: 'I worked with Pernille Lund and Lea Nielsen on the 2026 graduation poster for the IT Product Development master’s graduates at Aarhus University.',
    challenge: 'We wanted the poster to bring back memories of studying together, from late nights debugging to the friendships that grew through shared projects.',
    process: 'We built the composition around a shopping cart filled with objects. The details give graduates things to spot and connect to their own memories of the programme.',
    outcome: 'Aarhus University published the finished design in its graduation poster archive.',
    note: 'Designed by Mads Sommer, Pernille Lund and Lea Nielsen.',
    link: 'https://cs.au.dk/education/graduation/graduation-posters#c71315',
    linkLabel: 'See the poster at Aarhus University ↗',
  },
  {
    category: 'Multimodal Interaction',
    summary: "A Battleship-inspired browser game with physical light and sound feedback for hybrid meetings.",
    title: "BrickBattle: A Multimodal Icebreaker for LEGO",
    videos: [
      { src: 'assets/projects/brickbattle/brickbattle.mp4', title: 'BrickBattle prototype demo', withSound: true },
    ],
    image: 'assets/projects/brickbattle/cover.webp',
    imageCaption: 'The BrickBattle prototype in its simulated hybrid test setup.',
    gallery: [
      { src: 'assets/projects/brickbattle/brickbattle-hardware.jpg', alt: "Two brick-framed LED grids and two feedback towers connected to prototype electronics", caption: "The physical kits for the two players." },
      { src: 'assets/projects/brickbattle/brickbattle-interface.jpg', alt: "Browser interface with two game grids", caption: "Players place bricks and choose a cell in the browser." },
    ],
    imageAlt: "BrickBattle prototype for hybrid meetings",
    intro: "BrickBattle is a two-player icebreaker for hybrid meetings at The LEGO Group. Players place digital bricks and take turns guessing each other’s positions. They get feedback through matching LED boards, animated towers and sound.",
    challenge: "When some people are in a meeting room and others join remotely, the people in the room pick up more social cues. We wanted to give both sides an active role and the same feedback during a short game before the meeting.",
    process: "I built the browser interface, designed and 3D-printed the physical components, and programmed the Arduino controls for the LED grid and feedback tower. Anton developed the game backend and led the study questionnaires. We compared light, sound and combined feedback with 14 participants in a simulated hybrid setup.",
    outcome: "Sound was particularly helpful for noticing game events. Combining sound and light gave participants the strongest overall experience in our study. We tested in a simulated setup, so the next step would be to try it in real hybrid meetings.",
    note: "University group project with Anton Emil Juhl.",
  },
  {
    category: 'Design som Produkter, Services, Systemer og Oplevelser',
    summary: "A series of hair dryer redesigns exploring different design movements and a repairable alternative.",
    title: 'Designing a Hair Dryer for Different Time Periods',
    image: 'assets/projects/hair-dryer/cover.webp',
    imageCaption: 'The Ulm School study shows variations on the same hair dryer concept.',
    gallery: [
      { src: 'assets/projects/hair-dryer/dryer-bauhaus.jpg', alt: "Bauhaus-inspired hair dryer concept with geometric forms", caption: "Bauhaus study: reducing the dryer to simple geometric forms." },
      { src: 'assets/projects/hair-dryer/dryer-post.webp', alt: "Postmodern hair dryer concept styled as a cigarette pack", caption: "Postmodernism study: the hair dryer and its accessories are styled as a pack of cigarettes." },
      { src: 'assets/projects/hair-dryer/dryer-eco-design.jpg', alt: "Eco-design proposal with a modular hair dryer and repair notes", caption: "Eco-design study: a dryer designed for repair and disassembly." },
    ],
    imageAlt: "Hair dryer concepts from the design course",
    link: 'assets/projects/hair-dryer/design-as.pdf',
    linkLabel: 'Open project PDF ↗',
    intro: "I used the hair dryer as a starting point for a series of design studies. Each one asked what would change if a different set of values shaped the same familiar appliance.",
    challenge: "A hair dryer has practical constraints: it needs to sit comfortably in the hand, direct airflow, and handle heat safely. I wanted to explore how different approaches to form, materials and use could change the experience of that everyday object.",
    process: "I worked through Arts & Crafts, Bauhaus, Streamline, the Ulm School and Postmodernism using mood boards, sketches and concept renderings. I also explored the appliance through service design and analyzed an existing low-cost dryer to see what made it difficult to repair and recycle.",
    outcome: "The final portfolio shows how different design priorities change the same object. The eco-design proposal makes the trade-offs concrete: screwed construction, a washable filter and replaceable parts make the dryer easier to maintain and take apart.",
    note: "Individual design coursework, 2025.",
  },
  {
    category: "Eksperimentel Systemudvikling",
    summary: "A web app prototype that brings reservations, messages and lost property into one place for an Aarhus bar.",
    title: 'Designing an App for Vinstuen, Aarhus',
    videos: [
      { src: 'assets/projects/vinstuen/vinstuen.mp4?v=2', title: 'Vinstuen app walkthrough' },
    ],
    image: 'assets/projects/vinstuen/cover.webp',
    imageCaption: 'A selection of screens from the Vinstuen app design.',
    imageAlt: "A group of mobile screens from the Vinstuen app design",
    gallery: [
      { src: 'assets/projects/vinstuen/vinstuen-research.jpg', alt: "Sticky notes grouped on a wall", caption: "We grouped observations and interview notes to identify common needs." },
      { src: 'assets/projects/vinstuen/vinstuen-implementation.jpg', alt: "Pairs of mobile app screens comparing Figma with the implemented app", caption: "From Figma to Flask: login, home and bartender profile screens." },
      { src: 'assets/projects/vinstuen/vinstuen-contact.jpg', alt: "Contact view with reservations, messages and lost-property items", caption: "The staff view brings common guest requests together." },
    ],
    intro: "We designed a web app for Vinstuen, a bar in Aarhus. It gives bartenders a way to manage reservations, messages and lost property, and gives guests access to bartender profiles and drinks.",
    challenge: "Guest requests came through different channels, making them easy to lose track of between shifts. We wanted to give staff a shared overview while keeping the personal character of the bar.",
    process: "We observed work at Vinstuen, interviewed staff and ran a Future Workshop with bartenders. We turned those insights into Figma wireframes, then built a working Flask and SQLite prototype with separate staff and guest views.",
    outcome: "Four bartenders evaluated the prototype. They saw value in bringing reservations, messages and lost property together, and wanted to reply directly to lost-property reports. They liked the personal profiles, while the drinks leaderboard drew mixed reactions.",
    note: "Experimental Systems Development group project, 2025. Developed with Anton Juhl, Marie Olesen and Pernille Lund.",
  },
  {
    category: 'Physical Computing',
    summary: "A physical code-breaking game where solving a four-color sequence unlocks a vault.",
    title: "ColorVault: Designing and Building a Toy",
    videos: [
      { src: 'assets/projects/colorvault/colorvault-from-90s.mp4', title: 'ColorVault prototype demo', portrait: true },
    ],
    image: 'assets/projects/colorvault/cover.webp',
    imageCaption: "The ColorVault prototype with its display, vault door and colored blocks.",
    imageAlt: "Two views of the completed ColorVault toy",
    gallery: [
      { src: 'assets/projects/colorvault/colorvault-exploded.jpg', alt: "Exploded model of the ColorVault enclosure", caption: "The enclosure laid out as an exploded model." },
      { src: 'assets/projects/colorvault/colorvault-door.jpg', alt: "Close-up of the vault door and decorative gears", caption: "A close-up of the vault door and gears." },
      { src: 'assets/projects/colorvault/colorvault-blocks.jpg', alt: "Colored blocks arranged in the black input tray", caption: "Players arrange colored blocks to enter their guesses." },
    ],
    intro: "ColorVault is a puzzle toy for ages ten and up, inspired by Mastermind. Players place four colored blocks to guess a hidden sequence. The display reports how many colors are correct and how many are in the right positions. Solving the code unlocks the vault.",
    challenge: "We wanted a physical toy that rewards reasoning and pattern recognition. Players needed enough feedback to make their next guess while still having a puzzle to solve.",
    process: "I helped build the physical vault and turn the game rules into a working prototype with four color sensors, a display and a motorized lock. Two microcontrollers split the work of reading the blocks and controlling the game.",
    outcome: "We built a working prototype that turns a correct guess into a physical reward: the vault opens. The project ended before testing with children, so the clarity of the interface and the reliability of the color readings were still open questions.",
    note: "Physical Computing group project, 2024. Developed with Anton Juhl.",
  },
  {
    category: 'IT Produktdesignprojekt',
    summary: "An RFID-enabled shelf that helps ceramicists find the right glaze and return buckets to the right spot.",
    title: 'GlazeMate: Organizing Ceramic Glazes',
    videos: [
      { src: 'assets/projects/glazemate/glazemate-web.mp4', title: 'GlazeMate prototype demo', portrait: true },
    ],
    image: 'assets/projects/glazemate/cover.webp',
    imageCaption: 'The GlazeMate system for organizing ceramic glazes.',
    imageAlt: "Glaze buckets stored in the GlazeMate shelf prototype",
    gallery: [
      { src: 'assets/projects/glazemate/glazemate-workshop.jpg', alt: "Shelves with many glaze containers in the ceramics workshop", caption: "The existing glaze storage at Uldum Højskole." },
      { src: 'assets/projects/glazemate/glazemate-rfid.jpg', alt: "Close-up of the RFID reader hardware", caption: "The RFID reader checks which bucket has been returned." },
      { src: 'assets/projects/glazemate/glazemate-interface.jpg', alt: "Website listing ceramic glaze options", caption: "Selecting a glaze on the website lights up its position on the shelf." },
    ],
    intro: "GlazeMate helps people find and return glaze buckets at a shared ceramics workshop. Pick a glaze on the website and its shelf position lights up. When you return it, green or red feedback tells you if it is in the right spot.",
    challenge: "Students at Uldum Højskole spent time searching shelves for particular glazes, while teachers had to keep the shared storage organized. We wanted to make the right bucket and its place on the shelf easier to find.",
    process: "We observed a ceramics class and interviewed students and the teacher. I helped build the working shelf prototype, which combines tagged buckets, RFID readers, ESP32 controllers and LEDs with a website for selecting glazes.",
    outcome: "Two former ceramics students tried the prototype and found it fairly easy to use. They said they would have liked to have it in class. The next steps were to improve the website and find a cheaper hardware setup for a full workshop.",
    note: "IT Product Design group project. Developed with Anton Juhl, Emma Jespersen and Lea Nielsen.",
  },
  {
    category: 'Grundlæggende IT-produktdesign',
    summary: "A planter-shaped study lamp with a pull-leaf dimmer, inspired by LynFabrikken’s rooftop terrace.",
    title: 'Study Lamp for LynFabrikken',
    videos: [
      { src: 'assets/projects/lynfabrikken-lamp/lynfabrikken-lamp.mp4', title: 'LynFabrikken study lamp demo' },
    ],
    image: 'assets/projects/lynfabrikken-lamp/cover.webp',
    imageCaption: 'The study lamp prototype at LynFabrikken.',
    imageAlt: "The suspended planter-shaped lamp with greenery and spotlights",
    gallery: [
      { src: 'assets/projects/lynfabrikken-lamp/lynfabrikken-lamp-process.jpg', alt: "Collage of observations, sketches and early tests of the leaf-shaped control", caption: "From observations at LynFabrikken to testing the leaf-shaped pull control." },
    ],
    intro: "We designed a study lamp for LynFabrikken, a café and study spot. The prototype brings the feel of its planted rooftop terrace indoors with three spotlights, greenery and a leaf-shaped pull control.",
    challenge: "We wanted to add light for studying while keeping the relaxed atmosphere people liked about the café. The control also needed to make it clear that the leaf could be pulled.",
    process: "We observed the space and interviewed two visitors. After grouping our observations and sketching alternatives, I helped build the planter-shaped lamp. A sliding potentiometer sits inside the foam leaf, and a downward-pointing wooden arrow shows how to move it.",
    outcome: "We built the lamp with three adjustable spots and a string of lights for softer background lighting. One spotlight was unreliable, and the dimmer responded with a delay. A further iteration would make the brightness respond immediately and make the pull control clearer.",
    note: "IT Product Design group project. Developed with Anton Juhl, Lea Nilsen and Victoria Divya Pilegaard Thomsen.",
  },
];

// VISNING OG INTERAKTION — koden herunder genbruger ét layout til alle projekter.
const fullName = `${site.firstName} ${site.lastName}`;
const themeSwitch = document.getElementById('theme-switch');
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeSwitch.setAttribute('aria-checked', String(dark));
  themeColor.content = dark ? '#1c1720' : '#f1e8eb';
}

if (themeSwitch) {
  let dark = false;
  try {
    dark = localStorage.getItem('portfolio-theme') === 'dark';
  } catch {
    // Knappen fungerer også uden adgang til browserens lager.
  }
  applyTheme(dark);
  themeSwitch.hidden = false;
  themeSwitch.addEventListener('click', () => {
    dark = !dark;
    applyTheme(dark);
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    } catch {
      // Temaet gælder stadig på den åbne side.
    }
  });
}

const page = document.body.dataset.page;
const pageTitle = { work: 'Portfolio', about: 'About', volunteer: 'Voluntary Work' };
document.title = `${fullName} | ${pageTitle[page]}`;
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
    makePhotoZoomable(photo);
    figure.hidden = false;
  }
}

if (page === 'about') {
  document.getElementById('about-text').textContent = site.about;
  document.getElementById('about-making').textContent = site.aboutMaking;
  document.getElementById('about-community').textContent = site.aboutCommunity;
  const aboutPhotos = document.getElementById('about-photos');
  for (const { src, alt } of [
    { src: site.photo, alt: site.photoAlt },
    { src: site.aboutPhoto, alt: site.aboutPhotoAlt },
  ]) {
    if (!src) continue;
    const figure = document.createElement('figure');
    figure.className = 'intro-photo';
    const photo = document.createElement('img');
    photo.src = src;
    photo.alt = alt;
    figure.append(photo);
    makePhotoZoomable(photo);
    aboutPhotos.append(figure);
  }
  aboutPhotos.hidden = !aboutPhotos.childElementCount;

  const contacts = document.getElementById('contact-links');
  const contactLinks = [
    { title: 'Email', label: site.email, href: site.email && `mailto:${site.email}`, placeholder: 'name@example.com', copy: true },
    { title: 'Phone', label: site.phone, href: site.phone && `tel:${site.phone.replaceAll(' ', '')}`, placeholder: '+45 12 34 56 78', copy: true },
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
      if (contact.copy) {
        const button = document.createElement('button');
        const status = document.getElementById('contact-copy-status');
        button.type = 'button';
        button.className = 'contact-copy';
        button.title = `Copy ${contact.title.toLowerCase()}`;
        button.setAttribute('aria-label', button.title);
        button.addEventListener('click', async () => {
          status.textContent = '';
          try {
            await navigator.clipboard.writeText(contact.label);
            status.textContent = `${contact.title} copied.`;
          } catch {
            status.textContent = 'Could not copy. You can select and copy the text manually.';
          }
        });
        value.append(button);
      }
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

const placeholderImage = 'assets/site/project-placeholder.svg';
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

function renderProjects(projects, grid, eagerCount = 0) {
  for (const [index, project] of projects.entries()) {
    const card = cardTemplate.content.cloneNode(true);
    const image = card.querySelector('img');
    if (project.imageFit === 'contain') image.classList.add('project-image-contained');
    image.loading = index < eagerCount ? 'eager' : 'lazy';
    image.decoding = 'async';
    setProjectImage(image, project);
    const coverArrow = !project.image && project.gallery?.[0]?.arrow;
    if (coverArrow) annotatePhoto(image, coverArrow, 'slice');
    card.querySelector('.project-type').textContent = project.cardCategory || project.category;
    card.querySelector('.project-copy p').textContent = project.summary;

    const button = card.querySelector('.project-copy button');
    button.prepend(`${project.title} `);
    button.addEventListener('click', () => openProject(project, button));
    grid.append(card);
  }
}

// Galleriet laves først, når casen åbnes. Forsidebilledet er første polaroid.
function renderGallery(gallery, project) {
  const photos = [...(project.gallery || [])];
  if (project.image || !photos.length) {
    photos.unshift({ src: project.image || placeholderImage, alt: project.imageAlt, caption: project.imageCaption });
  }

  const shown = new Set();
  for (const photo of photos) {
    if (shown.has(photo.src)) continue;
    shown.add(photo.src);
    const frame = document.createElement('figure');
    frame.className = 'case-polaroid';

    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt || '';
    image.loading = shown.size === 1 ? 'eager' : 'lazy';
    image.decoding = 'async';
    frame.append(image);
    if (photo.arrow) annotatePhoto(image, photo.arrow, 'meet');
    if (photo.src !== placeholderImage) makePhotoZoomable(image, photo.caption || project.title);

    if (photo.caption) {
      const caption = document.createElement('figcaption');
      caption.textContent = photo.caption;
      frame.append(caption);
    }

    gallery.append(frame);
  }
}

function renderProjectVideos(section, videos) {
  for (const clip of videos) {
    const figure = document.createElement('figure');
    figure.className = 'case-video';
    if (clip.portrait) figure.classList.add('case-video-portrait');
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.muted = !clip.withSound;
    video.defaultMuted = !clip.withSound;
    video.preload = 'none';
    video.src = clip.src;
    video.setAttribute('aria-label', clip.title || 'Project video');
    if (clip.poster) video.poster = clip.poster;

    if (clip.captions) {
      const track = document.createElement('track');
      track.kind = 'captions';
      track.src = clip.captions;
      track.srclang = clip.captionsLang || 'en';
      track.label = clip.captionsLabel || 'Captions';
      video.append(track);
    }

    figure.append(video);
    if (clip.caption || clip.title) {
      const caption = document.createElement('figcaption');
      caption.textContent = clip.caption || clip.title;
      figure.append(caption);
    }
    section.append(figure);
  }
}

let caseVideoObserver = null;
function observeCaseVideos() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  caseVideoObserver = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (dialog.open && intersectionRatio >= 0.45) {
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { root: dialog, threshold: 0.45 });
  for (const video of caseBody.querySelectorAll('video')) caseVideoObserver.observe(video);
}

function openProject(project, button) {
  opener = button;
  caseBody.innerHTML = `
    <div class="case-content">
      <div class="case-eyebrow"></div>
      <h2 id="caseTitle"></h2>
      <p class="case-intro"></p>
      <div class="case-gallery"></div>
      ${project.videos?.length ? '<section class="case-videos" aria-label="Project videos"><h3>Video</h3><div class="case-video-grid"></div></section>' : ''}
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
  if (project.videos?.length) renderProjectVideos(content.querySelector('.case-video-grid'), project.videos);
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

  clearPointerTrail();
  dialog.showModal();
  dialog.scrollTop = 0;
  if (project.videos?.length) observeCaseVideos();
}

if (page === 'work') {
  renderProjects(currentProjects, document.getElementById('current-projects'), 3);
  renderProjects(previousProjects, document.getElementById('previous-projects'));
} else if (page === 'volunteer') {
  const awardButton = document.getElementById('award-title');
  awardButton.textContent = volunteerAward.title;
  awardButton.addEventListener('click', () => openProject(volunteerAward, awardButton));
  document.getElementById('award-event').textContent = volunteerAward.category;
  const awardImage = document.getElementById('award-image');
  awardImage.src = volunteerAward.image;
  awardImage.alt = volunteerAward.imageAlt;
  renderProjects(volunteerRoles, document.getElementById('volunteer-roles'), 2);
}

if (dialog) {
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    caseVideoObserver?.disconnect();
    caseVideoObserver = null;
    for (const video of caseBody.querySelectorAll('video')) video.pause();
    if (!opener) return;
    opener.focus();
    const card = opener.closest('.project, .award-photo');
    if (!card?.matches(':hover')) return;
    card.classList.add('suppress-hover');
    card.addEventListener('pointerleave', () => card.classList.remove('suppress-hover'), { once: true });
  });
}

// Én billedviser deles af forsiden, About Me og alle åbne cases.
const photoViewer = document.createElement('dialog');
photoViewer.className = 'photo-viewer';
photoViewer.setAttribute('aria-label', 'Enlarged photo');
photoViewer.innerHTML = `
  <button class="photo-viewer-close" type="button" aria-label="Close photo" autofocus>×</button>
  <button class="photo-viewer-image" type="button" aria-label="Close enlarged photo"><img alt=""></button>`;
document.body.append(photoViewer);
const enlargedPhoto = photoViewer.querySelector('img');
let photoOpener = null;

function makePhotoZoomable(image, label) {
  const preview = image.closest('.annotated-photo') || image;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-zoom';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', `Enlarge photo: ${label || image.alt || 'Portfolio photo'}`);
  preview.replaceWith(button);
  button.append(preview);
  button.addEventListener('click', () => {
    photoOpener = button;
    enlargedPhoto.src = image.currentSrc || image.src;
    enlargedPhoto.alt = image.alt;
    clearPointerTrail();
    photoViewer.showModal();
  });
}

for (const button of photoViewer.querySelectorAll('button')) {
  button.addEventListener('click', () => photoViewer.close());
}
photoViewer.addEventListener('click', event => {
  if (event.target === photoViewer) photoViewer.close();
});
photoViewer.addEventListener('close', () => {
  enlargedPhoto.removeAttribute('src');
  photoOpener?.focus();
});

// Musesporet bliver bredere ved hurtige strøg og forsvinder, når musen står stille.
const trailMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const trailCanvas = document.createElement('canvas');
trailCanvas.className = 'pointer-trail';
trailCanvas.setAttribute('aria-hidden', 'true');
document.body.prepend(trailCanvas);

const trailContext = trailCanvas.getContext('2d');
const trailLifetime = 390;
const trailPoints = [];
let trailFrame = 0;
let trailWidth = 0;
let trailHeight = 0;

function clearPointerTrail() {
  trailPoints.length = 0;
  cancelAnimationFrame(trailFrame);
  trailFrame = 0;
  trailContext?.clearRect(0, 0, trailWidth, trailHeight);
}

function resizePointerTrail() {
  clearPointerTrail();
  trailWidth = window.innerWidth;
  trailHeight = window.innerHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  trailCanvas.width = Math.round(trailWidth * scale);
  trailCanvas.height = Math.round(trailHeight * scale);
  trailContext.setTransform(scale, 0, 0, scale, 0, 0);
}

// Tegn hele sporet som én afrundet form, så delstrøgene ikke overlapper.
function fillTrailRibbon(edges, scale, color) {
  const edgePoint = (point, side) => ({
    x: point.x + point.nx * point.radius * scale * side,
    y: point.y + point.ny * point.radius * scale * side,
  });
  const outline = [
    ...edges.map(point => edgePoint(point, 1)),
    ...[...edges].reverse().map(point => edgePoint(point, -1)),
  ];

  trailContext.beginPath();
  const first = outline[0];
  trailContext.moveTo(first.x, first.y);
  for (let index = 1; index < outline.length - 1; index++) {
    const point = outline[index];
    const next = outline[index + 1];
    trailContext.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
  }
  trailContext.closePath();
  trailContext.fillStyle = color;
  trailContext.fill();
}

function drawPointerTrail(now) {
  trailContext.clearRect(0, 0, trailWidth, trailHeight);
  while (trailPoints.length && now - trailPoints[0].time >= trailLifetime) {
    trailPoints.shift();
  }

  if (trailPoints.length > 1) {
    const edges = trailPoints.map((point, index) => {
      const before = trailPoints[Math.max(0, index - 1)];
      const after = trailPoints[Math.min(trailPoints.length - 1, index + 1)];
      let dx = after.x - before.x;
      let dy = after.y - before.y;
      if (!dx && !dy) {
        dx = point.x - before.x;
        dy = point.y - before.y;
      }
      const length = Math.hypot(dx, dy) || 1;
      const life = Math.min(1, 1 - (now - point.time) / trailLifetime);
      const taper = Math.min(1, (index + 0.25) / 4, (trailPoints.length - index) / 2);
      return { x: point.x, y: point.y, nx: -dy / length, ny: dx / length, radius: point.width * life * taper / 2 };
    });
    const opacity = Math.min(1, 1 - (now - trailPoints.at(-1).time) / trailLifetime);
    fillTrailRibbon(edges, 2.2, `rgb(255 54 155 / ${opacity * 0.10})`);
    fillTrailRibbon(edges, 1, `rgb(235 34 133 / ${opacity * 0.45})`);
  }

  trailFrame = trailPoints.length > 1 ? requestAnimationFrame(drawPointerTrail) : 0;
}

if (trailContext) {
  resizePointerTrail();
  window.addEventListener('resize', resizePointerTrail);
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !trailMotion.matches || dialog?.open || photoViewer.open) {
      clearPointerTrail();
      return;
    }

    const time = performance.now();
    const previous = trailPoints.at(-1);
    const distance = previous ? Math.hypot(event.clientX - previous.x, event.clientY - previous.y) : 0;
    const elapsed = previous ? time - previous.time : 0;
    if (elapsed > trailLifetime || distance > 220) clearPointerTrail();
    else if (previous && distance < 3) return;

    const width = Math.min(14, 2 + distance / Math.max(elapsed, 8) * 3);
    trailPoints.push({ x: event.clientX, y: event.clientY, time, width });
    if (trailPoints.length > 72) trailPoints.shift();
    if (!trailFrame && trailPoints.length > 1) trailFrame = requestAnimationFrame(drawPointerTrail);
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', clearPointerTrail);
  window.addEventListener('blur', clearPointerTrail);
  trailMotion.addEventListener('change', clearPointerTrail);
}

// Farven følger musen inden for den store overskrift, den er over.
let highlightedTitle = null;
function clearTitleSpotlight() {
  highlightedTitle?.classList.remove('title-spotlight');
  highlightedTitle = null;
}

document.addEventListener('pointermove', event => {
  const title = event.pointerType === 'mouse'
    ? event.target.closest('.intro h1, .detail-page h1, .case-content h2')
    : null;
  if (title !== highlightedTitle) clearTitleSpotlight();
  if (!title) return;

  const bounds = title.getBoundingClientRect();
  title.style.setProperty('--title-x', `${event.clientX - bounds.left}px`);
  title.style.setProperty('--title-y', `${event.clientY - bounds.top}px`);
  title.classList.add('title-spotlight');
  highlightedTitle = title;
});
document.documentElement.addEventListener('pointerleave', clearTitleSpotlight);
window.addEventListener('blur', clearTitleSpotlight);
dialog?.addEventListener('close', clearTitleSpotlight);
