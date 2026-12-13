// INDHOLD TIL PORTFOLIOET
// Skriv tekster som copy('Engelsk tekst', 'Dansk tekst'). Skriv almindelig tekst, uden HTML.
// Et navn eller en tekst, der er ens på begge sprog, kan stå alene mellem anførselstegn.
// Brug dobbelte anførselstegn, hvis teksten indeholder en apostrof.
// Læg nye billeder i assets-mappen, og skriv stien her, fx 'assets/projects/mit-projekt/cover.webp'.

function copy(en, da) {
  return { en, da };
}

// FORSIDEN — navn, tekst og foto ved overskriften.
const site = {
  firstName: 'Mads',
  lastName: 'Sommer',
  location: copy('Aarhus, Denmark', 'Aarhus, Danmark'),
  intro: copy('I study IT Product Development at Aarhus University. I build physical prototypes and websites and test them with the people who’ll use them.', 'Jeg læser IT-produktudvikling på Aarhus Universitet. Jeg bygger fysiske prototyper og hjemmesider og lader brugerne prøve dem.'),
  photo: 'assets/site/mads-tivoli.jpg', // Brug '' for at skjule fotoet.
  photoAlt: copy('Mads in sunglasses and a pink shirt blowing soap bubbles at Tivoli', 'Mads med solbriller og lyserød skjorte blæser sæbebobler i Tivoli'),
  // ABOUT ME — bio, arbejdsform, frivilligt engagement og kontakt.
  // About Me viser forsidefotoet og dette ekstra foto. Brug '' for at skjule det ekstra.
  aboutPhoto: 'assets/site/mads-doorway.jpg',
  aboutPhotoAlt: copy('Mads in a pink striped shirt standing in a doorway', 'Mads står i en døråbning iført en lyserød stribet skjorte'),
  // Tomme kontaktfelter viser pladsholdere.
  about: copy('I’m Mads and I study IT Product Development at Aarhus University. In group projects, I often build the first working prototype so we can try the idea out.', 'Jeg hedder Mads og læser IT-produktudvikling på Aarhus Universitet. I gruppeprojekter bygger jeg ofte den første fungerende prototype, så vi kan prøve idéen af.'),
  aboutMaking: copy('I usually build something early so I can see what works in practice. For TeamaGotchi, I made the handheld cases and assembled the electronics. For BrickBattle, I built the browser interface and programmed the lights. On Water Portrait, conversations with residents in Nye helped me decide what the display should show at a glance and what belonged in the app.', 'Jeg bygger gerne noget tidligt, så jeg kan se, hvad der virker i praksis. Til TeamaGotchi lavede jeg kabinetterne og samlede elektronikken. Til BrickBattle byggede jeg brugerfladen og programmerede lyset. I Water Portrait hjalp samtaler med beboere i Nye mig med at afgøre, hvad man skulle kunne aflæse på displayet med det samme, og hvad der hørte til i appen.'),
  aboutCommunity: copy('I’m involved in student life through IT tutoring, IT-camp for piger, SOFA, and Kapsejlads planning. I received the Årets Ildsjæl award at Frivillig Galla 2026 for my voluntary work.', 'Jeg er en del af studielivet som IT-tutor og gennem IT-camp for piger, SOFA og planlægningen af Kapsejlads. Til Frivillig Galla 2026 blev jeg kåret til Årets Ildsjæl for mit frivillige arbejde.'),
  email: 'madssomski@gmail.com',
  phone: '+4520164271', // Skriv fx et nummer inkl. landekode.
  linkedin: 'https://www.linkedin.com/in/madshsommer/',
  cv: '', // Skriv fx 'assets/site/cv.pdf', når filen ligger i assets/.
  description: copy('Mads Sommer, IT Product Development student at Aarhus University. Selected work in physical computing, data visualization and design research.', 'Mads Sommer, studerende på IT-produktudvikling ved Aarhus Universitet. Udvalgte projekter inden for fysisk computing, datavisualisering og designresearch.'),
  favicon: '', // Valgfrit faneikon, fx 'assets/site/favicon.png'.
};

// PRIS — fremhæves over de frivillige roller.
const volunteerAward = {
  title: 'Årets Ildsjæl',
  category: 'Frivillig Galla 2026',
  intro: copy('I was named Årets Ildsjæl at Frivillig Galla 2026 in recognition of my voluntary work.', 'Til Frivillig Galla 2026 blev jeg kåret til Årets Ildsjæl for mit frivillige arbejde.'),
  image: 'assets/volunteer/aarets-ildsjael/cover.jpg',
  imageCaption: 'Frivillig Galla 2026.',
  imageAlt: copy('Mads holding a bouquet at Frivillig Galla 2026', 'Mads med en blomsterbuket til Frivillig Galla 2026'),
};

// VOLUNTARY WORK — felterne her udfylder både kort og case.
// category vises som årstal/periode. summary står på kortet, intro i casevinduet.
// image er valgfrit. Uden image bruges det første foto fra gallery som forsidebillede.
// Læg billeder i den relevante mappe under assets/volunteer/, og tilføj en linje per billede i gallery, fx:
// arrow er valgfri. viewBox beskriver billedformatet, og path tegner pilen oven på fotoet.
// { src: 'assets/volunteer/it-camp/it-camp-1.jpg', alt: copy('Photo description', 'Billedbeskrivelse'), caption: copy('Caption', 'Billedtekst') },
const volunteerRoles = [
  {
    title: 'IT-camp for piger',
    category: '2026',
    summary: copy('Branding, print and merchandise', 'Visuel identitet, tryksager og merchandise'),
    intro: copy('I was responsible for the visual identity for IT-camp for piger in 2026. I designed the posters and brochure, then carried the same look through to T-shirts, tote bags, keyrings and stickers.', 'Jeg stod for den visuelle identitet til IT-camp for piger i 2026. Jeg designede plakaterne og brochuren og brugte samme udtryk på T-shirts, muleposer, nøgleringe og klistermærker.'),
    gallery: [
      { src: 'assets/volunteer/it-camp/itcamp.webp', alt: copy('IT camp team at Aarhus University. Mads is in the back row, just left of center.', 'Holdet bag IT-camp på Aarhus Universitet. Mads står lidt til venstre for midten på bagerste række.'), caption: 'IT-camp for piger, 2026', arrow: { viewBox: '0 0 950 638', path: 'M252 113 Q294 117 322 165 M293 154 L322 165 L318 137' } },
      { src: 'assets/volunteer/it-camp/itcamp2.webp', alt: copy('Four IT camp volunteers around a table. Mads is second from the left.', 'Fire frivillige fra IT-camp rundt om et bord. Mads sidder som nummer to fra venstre.'), caption: copy('The IT camp team', 'Holdet bag IT-camp'), arrow: { viewBox: '0 0 950 855', path: 'M308 165 Q359 174 393 238 M362 222 L393 238 L391 203' } },
      { src: 'assets/volunteer/it-camp/itcamp-poster.webp', alt: copy('Olive and pink IT-Camp poster with retro computer illustrations', 'Olivengrøn og lyserød IT-camp-plakat med illustrationer af retrocomputere'), caption: copy('The poster I designed for the 2026 camp.', 'Plakaten, jeg designede til campen i 2026.') },
      { src: 'assets/volunteer/it-camp/itcamp-keyrings.webp', alt: copy('Pink carabiner with colorful acrylic IT-Camp charms', 'Lyserød karabinhage med farverige IT-camp-vedhæng i akryl'), caption: copy('Keyrings from the camp merchandise.', 'Nøgleringe fra campens merchandise.') },
      { src: 'assets/volunteer/it-camp/itcamp-stickers.webp', alt: copy('Printed IT-Camp stickers with retro computer motifs', 'Trykte IT-camp-klistermærker med retrocomputere'), caption: copy('Printed stickers using the camp’s visual identity.', 'Trykte klistermærker med campens visuelle identitet.') },
    ],
  },
  {
    title: 'IT-Tutor',
    category: copy('Since 2024', 'Siden 2024'),
    summary: copy('Student tutoring', 'Tutorarbejde'),
    intro: copy('I have volunteered as an IT-Tutor since 2024.', 'Jeg har været frivillig IT-tutor siden 2024.'),
    gallery: [{ src: 'assets/volunteer/it-tutor/tutor.webp', alt: copy('Tutor group in pink shirts. Mads is near the middle of the back row.', 'Tutorholdet i lyserøde trøjer. Mads står omtrent midt på bagerste række.'), caption: copy('The IT tutor team', 'IT-tutorholdet'), arrow: { viewBox: '0 0 950 639', path: 'M413 130 Q467 145 487 198 M457 182 L487 198 L484 165' } }],

  },
  {
    title: 'SOFA',
    category: copy('Since 2025', 'Siden 2025'),
    summary: copy('Website and information screen', 'Hjemmeside og infoskærm'),
    intro: copy('I look after the website for SOFA, the social and academic association for IT Product Development students. I built the association’s new website in Danish and English, keep it up to date and build pages for the programme’s information screen.', 'Jeg er webansvarlig i SOFA, den sociale og faglige forening for studerende på IT-produktudvikling. Jeg har bygget foreningens nye hjemmeside på dansk og engelsk, holder den opdateret og laver sider til studiets infoskærm.'),
    gallery: [{ src: 'assets/volunteer/sofa/sofa.webp', alt: copy('SOFA group at the gala. Mads is standing on the far right.', 'SOFA-gruppen til galla. Mads står yderst til højre.'), caption: copy('SOFA at the gala', 'SOFA til galla'), arrow: { viewBox: '0 0 950 936', path: 'M880 172 Q873 194 834 231 M843 201 L834 231 L863 223' } }],
    link: 'https://sofa-it.dk/',
    linkLabel: copy('Visit the SOFA website ↗', 'Besøg SOFAs hjemmeside ↗'),
  },
  {
    title: 'KapselKOOR',
    category: copy('2026 to 2027', '2026 til 2027'),
    summary: 'PR for Kapsejlads',
    intro: copy('I’m on the KapselKOOR PR team for 2026 to 2027. Most of our promotion and social media work is planned for spring 2027.', 'Jeg er med i KapselKOORs PR-gruppe i 2026 og 2027. Det meste af vores arbejde med PR og sociale medier ligger i foråret 2027.'),
    gallery: [{ src: 'assets/volunteer/kapselkoor/kapsel.webp', alt: copy('Person wearing a KapselKOOR crew shirt', 'Person i en KapselKOOR-trøje'), caption: copy('KapselKOOR at Kapsejlads.', 'KapselKOOR til Kapsejlads.') }],
  },
];

// PROJEKTER — hvert objekt mellem { og } er ét kort og dets case.
// Kopiér et helt objekt inkl. kommaet efter }, og sæt det ind i den ønskede liste.
// Rækkefølgen her er rækkefølgen på siden. Flyt et objekt mellem listerne for at flytte kortet.
//
// title         Projektnavnet i casevinduet. Brug cardTitle for en kortere titel på kortet.
// category      Kategori i casen. Brug cardCategory til en kortere kategori på kortet (valgfrit).
// summary       Den korte beskrivelse på kortet.
// image         Billedsti til både kort og case. Brug '' for at vise pladsholderen.
// imageAlt      Kort beskrivelse af billedet til skærmlæsere.
// imageCaption  Tekst under forsidebilledet, når man åbner casen.
// imageFit      Sæt til 'contain' for at vise hele forsidebilledet uden beskæring.
// gallery       Ekstra billeder i casen. Indsæt fx dette lige under imageAlt:
//               gallery: [
//                 { src: 'assets/projects/mit-projekt/prototype.jpg', alt: copy('Prototype from the side', 'Prototype set fra siden'), caption: copy('First prototype', 'Første prototype') },
//                 { src: 'assets/projects/mit-projekt/skitse.png', alt: 'Skitse med tre forslag' },
//               ],
//               Læg én linje ind per billede i den rækkefølge, du vil vise dem.
//               caption er valgfri. Forsidebilledet vises automatisk først i casen.
// videos        Valgfri liste med videoer. Læg MP4-filerne i projektets mappe og skriv fx:
//               videos: [
//                 { src: 'assets/projects/mit-projekt/demo.mp4', title: copy('Prototype demo', 'Demonstration af prototypen') },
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
    role: copy('I built and maintain the website, including the Danish and English versions.', 'Jeg byggede og vedligeholder hjemmesiden, som findes på dansk og engelsk.'),
    result: copy('The bilingual site is live at sofa-it.dk.', 'Den tosprogede hjemmeside er i drift på sofa-it.dk.'),
    category: copy('Web development', 'Webudvikling'),
    summary: copy('A bilingual website for SOFA, the student association for IT Product Development.', 'En tosproget hjemmeside for SOFA, studenterforeningen på IT-produktudvikling.'),
    image: 'assets/projects/sofa-website/cover.webp',
    imageAlt: copy('SOFA homepage with a purple navigation bar, an introduction and the association logo', 'SOFAs forside med lilla menu, introduktion og foreningens logo'),
    imageCaption: copy('The homepage introduces SOFA and links to the main sections of the site.', 'Forsiden præsenterer SOFA og linker til hjemmesidens vigtigste sektioner.'),
    gallery: [
      { src: 'assets/projects/sofa-website/merchandise.webp', alt: copy('SOFA merchandise page with information about ordering shirts', 'SOFAs merchside med oplysninger om bestilling af T-shirts'), caption: copy('The merchandise page explains how to order a shirt and where to find updates.', 'Merchsiden forklarer, hvordan man bestiller en T-shirt, og hvor man kan følge med.') },
    ],
    intro: copy('As SOFA’s web lead, I built a new website for the students who use the association and the volunteers who run it.', 'Som webansvarlig i SOFA byggede jeg en ny hjemmeside til foreningens studerende og frivillige.'),
    challenge: copy('The site needed to serve people looking for different things, from finding an event to contacting the board or ordering a shirt.', 'Hjemmesiden skulle gøre det let at finde et arrangement, kontakte bestyrelsen eller bestille en T-shirt.'),
    process: copy('I built a homepage that introduces the association and gave events, merchandise and contact information their own pages in the main menu.', 'Jeg byggede en forside, der præsenterer foreningen, og gav arrangementer, merchandise og kontaktoplysninger hver deres side i hovedmenuen.'),
    outcome: copy('The site is live at sofa-it.dk. Students can browse events, contact details and the association’s statutes in Danish or English, and the site remembers their language choice.', 'Siden er udgivet på sofa-it.dk. Studerende kan finde arrangementer, kontaktoplysninger og foreningens vedtægter på dansk og engelsk. Siden husker deres sprogvalg.'),
    link: 'https://sofa-it.dk/',
    linkLabel: copy('Visit the SOFA website ↗', 'Besøg SOFAs hjemmeside ↗'),
  },
  {
    cardCategory: copy('Creating Wearables', 'Design af wearables'),
    summary: copy("Three connected leather wristbands for taking turns and reacting without interrupting a conversation.", 'Tre forbundne læderarmbånd, der hjælper folk med at tage ordet og reagere uden at afbryde samtalen.'),
    imageAlt: copy("YourTurn wristbands worn during a group conversation", 'YourTurn-armbånd i brug under en gruppesamtale'),
    category: copy('Physical computing / Interaction design', 'Fysisk computing / Interaktionsdesign'),
    cardTitle: 'YourTurn',
    title: copy("Soft Wearables: YourTurn", 'Bløde wearables: YourTurn'),
    image: 'assets/projects/yourturn/cover.webp',
    imageCaption: copy('Trying the YourTurn wristbands in a group conversation.', 'Vi prøver YourTurn-armbåndene i en gruppesamtale.'),
    gallery: [
      { src: 'assets/projects/yourturn/yourturn-pointer.jpg', alt: copy("A wearer adjusting the leather pointer on a wristband", 'En bruger justerer læderviseren på et armbånd'), caption: copy("The movable pointer snaps into different positions to select a signal.", 'Viseren klikker på plads i forskellige positioner, alt efter hvilket signal man vil sende.') },
      { src: 'assets/projects/yourturn/yourturn-leather.jpg', alt: copy("Cut leather pieces and wristband shells on a work surface", 'Udskårne læderstykker og armbåndenes ydre dele på et arbejdsbord'), caption: copy("We tried different ways to cut, layer and fasten the leather.", 'Vi prøvede forskellige måder at skære, lægge og fastgøre læderet på.') },
      { src: 'assets/projects/yourturn/yourturn-electronics.webp', alt: copy("ESP32, battery, vibration motor, buttons and charging module laid out on a cutting mat", 'ESP32, batteri, vibrationsmotor, knapper og lademodul på en skæremåtte'), caption: copy("The electronics inside each wristband.", 'Elektronikken i hvert armbånd.') },
    ],
    intro: copy("YourTurn is a set of three wirelessly connected leather wristbands. Wearers can ask for a turn, signal agreement or disagreement, or request a break. The wristbands pass these signals through vibration.", 'YourTurn består af tre trådløst forbundne læderarmbånd. Man kan bede om ordet, vise enighed eller uenighed eller foreslå en pause. Armbåndene sender signalerne videre med vibrationer.'),
    challenge: copy("In a group conversation, asking to speak or reacting can interrupt the person talking. We wanted to see whether a tactile interface could make those intentions easier to share without drawing attention to a screen.", 'At bede om ordet eller reagere i en gruppesamtale kan afbryde den, der taler. Vi ville se, om man kunne dele de signaler gennem berøring, uden at nogen skulle kigge på en skærm.'),
    process: copy("We tried early interactions on our own bodies and explored how to cut and layer leather. I helped turn those material tests into three working wristbands with ESP32 boards. A movable leather pointer snaps into different positions, while buttons beneath the leather register agreement and disagreement. We tried the bands in two of our own meetings and ran a guided session with one external participant.", 'Vi prøvede de første interaktioner på os selv og undersøgte, hvordan vi kunne skære og lægge læderet i lag. Jeg var med til at omsætte materialeforsøgene til tre fungerende armbånd med ESP32. En bevægelig læderviser klikker på plads i forskellige positioner, mens knapper under læderet registrerer enighed og uenighed. Vi prøvede armbåndene på to af vores egne møder og i en guidet session med én ekstern deltager.'),
    outcome: copy("People could feel the vibrations, but several patterns were difficult to tell apart while talking. Our familiarity with the devices had made them seem more intuitive than they were. The tests also showed that layering the leather around the electronics made some parts of the bands stiffer than we expected.", 'Deltagerne kunne mærke vibrationerne, men flere mønstre var svære at skelne fra hinanden midt i en samtale. Vi kendte armbåndene så godt, at de virkede mere intuitive for os. Forsøgene viste også, at læderlagene omkring elektronikken gjorde dele af armbåndene stivere end forventet.'),
    note: copy("University group project with Mikkel Lassen and Anton Emil Juhl.", 'Gruppeprojekt på Aarhus Universitet med Mikkel Lassen og Anton Emil Juhl.'),
  },
  {
    cardCategory: copy('Data visualization', 'Datavisualisering'),
    summary: copy('Interactive maps of Eurovision voting patterns from 1956 to 2023.', 'Interaktive kort over stemmemønstre i Eurovision fra 1956 til 2023.'),
    imageAlt: copy('Illustrated network of Eurovision voting relationships', 'Illustration af et netværk af stemmerelationer i Eurovision'),
    category: copy('Data visualization / Interactive web', 'Datavisualisering / Interaktivt web'),
    title: copy('Eurovision Geography', 'Eurovisions geografi'),
    image: 'assets/projects/eurovision/cover.webp',
    imageCaption: copy('The interactive map shows how Eurovision voting varies across countries.', 'Det interaktive kort viser, hvordan stemmerne i Eurovision fordeler sig på tværs af lande.'),
    gallery: [
      { src: 'assets/projects/eurovision/eurovision-voting-blocs.webp', alt: copy('Voting matrix with outlined clusters and a map of the voting blocs', 'Stemmematrix med markerede grupper og et kort over stemmeblokkene'), caption: copy('Voting blocs: the matrix groups countries that tend to give one another higher scores.', 'Stemmeblokke: Matricen grupperer lande, der ofte giver hinanden flere point.') },
      { src: 'assets/projects/eurovision/eurovision-bloc-points.webp', alt: copy('Grouped bar chart comparing extra points awarded within voting blocs', 'Grupperet søjlediagram over ekstra point inden for stemmeblokkene'), caption: copy('Points within blocs: the bars compare how much extra support countries give their own bloc under different voting systems.', 'Point inden for blokkene: Søjlerne viser, hvor meget ekstra støtte landene giver deres egen blok under forskellige stemmesystemer.') },
      { src: 'assets/projects/eurovision/eurovision-jury-televote.webp', alt: copy('Scatter plot comparing jury and televote scores, with Sweden selected', 'Punktdiagram, der sammenligner juryens og seernes point, med Sverige valgt'), caption: copy('Jury versus televote: the diagonal marks equal scores from the two voting groups.', 'Jury mod seere: Diagonalen markerer lige mange point fra de to grupper.') },
    ],
    intro: copy('Who tends to give whom points in Eurovision? We looked at votes from 1956 to 2023.', 'Hvem giver typisk point til hvem i Eurovision? Vi undersøgte stemmerne fra 1956 til 2023.'),
    challenge: copy('Voting patterns are complex and unfold across countries, decades and voting systems. How can people discover relationships without getting lost in the data?', 'Stemmemønstrene ændrer sig på tværs af lande, årtier og stemmesystemer. Hvordan kan man opdage sammenhænge uden at fare vild i tallene?'),
    process: copy('We grouped countries that often give one another higher scores and mapped those voting blocs. We added filters for time period and vote type.', 'Vi grupperede lande, der ofte giver hinanden flere point, og viste stemmeblokkene på et kort. Vi tilføjede filtre for periode og stemmetype.'),
    outcome: copy('The charts show how much extra support countries give their own bloc and where jury and viewer scores differ.', 'Diagrammerne viser, hvor mange ekstra point landene giver deres egen blok, og hvor juryens og seernes point afviger.'),
    note: copy('University group project. The image is an illustration of voting relationships.', 'Gruppeprojekt på universitetet. Billedet illustrerer stemmerelationerne.'),
    link: 'https://mikkelflassen.github.io/DataViz/index.html', linkLabel: copy('Open live project ↗', 'Åbn projektet ↗'),
  },
  {
    cardCategory: copy('Sustainable Interaction Design', 'Bæredygtigt interaktionsdesign'),
    summary: copy('A shape-changing display and app that show how a household in Nye uses its two water supplies.', 'Et display, der skifter form, og en app viser, hvordan en husstand i Nye bruger sine to vandforsyninger.'),
    imageAlt: copy('Concept sketch of blue and lilac accordion forms rising to different heights on a shared base', 'Konceptskitse med blå og lilla harmonikaformer, der hæver sig til forskellige højder på en fælles base'),
    category: copy('Sustainable design / Research', 'Bæredygtigt design / Research'),
    cardTitle: 'Water Portrait',
    title: copy('Water Portrait: Water Awareness in Nye', 'Water Portrait: Vandforbrug i Nye'),
    image: 'assets/projects/water-portrait/cover.webp',
    imageCaption: copy('The blue form shows drinking water use and the lilac form shows secondary water use. Both rise on the same scale as litres add up during the week.', 'Den blå form viser forbruget af drikkevand, og den lilla viser forbruget af sekundavand. De stiger efter samme skala, efterhånden som literne hober sig op i ugens løb.'),
    gallery: [
      { src: 'assets/projects/water-portrait/water-portrait-nye.webp', alt: copy('Homes in Nye beside a pond surrounded by greenery', 'Boliger i Nye ved en dam omgivet af grønt'), caption: copy('Nye, Aarhus, the neighbourhood the project was designed for.', 'Nye ved Aarhus, hvor projektet er tænkt ind.') },
      { src: 'assets/projects/water-portrait/water-portrait-mechanism.webp', alt: copy('Sketch of a scissor lift under a folding surface', 'Skitse af en sakselift under en foldet flade'), caption: copy('An early sketch of a possible mechanism for raising each form.', 'En tidlig skitse af en mekanisme, der kunne løfte hver form.') },
      { src: 'assets/projects/water-portrait/water-portrait-overview.webp', alt: copy('App overview showing example water readings and the two display forms', 'Appens overblik med eksempeldata og de to former fra displayet'), caption: copy('The app overview shows exact litres for both supplies using example readings.', 'Appens overblik viser det præcise antal liter fra begge forsyninger med eksempeldata.') },
      { src: 'assets/projects/water-portrait/water-portrait-history.webp', alt: copy('App history view with a bar chart of water use', 'Appens historik med et søjlediagram over vandforbruget'), caption: copy('The history view lets residents compare their use with an earlier week.', 'I historikken kan beboerne sammenligne deres forbrug med en tidligere uge.') },
      { src: 'assets/projects/water-portrait/water-portrait-goal.webp', alt: copy('App screen for setting an optional weekly water goal', 'Skærmbillede fra appen, hvor man kan sætte et ugentligt mål for vandforbruget'), caption: copy('Households can set an optional goal for their combined weekly use.', 'Husstanden kan sætte et frivilligt mål for sit samlede vandforbrug.') },
    ],
    intro: copy('Water Portrait pairs a physical display with a companion app. Two folded forms rise as the household uses water and reset at the start of each week. The display gives a quick comparison, while the app shows exact litres, past readings and an optional goal.', 'Water Portrait kombinerer et fysisk display med en app. To foldede former hæver sig, når husstanden bruger vand, og starter forfra hver uge. Displayet gør det let at sammenligne forbruget, mens appen viser det præcise antal liter, tidligere målinger og et valgfrit mål.'),
    challenge: copy('In Nye, treated rainwater and surface water are supplied separately for toilets and laundry. Residents can use both supplies without changing their routines, so the difference is easy to miss. I wanted people to be able to check their water use when it mattered to them.', 'I Nye forsynes toiletter og vaskemaskiner separat med behandlet regnvand og overfladevand. Beboerne kan bruge begge vandforsyninger uden at ændre deres vaner, så forskellen er let at overse. Jeg ville gøre det muligt at tjekke vandforbruget, når det gav mening i hverdagen.'),
    process: copy('I visited Nye, spoke informally with residents and mapped how household routines connect to the water service. Those conversations helped me decide what the display should show at a glance and what belonged in the app. I sketched a possible lifting mechanism and prototyped the app views with example readings.', 'Jeg besøgte Nye, talte uformelt med beboerne og kortlagde, hvordan husstandenes vaner hænger sammen med vandforsyningen. Samtalerne hjalp mig med at afgøre, hvad displayet skulle vise med et blik, og hvad der hørte til i appen. Jeg skitserede en mulig løftemekanisme og byggede en prototype af appens visninger med eksempeldata.'),
    outcome: copy('The project produced a display concept, an app prototype and a plan for a household pilot. The pilot would compare the same app with and without the display to see how each setup changes when people check their water use. Water savings have yet to be measured.', 'Projektet resulterede i et displaykoncept, en app-prototype og en plan for et forsøg i husstande. Forsøget skulle sammenligne appen med og uden display for at se, om opsætningen ændrer, hvornår folk tjekker deres vandforbrug. Eventuelle vandbesparelser er endnu ikke målt.'),
    note: copy('Individual project in Sustainable Interaction Design, 2026.', 'Individuelt projekt i bæredygtigt interaktionsdesign, 2026.'),
  },
];

// PREVIOUS WORK — dine tidligere projekter.
const previousProjects = [
  {
    category: copy('Bachelor project / Physical computing and interaction design', 'Bachelorprojekt / Fysisk computing og interaktionsdesign'),
    cardCategory: copy('Bachelor project', 'Bachelorprojekt'),
    summary: copy('A handheld check-in system that helps university study groups talk about workload and how they are working together.', 'Et håndholdt system, der hjælper studiegrupper med at tale om arbejdsbyrde og samarbejde.'),
    title: 'TeamaGotchi',
    role: copy('I designed the handheld devices, made the cases and assembled the electronics.', 'Jeg designede de håndholdte enheder, fremstillede kabinetterne og samlede elektronikken.'),
    result: copy('16 of 18 participants said the prototype made it easier to start a conversation about their study group.', '16 ud af 18 deltagere syntes, at prototypen gjorde det lettere at få en samtale i gang om deres studiegruppe.'),
    videos: [
      { src: 'assets/projects/teamagotchi/teamagotchi-web.mp4', title: copy('TeamaGotchi prototype demo', 'Demonstration af TeamaGotchi-prototypen'), portrait: true },
    ],
    image: 'assets/projects/teamagotchi/cover.webp',
    imageCaption: copy('One of the handheld TeamaGotchi check-in devices.', 'En af de håndholdte enheder, man bruger til at tjekke ind med TeamaGotchi.'),
    imageAlt: copy('TeamaGotchi bachelor project preview', 'Bachelorprojektet TeamaGotchi'),
    gallery: [
      {
        src: 'assets/projects/teamagotchi/teamagotchi-handheld.jpg',
        alt: copy('Disassembled pink handheld with a rotary encoder, OLED screen, battery and ESP32 board', 'Adskilt lyserød enhed med drejeknap, OLED-skærm, batteri og ESP32-kort'),
        caption: copy('Inside a handheld check-in device. Figure 9 from the report.', 'Indmaden i en håndholdt enhed. Figur 9 fra rapporten.'),
      },
      {
        src: 'assets/projects/teamagotchi/teamagotchi-docking.jpg',
        alt: copy('Two people placing their handheld devices in the shared dock beneath a tablet', 'To personer sætter deres enheder i den fælles dockingstation under en tablet'),
        caption: copy('The shared hub waits until all three devices are docked. Figure 11 from the report.', 'Den fælles station venter, til alle tre enheder er sat i. Figur 11 fra rapporten.'),
      },
      {
        src: 'assets/projects/teamagotchi/teamagotchi-fabrication.jpg',
        alt: copy('Early mock-ups, 3D-printed parts and the assembled TeamaGotchi prototype', 'Tidlige modeller, 3D-printede dele og den samlede TeamaGotchi-prototype'),
        caption: copy('From early mock-ups to the assembled prototype. Figure 15 from the report.', 'Fra tidlige modeller til den samlede prototype. Figur 15 fra rapporten.'),
      },
    ],
    link: 'assets/projects/teamagotchi/bachelor-teamagotchi.pdf',
    linkLabel: copy('Read the full report (PDF) ↗', 'Læs hele rapporten (PDF) ↗'),
    intro: copy('TeamaGotchi gives university study groups a moment to check in before they start working. Each person answers three questions privately on a handheld device. Once everyone docks their device, a shared screen shows combined feedback for the group to discuss.', 'TeamaGotchi giver studiegrupper tid til at tjekke ind, før de går i gang. Hver person svarer på tre spørgsmål på sin egen håndholdte enhed. Når alle har sat deres enhed i den fælles station, viser en skærm de samlede svar som oplæg til en samtale.'),
    challenge: copy('Uneven workload and unclear expectations can be hard to bring up in a study group. We wanted to give students a way to raise those issues together while keeping individual responses hidden.', 'Ujævn arbejdsbyrde og uklare forventninger kan være svære at tage op i en studiegruppe. Vi ville give de studerende en måde at tale om det sammen, hvor den enkeltes svar forbliver private.'),
    process: copy('A student survey informed the design. I designed and fabricated the handheld devices, assembled the electronics, and helped shape the interaction on the devices. As a team, we built a working system with ESP32 handhelds, RFID docking detection, a Flask backend and a tablet interface. We compared ordinary group work, verbal check-ins and TeamaGotchi check-ins with six study groups.', 'Vi brugte en spørgeskemaundersøgelse blandt studerende som afsæt for designet. Jeg designede og fremstillede enhederne, samlede elektronikken og var med til at forme interaktionen. Sammen byggede vi et fungerende system med ESP32-enheder, RFID til at registrere enheder i stationen, en Flask-backend og en brugerflade til tablet. Vi sammenlignede almindeligt gruppearbejde, mundtlig indtjekning og indtjekning med TeamaGotchi i seks studiegrupper.'),
    outcome: copy('In the study, 16 of 18 participants agreed that the device made it easier to start a conversation about the group. The shared feedback gave them something concrete to discuss. The study also showed where to improve the prototype: explain why everyone needs to dock their device and make the hub feedback easier to read.', 'I undersøgelsen var 16 ud af 18 deltagere enige i, at enheden gjorde det nemmere at starte en samtale om gruppen. De samlede svar gav dem noget konkret at tale om. Testen pegede også på to forbedringer: at forklare hvorfor alle skal sætte deres enhed i stationen, og at gøre de samlede svar lettere at læse.'),
    note: copy('Bachelor project, Aarhus University, 2026. Developed with Anton Emil Juhl and Lea Marie Nielsen.', 'Bachelorprojekt, Aarhus Universitet, 2026. Udviklet med Anton Emil Juhl og Lea Marie Nielsen.'),
  },
  {
    category: copy('Shape-Changing Objects and Spaces', 'Formskiftende objekter og rum'),
    summary: copy("A bathroom mirror that changes shape to hint that a roommate is waiting outside.", 'Et badeværelsesspejl, der ændrer form for at antyde, at en bofælle venter udenfor.'),
    title: copy('Shape-Changing Mirror', 'Spejl, der skifter form'),
    image: 'assets/projects/shape-changing-mirror/cover.webp',
    videos: [
      { src: 'assets/projects/shape-changing-mirror/mirror-waiting.mp4', title: copy('Waiting mode', 'Ventetilstand'), caption: copy('Waiting mode: subtle movement signals that someone is outside.', 'Ventetilstand: En lille bevægelse signalerer, at nogen står udenfor.'), portrait: true },
      { src: 'assets/projects/shape-changing-mirror/mirror-urgent.mp4', title: copy('Urgent mode', 'Hastetilstand'), caption: copy('Urgent mode: stronger movement signals more urgency.', 'Hastetilstand: Større bevægelser signalerer, at det haster mere.'), portrait: true },
    ],
    imageCaption: copy('The mirror distorts the reflection as its surface changes shape.', 'Spejlbilledet forvrænges, når overfladen ændrer form.'),
    gallery: [
      { src: 'assets/projects/shape-changing-mirror/mirror-actuators.jpg', alt: copy("Back of the mirror frame with hardware attached at the four corners", 'Bagsiden af spejlrammen med elektronik og mekanik i de fire hjørner'), caption: copy("Behind the reflective surface, four servos can move independently.", 'Bag spejlfladen kan fire servomotorer bevæge sig uafhængigt af hinanden.') },
      { src: 'assets/projects/shape-changing-mirror/mirror-controls.jpg', alt: copy("Browser control panel for tuning mirror movement", 'Kontrolpanel i browseren til at justere spejlets bevægelser'), caption: copy("We used the control panel to adjust movement and timing during prototyping.", 'Vi brugte kontrolpanelet til at justere bevægelse og timing under udviklingen.') },
    ],
    imageAlt: copy("Prototype of the shape-changing bathroom mirror", 'Prototype af badeværelsesspejlet, der skifter form'),
    intro: copy("This mirror uses movement and reflected light to communicate that someone is waiting outside a shared bathroom. Small ripples suggest someone is nearby, while stronger movements signal more urgency.", 'Spejlet bruger bevægelse og reflekteret lys til at vise, at nogen venter uden for et fælles badeværelse. Små bølger antyder, at nogen er i nærheden, mens større bevægelser signalerer, at det haster mere.'),
    challenge: copy("Knocking on a bathroom door can feel intrusive, but it can also be awkward to wait without knowing when the room will be free. We wanted to make someone’s presence noticeable while respecting the privacy of the person inside.", 'Det kan føles påtrængende at banke på badeværelsesdøren, men det kan også være akavet at vente uden at vide, hvornår rummet bliver ledigt. Vi ville gøre opmærksom på den, der ventede, og samtidig respektere privatlivet for personen indenfor.'),
    process: copy("We explored the door handle, floor mat and mirror before choosing the object people already look at during their bathroom routine. I helped build the working mirror, which uses a flexible reflective surface, four servos, hallway motion sensing and an LED strip. A browser-based control panel let us tune how far, how fast and in what rhythm the surface moved.", 'Vi undersøgte dørhåndtaget, gulvmåtten og spejlet og valgte den ting, folk alligevel kigger på, når de er på badeværelset. Jeg var med til at bygge det fungerende spejl med fleksibel spejlflade, fire servomotorer, bevægelsesregistrering i gangen og en LED-stribe. I et kontrolpanel i browseren kunne vi justere, hvor langt, hvor hurtigt og i hvilken rytme fladen bevægede sig.'),
    outcome: copy("In our prototype explorations, small rhythmic movements were often enough to make someone’s presence felt. Stronger deformations could feel more unsettling. The mirror received Prototype of the Year at the 2026 SOFA Awards at Aarhus University.", 'I vores forsøg med prototypen var små rytmiske bevægelser ofte nok til at fornemme, at nogen var der. Større deformationer kunne virke mere forstyrrende. Spejlet vandt prisen Prototype of the Year ved SOFA Awards 2026 på Aarhus Universitet.'),
    note: copy("University group project with Anton Emil Juhl and Lea Marie R. Nielsen.", 'Gruppeprojekt på universitetet med Anton Emil Juhl og Lea Marie R. Nielsen.'),
  },
  {
    title: copy('Graduation Poster 2026', 'Kandidatplakat 2026'),
    category: copy('Graphic design / Aarhus University', 'Grafisk design / Aarhus Universitet'),
    cardCategory: copy('Poster design', 'Plakatdesign'),
    summary: copy('A graduation poster for the 2026 IT Product Development master’s graduates at Aarhus University.', 'En dimissionsplakat for kandidaterne i IT-produktudvikling fra Aarhus Universitet i 2026.'),
    image: 'assets/projects/graduation-poster/cover.webp',
    imageFit: 'contain',
    imageAlt: copy('Graduation poster with a shopping cart full of objects beneath a bird and a disco ball', 'Dimissionsplakat med en indkøbsvogn fuld af genstande under en fugl og en diskokugle'),
    imageCaption: copy('The finished poster for the IT Product Development MSc Class of 2026.', 'Den færdige plakat til kandidaterne i IT-produktudvikling i 2026.'),
    intro: copy('I worked with Pernille Lund and Lea Nielsen on the 2026 graduation poster for the IT Product Development master’s graduates at Aarhus University.', 'Jeg lavede dimissionsplakaten for kandidaterne i IT-produktudvikling på Aarhus Universitet i 2026 sammen med Pernille Lund og Lea Nielsen.'),
    challenge: copy('We wanted the poster to bring back memories of studying together, from late nights debugging to the friendships that grew through shared projects.', 'Vi ville lave en plakat, der vækker minder om studietiden, fra sene aftener med fejlfinding til de venskaber, der voksede frem gennem fælles projekter.'),
    process: copy('We built the composition around a shopping cart filled with objects. The details give graduates things to spot and connect to their own memories of the programme.', 'Vi byggede kompositionen op omkring en indkøbsvogn fuld af genstande. Detaljerne giver kandidaterne noget at gå på opdagelse i og forbinde med deres egne minder fra studiet.'),
    outcome: copy('Aarhus University published the finished design in its graduation poster archive.', 'Aarhus Universitet offentliggjorde den færdige plakat i sit arkiv over dimissionsplakater.'),
    note: copy('Designed by Mads Sommer, Pernille Lund and Lea Nielsen.', 'Designet af Mads Sommer, Pernille Lund og Lea Nielsen.'),
    link: 'https://cs.au.dk/education/graduation/graduation-posters#c71315',
    linkLabel: copy('See the poster at Aarhus University ↗', 'Se plakaten hos Aarhus Universitet ↗'),
  },
  {
    category: copy('Multimodal Interaction', 'Multimodal interaktion'),
    summary: copy("A Battleship-inspired browser game with physical light and sound feedback for hybrid meetings.", 'Et browserspil inspireret af sænke slagskibe med fysisk lys og lyd til hybride møder.'),
    cardTitle: 'BrickBattle',
    title: copy("BrickBattle: A Multimodal Icebreaker for LEGO", 'BrickBattle: En multimodal icebreaker for LEGO'),
    role: copy('I built the browser interface, 3D-printed the kit and programmed the Arduino controls.', 'Jeg byggede brugerfladen, 3D-printede delene og programmerede Arduino-styringen.'),
    result: copy('In a simulated hybrid meeting, players responded best to light and sound together.', 'I vores simulerede hybridmøde fungerede lys og lyd sammen bedst for deltagerne.'),
    playable: 'brickbattle',
    videos: [
      { src: 'assets/projects/brickbattle/brickbattle.mp4', title: copy('BrickBattle prototype demo', 'Demonstration af BrickBattle-prototypen') },
    ],
    image: 'assets/projects/brickbattle/cover.webp',
    imageCaption: copy('The BrickBattle prototype in its simulated hybrid test setup.', 'BrickBattle-prototypen i opstillingen til vores simulerede hybride møder.'),
    gallery: [
      { src: 'assets/projects/brickbattle/brickbattle-hardware.jpg', alt: copy("Two brick-framed LED grids and two feedback towers connected to prototype electronics", 'To LED-gitre med klodsrammer og to tårne tilsluttet prototypens elektronik'), caption: copy("The physical kits for the two players.", 'Det fysiske udstyr til de to spillere.') },
      { src: 'assets/projects/brickbattle/brickbattle-interface.jpg', alt: copy("Browser interface with two game grids", 'Brugerflade i browseren med to spilleplader'), caption: copy("Players place bricks and choose a cell in the browser.", 'Spillerne placerer klodser og vælger et felt i browseren.') },
    ],
    imageAlt: copy("BrickBattle prototype for hybrid meetings", 'BrickBattle-prototype til hybride møder'),
    intro: copy("BrickBattle is a two-player icebreaker for hybrid meetings at The LEGO Group. Players place digital bricks and take turns guessing each other’s positions. They get feedback through matching LED boards, animated towers and sound.", 'BrickBattle er et kort spil for to personer, udviklet til hybride møder hos LEGO Group. Spillerne placerer digitale klodser og skiftes til at gætte hinandens placeringer. De får feedback på hver deres LED-plade og via animerede tårne og lyd.'),
    challenge: copy("When some people are in a meeting room and others join remotely, the people in the room pick up more social cues. We wanted to give both sides an active role and the same feedback during a short game before the meeting.", 'Når nogle sidder i mødelokalet, og andre deltager på afstand, opfanger deltagerne i rummet flere sociale signaler. Vi ville give begge sider en aktiv rolle og samme feedback i et kort spil før mødet.'),
    process: copy("I built the browser interface, designed and 3D-printed the physical components, and programmed the Arduino controls for the LED grid and feedback tower. Anton developed the game backend and led the study questionnaires. We compared light, sound and combined feedback with 14 participants in a simulated hybrid setup.", 'Jeg byggede brugerfladen i browseren, designede og 3D-printede de fysiske dele og programmerede Arduino-styringen til LED-gitteret og tårnet. Anton udviklede spillets backend og stod for undersøgelsens spørgeskemaer. Vi sammenlignede lys, lyd og kombinationen af de to med 14 deltagere i en simuleret hybridopstilling.'),
    outcome: copy("Sound was particularly helpful for noticing game events. Combining sound and light gave participants the strongest overall experience in our study. We tested in a simulated setup, so the next step would be to try it in real hybrid meetings.", 'Lyd hjalp især deltagerne med at opdage, hvad der skete i spillet. Kombinationen af lys og lyd gav den bedste samlede oplevelse i undersøgelsen. Vi testede i en simuleret opstilling, så næste skridt ville være at prøve spillet til rigtige hybride møder.'),
    note: copy("University group project with Anton Emil Juhl.", 'Gruppeprojekt på universitetet med Anton Emil Juhl.'),
  },
  {
    category: copy('Design as Products, Services, Systems and Experiences', 'Design som Produkter, Services, Systemer og Oplevelser'),
    summary: copy("A series of hair dryer redesigns exploring different design movements and a repairable alternative.", 'En række bud på en ny hårtørrer med afsæt i forskellige designretninger og et forslag, der kan repareres.'),
    cardTitle: copy('Hair Dryer Design Studies', 'Hårtørrer gennem tiden'),
    title: copy('Designing a Hair Dryer for Different Time Periods', 'Design af en hårtørrer gennem forskellige tidsperioder'),
    image: 'assets/projects/hair-dryer/cover.webp',
    imageCaption: copy('The Ulm School study shows variations on the same hair dryer concept.', 'Studiet af Ulm-skolen viser variationer over det samme hårtørrerkoncept.'),
    gallery: [
      { src: 'assets/projects/hair-dryer/dryer-bauhaus.jpg', alt: copy("Bauhaus-inspired hair dryer concept with geometric forms", 'Bauhaus-inspireret hårtørrer med geometriske former'), caption: copy("Bauhaus study: reducing the dryer to simple geometric forms.", 'Bauhaus-studie: Hårtørreren er kogt ned til simple geometriske former.') },
      { src: 'assets/projects/hair-dryer/dryer-post.webp', alt: copy("Postmodern hair dryer concept styled as a cigarette pack", 'Postmoderne hårtørrer udformet som en cigaretpakke'), caption: copy("Postmodernism study: the hair dryer and its accessories are styled as a pack of cigarettes.", 'Postmodernisme: Hårtørreren og dens tilbehør er udformet som en pakke cigaretter.') },
      { src: 'assets/projects/hair-dryer/dryer-eco-design.jpg', alt: copy("Eco-design proposal with a modular hair dryer and repair notes", 'Forslag til en modulær hårtørrer med noter om reparation'), caption: copy("Eco-design study: a dryer designed for repair and disassembly.", 'Økodesign: En hårtørrer, der er tænkt til at kunne repareres og skilles ad.') },
    ],
    imageAlt: copy("Hair dryer concepts from the design course", 'Hårtørrerkoncepter fra designfaget'),
    link: 'assets/projects/hair-dryer/design-as.pdf',
    linkLabel: copy('Open project PDF ↗', 'Åbn projektet som PDF ↗'),
    intro: copy("I used the hair dryer as a starting point for a series of design studies. Each one asked what would change if a different set of values shaped the same familiar appliance.", 'Jeg brugte hårtørreren som udgangspunkt for en række designstudier. I hvert studie undersøgte jeg, hvordan det velkendte apparat ville ændre sig, hvis andre værdier styrede designet.'),
    challenge: copy("A hair dryer has practical constraints: it needs to sit comfortably in the hand, direct airflow, and handle heat safely. I wanted to explore how different approaches to form, materials and use could change the experience of that everyday object.", 'En hårtørrer skal ligge godt i hånden, lede luften det rigtige sted hen og håndtere varme sikkert. Jeg ville undersøge, hvordan forskellige tilgange til form, materialer og brug ændrer oplevelsen af den samme hverdagsting.'),
    process: copy("I worked through Arts & Crafts, Bauhaus, Streamline, the Ulm School and Postmodernism using mood boards, sketches and concept renderings. I also explored the appliance through service design and analyzed an existing low-cost dryer to see what made it difficult to repair and recycle.", 'Jeg undersøgte Arts & Crafts, Bauhaus, Streamline, Ulm-skolen og postmodernismen gennem moodboards, skitser og visualiseringer. Jeg så også på hårtørreren gennem servicedesign og analyserede en eksisterende billig model for at se, hvad der gjorde den svær at reparere og genanvende.'),
    outcome: copy("The final portfolio shows how different design priorities change the same object. The eco-design proposal makes the trade-offs concrete: screwed construction, a washable filter and replaceable parts make the dryer easier to maintain and take apart.", 'Den færdige portfolio viser, hvordan forskellige designprioriteter ændrer den samme genstand. Økodesignet gør valgene konkrete: Skruer, et vaskbart filter og udskiftelige dele gør hårtørreren nemmere at vedligeholde og skille ad.'),
    note: copy("Individual design coursework, 2025.", 'Individuel opgave i designfaget, 2025.'),
  },
  {
    category: copy('Experimental Systems Development', 'Eksperimentel Systemudvikling'),
    summary: copy("A web app prototype that brings reservations, messages and lost property into one place for an Aarhus bar.", 'En webapp-prototype, der samler reservationer, beskeder og glemte sager for en bar i Aarhus.'),
    cardTitle: copy('The Vinstuen App', 'Vinstuens app'),
    title: copy('Designing an App for Vinstuen, Aarhus', 'Design af en app til Vinstuen i Aarhus'),
    videos: [
      { src: 'assets/projects/vinstuen/vinstuen.mp4?v=2', title: copy('Vinstuen app walkthrough', 'Gennemgang af Vinstuens app') },
    ],
    image: 'assets/projects/vinstuen/cover.webp',
    imageCaption: copy('A selection of screens from the Vinstuen app design.', 'Udvalgte skærmbilleder fra Vinstuens appdesign.'),
    imageAlt: copy("A group of mobile screens from the Vinstuen app design", 'Samling af mobilvisninger fra Vinstuens appdesign'),
    gallery: [
      { src: 'assets/projects/vinstuen/vinstuen-research.jpg', alt: copy("Sticky notes grouped on a wall", 'Sedler grupperet på en væg'), caption: copy("We grouped observations and interview notes to identify common needs.", 'Vi grupperede observationer og interviewnoter for at finde fælles behov.') },
      { src: 'assets/projects/vinstuen/vinstuen-implementation.jpg', alt: copy("Pairs of mobile app screens comparing Figma with the implemented app", 'Par af mobilvisninger, der sammenligner Figma med den færdige prototype'), caption: copy("From Figma to Flask: login, home and bartender profile screens.", 'Fra Figma til Flask: login, forside og bartenderprofil.') },
      { src: 'assets/projects/vinstuen/vinstuen-contact.jpg', alt: copy("Contact view with reservations, messages and lost-property items", 'Kontaktvisning med reservationer, beskeder og glemte sager'), caption: copy("The staff view brings common guest requests together.", 'Medarbejdernes visning samler de mest almindelige henvendelser fra gæsterne.') },
    ],
    intro: copy("We designed a web app for Vinstuen, a bar in Aarhus. It gives bartenders a way to manage reservations, messages and lost property, and gives guests access to bartender profiles and drinks.", 'Vi designede en webapp til Vinstuen, en bar i Aarhus. Bartenderne kan håndtere reservationer, beskeder og glemte sager, mens gæsterne kan se bartenderprofiler og drinks.'),
    challenge: copy("Guest requests came through different channels, making them easy to lose track of between shifts. We wanted to give staff a shared overview while keeping the personal character of the bar.", 'Gæsternes henvendelser kom ind ad flere kanaler, så det var let at miste overblikket mellem vagterne. Vi ville give personalet et fælles overblik og samtidig bevare barens personlige præg.'),
    process: copy("We observed work at Vinstuen, interviewed staff and ran a Future Workshop with bartenders. We turned those insights into Figma wireframes, then built a working Flask and SQLite prototype with separate staff and guest views.", 'Vi observerede arbejdet på Vinstuen, interviewede personalet og lavede et fremtidsværksted med bartenderne. Vi omsatte deres input til skitser i Figma og byggede en fungerende prototype i Flask og SQLite med separate visninger til personale og gæster.'),
    outcome: copy("Four bartenders evaluated the prototype. They saw value in bringing reservations, messages and lost property together, and wanted to reply directly to lost-property reports. They liked the personal profiles, while the drinks leaderboard drew mixed reactions.", 'Fire bartendere evaluerede prototypen. De kunne se værdien af at samle reservationer, beskeder og glemte sager og ville gerne kunne svare direkte på henvendelser om glemte sager. De kunne lide profilerne, mens ranglisten over drinks fik blandede reaktioner.'),
    note: copy("Experimental Systems Development group project, 2025. Developed with Anton Juhl, Marie Olesen and Pernille Lund.", 'Gruppeprojekt i Eksperimentel Systemudvikling, 2025. Udviklet med Anton Juhl, Marie Olesen og Pernille Lund.'),
  },
  {
    category: copy('Physical Computing', 'Fysisk computing'),
    summary: copy("A physical code-breaking game where solving a four-color sequence unlocks a vault.", 'Et fysisk spil, hvor man skal knække en kode på fire farver for at åbne en boks.'),
    cardTitle: 'ColorVault',
    title: copy("ColorVault: Designing and Building a Toy", 'ColorVault: Design og bygning af et stykke legetøj'),
    playable: 'colorvault',
    videos: [
      { src: 'assets/projects/colorvault/colorvault-from-90s.mp4', title: copy('ColorVault prototype demo', 'Demonstration af ColorVault-prototypen'), portrait: true },
    ],
    image: 'assets/projects/colorvault/cover.webp',
    imageCaption: copy("The ColorVault prototype with its display, vault door and colored blocks.", 'ColorVault-prototypen med display, boksdør og farvede klodser.'),
    imageAlt: copy("Two views of the completed ColorVault toy", 'Den færdige ColorVault-prototype set fra to vinkler'),
    gallery: [
      { src: 'assets/projects/colorvault/colorvault-exploded.jpg', alt: copy("Exploded model of the ColorVault enclosure", 'Eksploderet model af ColorVaults kabinet'), caption: copy("The enclosure laid out as an exploded model.", 'Kabinettets enkelte dele vist i en eksploderet model.') },
      { src: 'assets/projects/colorvault/colorvault-door.jpg', alt: copy("Close-up of the vault door and decorative gears", 'Nærbillede af boksdøren og de dekorative tandhjul'), caption: copy("A close-up of the vault door and gears.", 'Boksdøren og tandhjulene tæt på.') },
      { src: 'assets/projects/colorvault/colorvault-blocks.jpg', alt: copy("Colored blocks arranged in the black input tray", 'Farvede klodser placeret i en sort bakke'), caption: copy("Players arrange colored blocks to enter their guesses.", 'Spillerne placerer farvede klodser i bakken for at indtaste deres gæt.') },
    ],
    intro: copy("ColorVault is a puzzle toy for ages ten and up, inspired by Mastermind. Players place four colored blocks to guess a hidden sequence. The display reports how many colors are correct and how many are in the right positions. Solving the code unlocks the vault.", 'ColorVault er et puslespil for børn fra ti år, inspireret af Mastermind. Man placerer fire farvede klodser for at gætte en skjult kombination. Displayet fortæller, hvor mange farver der er rigtige, og hvor mange der står på den rigtige plads. Når koden er knækket, åbner boksen.'),
    challenge: copy("We wanted a physical toy that rewards reasoning and pattern recognition. Players needed enough feedback to make their next guess while still having a puzzle to solve.", 'Vi ville lave et fysisk stykke legetøj, der belønner logik og mønstergenkendelse. Spillerne skulle have nok feedback til at gætte igen og stadig have noget at regne ud.'),
    process: copy("I helped build the physical vault and turn the game rules into a working prototype with four color sensors, a display and a motorized lock. Two microcontrollers split the work of reading the blocks and controlling the game.", 'Jeg var med til at bygge boksen og omsætte spillereglerne til en prototype med fire farvesensorer, et display og en motoriseret lås. To mikrocontrollere deler arbejdet med at aflæse klodserne og styre spillet.'),
    outcome: copy("We built a working prototype that turns a correct guess into a physical reward: the vault opens. The project ended before testing with children, so the clarity of the interface and the reliability of the color readings were still open questions.", 'Vi byggede en fungerende prototype, hvor et rigtigt gæt giver en fysisk belønning: Boksen åbner. Projektet sluttede før test med børn, så vi manglede stadig at undersøge, hvor let spillet er at forstå, og hvor pålideligt det aflæser farverne.'),
    note: copy("Physical Computing group project, 2024. Developed with Anton Juhl.", 'Gruppeprojekt i fysisk computing, 2024. Udviklet med Anton Juhl.'),
  },
  {
    category: copy('IT Product Design Project', 'IT Produktdesignprojekt'),
    summary: copy("An RFID-enabled shelf that helps ceramicists find the right glaze and return buckets to the right spot.", 'En hylde med RFID, der hjælper keramikere med at finde den rigtige glasur og sætte spanden tilbage på plads.'),
    cardTitle: 'GlazeMate',
    title: copy('GlazeMate: Organizing Ceramic Glazes', 'GlazeMate: Orden i keramikglasurerne'),
    videos: [
      { src: 'assets/projects/glazemate/glazemate-web.mp4', title: copy('GlazeMate prototype demo', 'Demonstration af GlazeMate-prototypen'), portrait: true },
    ],
    image: 'assets/projects/glazemate/cover.webp',
    imageCaption: copy('The GlazeMate system for organizing ceramic glazes.', 'GlazeMate-systemet til at holde styr på glasurer.'),
    imageAlt: copy("Glaze buckets stored in the GlazeMate shelf prototype", 'Glasurspande på GlazeMate-hylden'),
    gallery: [
      { src: 'assets/projects/glazemate/glazemate-workshop.jpg', alt: copy("Shelves with many glaze containers in the ceramics workshop", 'Hylder med mange glasurbeholdere i keramikværkstedet'), caption: copy("The existing glaze storage at Uldum Højskole.", 'Den eksisterende opbevaring af glasurer på Uldum Højskole.') },
      { src: 'assets/projects/glazemate/glazemate-rfid.jpg', alt: copy("Close-up of the RFID reader hardware", 'Nærbillede af RFID-læseren'), caption: copy("The RFID reader checks which bucket has been returned.", 'RFID-læseren genkender den spand, der er sat tilbage.') },
      { src: 'assets/projects/glazemate/glazemate-interface.jpg', alt: copy("Website listing ceramic glaze options", 'Hjemmeside med et udvalg af keramikglasurer'), caption: copy("Selecting a glaze on the website lights up its position on the shelf.", 'Når man vælger en glasur på hjemmesiden, lyser dens plads på hylden op.') },
    ],
    intro: copy("GlazeMate helps people find and return glaze buckets at a shared ceramics workshop. Pick a glaze on the website and its shelf position lights up. When you return it, green or red feedback tells you if it is in the right spot.", 'GlazeMate hjælper brugerne i et fælles keramikværksted med at finde og sætte glasurspande tilbage. Når man vælger en glasur på hjemmesiden, lyser dens plads op på hylden. Når man sætter spanden tilbage, viser grønt eller rødt lys, om den står rigtigt.'),
    challenge: copy("Students at Uldum Højskole spent time searching shelves for particular glazes, while teachers had to keep the shared storage organized. We wanted to make the right bucket and its place on the shelf easier to find.", 'Elever på Uldum Højskole brugte tid på at lede efter bestemte glasurer, mens underviserne skulle holde orden i den fælles opbevaring. Vi ville gøre det lettere at finde både spanden og dens plads på hylden.'),
    process: copy("We observed a ceramics class and interviewed students and the teacher. I helped build the working shelf prototype, which combines tagged buckets, RFID readers, ESP32 controllers and LEDs with a website for selecting glazes.", 'Vi observerede keramikundervisningen og interviewede elever og underviseren. Jeg var med til at bygge en fungerende hylde med mærkede spande, RFID-læsere, ESP32-kort og lysdioder. Glasuren vælges på en hjemmeside.'),
    outcome: copy("Two former ceramics students tried the prototype and found it fairly easy to use. They said they would have liked to have it in class. The next steps were to improve the website and find a cheaper hardware setup for a full workshop.", 'To tidligere keramikelever prøvede prototypen og syntes, at den var forholdsvis let at bruge. De ville gerne have haft den i undervisningen. Næste skridt var at forbedre hjemmesiden og finde en billigere løsning til et helt værksted.'),
    note: copy("IT Product Design group project. Developed with Anton Juhl, Emma Jespersen and Lea Nielsen.", 'Gruppeprojekt i IT-produktdesign. Udviklet med Anton Juhl, Emma Jespersen og Lea Nielsen.'),
  },
  {
    category: copy('Fundamentals of IT Product Design', 'Grundlæggende IT-produktdesign'),
    summary: copy("A planter-shaped study lamp with a pull-leaf dimmer, inspired by LynFabrikken’s rooftop terrace.", 'En studielampe formet som en plantekasse med lysdæmper i et blad, inspireret af LynFabrikkens tagterrasse.'),
    title: copy('Study Lamp for LynFabrikken', 'Studielampe til LynFabrikken'),
    videos: [
      { src: 'assets/projects/lynfabrikken-lamp/lynfabrikken-lamp.mp4', title: copy('LynFabrikken study lamp demo', 'Demonstration af studielampen til LynFabrikken') },
    ],
    image: 'assets/projects/lynfabrikken-lamp/cover.webp',
    imageCaption: copy('The study lamp prototype at LynFabrikken.', 'Prototypen af studielampen hos LynFabrikken.'),
    imageAlt: copy("The suspended planter-shaped lamp with greenery and spotlights", 'Den ophængte plantekasseformede lampe med planter og spots'),
    gallery: [
      { src: 'assets/projects/lynfabrikken-lamp/lynfabrikken-lamp-process.jpg', alt: copy("Collage of observations, sketches and early tests of the leaf-shaped control", 'Collage med observationer, skitser og tidlige forsøg med det bladformede greb'), caption: copy("From observations at LynFabrikken to testing the leaf-shaped pull control.", 'Fra observationer hos LynFabrikken til forsøg med at trække i bladet.') },
    ],
    intro: copy("We designed a study lamp for LynFabrikken, a café and study spot. The prototype brings the feel of its planted rooftop terrace indoors with three spotlights, greenery and a leaf-shaped pull control.", 'Vi designede en studielampe til LynFabrikken, en café og et sted at læse. Prototypen tager noget af stemningen fra den grønne tagterrasse med indenfor med tre spots, planter og et bladformet greb.'),
    challenge: copy("We wanted to add light for studying while keeping the relaxed atmosphere people liked about the café. The control also needed to make it clear that the leaf could be pulled.", 'Vi ville give bedre lys til at læse og arbejde ved og samtidig bevare den afslappede stemning, som gæsterne satte pris på. Betjeningen skulle også gøre det tydeligt, at man kunne trække i bladet.'),
    process: copy("We observed the space and interviewed two visitors. After grouping our observations and sketching alternatives, I helped build the planter-shaped lamp. A sliding potentiometer sits inside the foam leaf, and a downward-pointing wooden arrow shows how to move it.", 'Vi observerede stedet og interviewede to gæster. Efter at have grupperet observationerne og skitseret alternativer var jeg med til at bygge lampen. Inde i skumbladet sidder et skydepotentiometer, og en lille træpil viser, hvilken vej man skal trække.'),
    outcome: copy("We built the lamp with three adjustable spots and a string of lights for softer background lighting. One spotlight was unreliable, and the dimmer responded with a delay. A further iteration would make the brightness respond immediately and make the pull control clearer.", 'Vi byggede lampen med tre justerbare spots og en lyskæde til blødere baggrundslys. Ét spot virkede ustabilt, og lysdæmperen reagerede med forsinkelse. I en ny version ville vi få lysstyrken til at reagere med det samme og gøre grebet tydeligere.'),
    note: copy("IT Product Design group project. Developed with Anton Juhl, Lea Nilsen and Victoria Divya Pilegaard Thomsen.", 'Gruppeprojekt i IT-produktdesign. Udviklet med Anton Juhl, Lea Nilsen og Victoria Divya Pilegaard Thomsen.'),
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

if (site.favicon) {
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.href = site.favicon;
  document.head.append(icon);
}

const placeholderImage = 'assets/site/project-placeholder.svg';
function placeholderSource() {
  return `${placeholderImage}#${language}`;
}
// Work og Voluntary Work deler kortskabelon og casevindue.
if (page === 'work' || page === 'volunteer') {
  document.body.insertAdjacentHTML('beforeend', `
  <template id="project-card">
    <article class="project">
      <img class="project-image" alt="">
      <p class="project-type"></p>
      <div class="project-copy">
        <h3><button type="button" aria-haspopup="dialog"><span class="case-chevron" aria-hidden="true"></span></button></h3>
        <p></p>
      </div>
    </article>
  </template>

  <dialog class="case-dialog" id="caseDialog" aria-labelledby="caseTitle">
    <div class="dialog-head">
      <button type="button" id="closeDialog" autofocus><span id="case-close-label"></span> <span aria-hidden="true">×</span></button>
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
  image.src = project.image || firstPhoto?.src || placeholderSource();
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

function projectId(project) {
  return project.playable || project.image?.match(/^assets\/projects\/([^/]+)\//)?.[1];
}

function renderProjects(projects, grid, eagerCount = 0, featured = false) {
  grid.replaceChildren();
  for (const [index, project] of projects.entries()) {
    const card = cardTemplate.content.cloneNode(true);
    const id = projectId(project);
    if (id) card.querySelector('.project').id = id;
    const image = card.querySelector('img');
    if (project.imageFit === 'contain') image.classList.add('project-image-contained');
    image.loading = index < eagerCount ? 'eager' : 'lazy';
    image.decoding = 'async';
    setProjectImage(image, project);
    const coverArrow = !project.image && project.gallery?.[0]?.arrow;
    if (coverArrow) annotatePhoto(image, coverArrow, 'slice');
    card.querySelector('.project-type').textContent = project.cardCategory || project.category;
    card.querySelector('.project-copy p').textContent = featured ? project.role : project.summary;

    const button = card.querySelector('.project-copy button');
    button.prepend(`${project.cardTitle || project.title} `);
    button.addEventListener('click', () => openProject(project, button));
    if (project.playable) {
      const play = document.createElement('button');
      play.type = 'button';
      play.className = 'project-play';
      play.setAttribute('aria-haspopup', 'dialog');
      play.textContent = project.playable === 'colorvault'
        ? text(copy('Play ColorVault ↗', 'Spil ColorVault ↗'))
        : text(copy('Play BrickBattle ↗', 'Spil BrickBattle ↗'));
      play.addEventListener('click', () => {
        openProject(project, play);
        focusProjectGame();
      });
      card.querySelector('.project').append(play);
    }
    grid.append(card);
  }
}

function focusProjectGame() {
  const heading = caseBody.querySelector('.project-mini-game h3');
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  const header = dialog.querySelector('.dialog-head');
  dialog.scrollTop += heading.getBoundingClientRect().top - header.getBoundingClientRect().bottom - 12;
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
    image.src = photo.src === placeholderImage ? placeholderSource() : photo.src;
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
    video.setAttribute('aria-label', clip.title || text(ui.video));
    if (clip.poster) video.poster = clip.poster;

    if (clip.captions) {
      const track = document.createElement('track');
      track.kind = 'captions';
      track.src = clip.captions;
      track.srclang = clip.captionsLang || 'en';
      track.label = clip.captionsLabel || text(ui.captions);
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

const vaultColors = [
  { key: 'A', name: copy('Pink', 'Pink'), fill: '#ff9dcb' },
  { key: 'B', name: copy('Blue', 'Blå'), fill: '#9ed3ff' },
  { key: 'C', name: copy('Yellow', 'Gul'), fill: '#ffe080' },
  { key: 'D', name: copy('Green', 'Grøn'), fill: '#a8e7ae' },
  { key: 'E', name: copy('Purple', 'Lilla'), fill: '#c4b1f5' },
  { key: 'F', name: copy('Orange', 'Orange'), fill: '#ffb28e' },
];
const vaultCodeLength = 4;
const vaultAttempts = 8;

function scoreVaultGuess(code, guess) {
  let exact = 0;
  const unused = [];
  const misplaced = [];
  for (const [index, color] of code.entries()) {
    if (color === guess[index]) {
      exact++;
    } else {
      unused.push(color);
      misplaced.push(guess[index]);
    }
  }
  let elsewhere = 0;
  for (const color of misplaced) {
    const index = unused.indexOf(color);
    if (index === -1) continue;
    unused.splice(index, 1);
    elsewhere++;
  }
  return { exact, elsewhere };
}

function createColorVault() {
  const label = (en, da) => text(copy(en, da));
  const game = document.createElement('section');
  game.className = 'project-mini-game vault-game';
  game.setAttribute('aria-labelledby', 'vault-title');
  game.innerHTML = `
    <h3 id="vault-title">${label('Play ColorVault', 'Spil ColorVault')}</h3>
    <p id="vault-rules">${label(
      'Drag four different blocks into the slots, or use Tab and Enter to add them. You have eight guesses. Each guess shows how many colors are in the right place and how many belong somewhere else.',
      'Træk fire forskellige klodser ind i felterne, eller vælg dem med Tab og Enter. Du har otte gæt. Efter hvert gæt kan du se, hvor mange farver der står rigtigt, og hvor mange der hører til på en anden plads.',
    )}</p>
    <div class="vault-layout">
      <div class="vault-shell" aria-hidden="true">
        <div class="vault-interior"><span>★</span></div>
        <div class="vault-door"><span class="vault-wheel"></span></div>
      </div>
      <form class="vault-controls" aria-describedby="vault-rules">
        <div class="vault-display">
          <div class="vault-slots" role="group" aria-label="${label('Your guess', 'Dit gæt')}"></div>
          <p class="vault-status" role="status" aria-atomic="true"></p>
        </div>
        <div class="vault-palette" role="group" aria-label="${label('Choose a color', 'Vælg en farve')}"></div>
        <div class="vault-actions">
          <button type="submit" class="vault-submit" disabled>${label('Check guess', 'Tjek gæt')}</button>
          <button type="button" class="vault-undo" disabled>${label('Remove last', 'Fjern sidste')}</button>
          <button type="button" class="vault-reset">${label('New code', 'Ny kode')}</button>
        </div>
      </form>
    </div>
    <div class="vault-reveal" hidden>
      <strong>${label('The code:', 'Koden:')}</strong>
      <div class="vault-solution"></div>
    </div>
    <ol class="vault-history" aria-label="${label('Previous guesses', 'Tidligere gæt')}" hidden></ol>`;
  const form = game.querySelector('form');
  const slots = game.querySelector('.vault-slots');
  const palette = game.querySelector('.vault-palette');
  const status = game.querySelector('.vault-status');
  const submit = game.querySelector('.vault-submit');
  const undo = game.querySelector('.vault-undo');
  const reset = game.querySelector('.vault-reset');
  const history = game.querySelector('.vault-history');
  const reveal = game.querySelector('.vault-reveal');
  let code;
  let guess;
  let attempts;
  let finished;
  let drag = null;

  function showColor(element, color) {
    element.classList.add('vault-block');
    element.style.setProperty('--block', color.fill);
    element.textContent = color.key;
    element.setAttribute('aria-label', text(color.name));
  }

  function makeBlock(color) {
    const block = document.createElement('span');
    block.setAttribute('role', 'img');
    showColor(block, color);
    return block;
  }

  function updateGuess() {
    slots.replaceChildren(...guess.map((color, index) => {
      const slot = document.createElement('span');
      slot.className = 'vault-empty';
      slot.dataset.vaultSlot = index;
      if (color) {
        slot.append(makeBlock(color));
        slot.addEventListener('pointerdown', event => beginDrag(event, color, index));
      } else {
        slot.setAttribute('aria-hidden', 'true');
        slot.textContent = index + 1;
      }
      return slot;
    }));
    submit.disabled = finished || guess.includes(null);
    undo.disabled = finished || !guess.some(Boolean);
    for (const [index, button] of Array.from(palette.children).entries()) {
      button.disabled = finished || guess.includes(vaultColors[index]);
    }
  }

  function slotAt(event) {
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-vault-slot]');
    return slots.contains(target) ? target : null;
  }

  function moveDrag(event) {
    if (drag?.pointer !== event.pointerId) return;
    drag.ghost.style.left = `${event.clientX}px`;
    drag.ghost.style.top = `${event.clientY}px`;
    drag.target?.classList.remove('vault-drop-target');
    drag.target = slotAt(event);
    drag.target?.classList.add('vault-drop-target');
  }

  function finishDrag(event) {
    if (drag?.pointer !== event.pointerId) return;
    const target = event.type === 'pointerup' ? slotAt(event) : null;
    const { color, source, ghost } = drag;
    drag.target?.classList.remove('vault-drop-target');
    ghost.remove();
    drag = null;
    if (!target || finished) return;
    const index = Number(target.dataset.vaultSlot);
    if (source !== null) guess[source] = guess[index];
    guess[index] = color;
    updateGuess();
  }

  function beginDrag(event, color, source = null) {
    if (event.button !== 0 || drag || finished) return;
    event.preventDefault();
    const ghost = makeBlock(color);
    ghost.classList.add('vault-drag-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    game.append(ghost);
    drag = { pointer: event.pointerId, color, source, ghost, target: null };
    event.currentTarget.setPointerCapture(event.pointerId);
    moveDrag(event);
  }

  game.addEventListener('pointermove', moveDrag);
  game.addEventListener('pointerup', finishDrag);
  game.addEventListener('pointercancel', finishDrag);
  game.addEventListener('lostpointercapture', finishDrag);

  for (const color of vaultColors) {
    const button = document.createElement('button');
    button.type = 'button';
    showColor(button, color);
    button.title = text(color.name);
    button.addEventListener('pointerdown', event => beginDrag(event, color));
    button.addEventListener('click', event => {
      const empty = guess.indexOf(null);
      if (event.detail !== 0 || finished || empty === -1 || guess.includes(color)) return;
      guess[empty] = color;
      updateGuess();
      (submit.disabled ? palette.querySelector('button:enabled') : submit).focus();
    });
    palette.append(button);
  }

  function startRound() {
    const available = [...vaultColors];
    code = Array.from({ length: vaultCodeLength }, () =>
      available.splice(Math.floor(Math.random() * available.length), 1)[0],
    );
    guess = Array(vaultCodeLength).fill(null);
    attempts = 0;
    finished = false;
    game.classList.remove('vault-unlocked');
    history.replaceChildren();
    history.hidden = true;
    reveal.hidden = true;
    status.textContent = label('8 guesses left.', '8 gæt tilbage.');
    updateGuess();
  }

  reset.addEventListener('click', () => {
    startRound();
    palette.firstElementChild.focus();
  });
  undo.addEventListener('click', () => {
    guess[guess.findLastIndex(Boolean)] = null;
    updateGuess();
    if (undo.disabled) palette.firstElementChild.focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (finished || guess.includes(null)) return;
    const { exact, elsewhere } = scoreVaultGuess(code, guess);
    const left = vaultAttempts - ++attempts;
    const won = exact === vaultCodeLength;
    const feedback = label(
      `${exact} in the right place, ${elsewhere} in the wrong place.`,
      `${exact} på rette plads, ${elsewhere} på forkert plads.`,
    );
    const row = document.createElement('li');
    const blocks = document.createElement('div');
    blocks.className = 'vault-history-blocks';
    blocks.append(...guess.map(makeBlock));
    const result = document.createElement('span');
    result.textContent = feedback;
    row.append(blocks, result);
    history.prepend(row);
    history.hidden = false;

    finished = won || left === 0;
    if (finished) {
      game.classList.toggle('vault-unlocked', won);
      reveal.querySelector('.vault-solution').replaceChildren(...code.map(makeBlock));
      reveal.hidden = false;
      status.textContent = won
        ? label('Code cracked! The vault is open.', 'Koden er knækket! Boksen er åben.')
        : label('Out of guesses. The vault stays locked.', 'Du har brugt alle dine gæt. Boksen forbliver låst.');
      reset.focus();
    } else {
      status.textContent = `${feedback} ${label(
        left === 1 ? '1 guess left.' : `${left} guesses left.`,
        left === 1 ? '1 gæt tilbage.' : `${left} gæt tilbage.`,
      )}`;
      guess = Array(vaultCodeLength).fill(null);
    }
    updateGuess();
    if (!finished) palette.firstElementChild.focus();
  });

  startRound();
  return game;
}

const brickBoardSize = 5;
const brickShipLengths = [3, 2, 1];
const brickCount = brickShipLengths.reduce((total, length) => total + length, 0);
let brickAudio;

function brickShipCells(start, length, vertical, occupied) {
  const axis = vertical ? Math.floor(start / brickBoardSize) : start % brickBoardSize;
  if (axis + length > brickBoardSize) return [];
  const step = vertical ? brickBoardSize : 1;
  const cells = Array.from({ length }, (_, index) => start + index * step);
  return cells.some(cell => occupied.has(cell)) ? [] : cells;
}

function playBrickCue(hit, delay = 0) {
  if (brickAudio?.state !== 'running') return;
  const start = brickAudio.currentTime + delay;
  const duration = hit ? .46 : .28;
  const buffer = brickAudio.createBuffer(1, Math.ceil(brickAudio.sampleRate * duration), brickAudio.sampleRate);
  const samples = buffer.getChannelData(0);
  let low = 0;
  for (let index = 0; index < samples.length; index++) {
    const time = index / brickAudio.sampleRate;
    const noise = Math.random() * 2 - 1;
    low += .08 * (noise - low);
    if (hit) {
      const thump = Math.sin(2 * Math.PI * (72 * time - 30 * time * time));
      samples[index] = (thump * .3 + low * .9 + noise * .14) * Math.exp(-9 * time) * Math.min(1, time * 600);
    } else {
      const droplets = Math.sin(2 * Math.PI * (490 * time - 850 * time * time));
      samples[index] = (noise * .28 + droplets * .07) * Math.exp(-15 * time) * Math.min(1, time * 180);
    }
  }
  const cue = brickAudio.createBufferSource();
  cue.buffer = buffer;
  cue.connect(brickAudio.destination);
  cue.onended = () => cue.disconnect();
  cue.start(start);
}

function createBrickBattle() {
  const label = (en, da) => text(copy(en, da));
  const game = document.createElement('section');
  game.className = 'project-mini-game brick-game';
  game.setAttribute('aria-labelledby', 'brickbattle-title');
  game.innerHTML = `
    <h3 id="brickbattle-title" tabindex="-1">${label('Play BrickBattle', 'Spil BrickBattle')}</h3>
    <p>${label(
      'Place your three ships, then find the computer’s fleet before it finds yours. Pick a square to shoot. The computer shoots back, and the light tower shows what happened.',
      'Placér dine tre skibe, og find så computerens flåde, før den finder din. Vælg et felt for at skyde. Computeren skyder tilbage, og lystårnet viser, hvad der skete.',
    )}</p>
    <div class="brick-actions brick-placement">
      <button type="button" class="brick-rotate"></button>
      <span class="brick-next"></span>
    </div>
    <div class="brick-layout">
      <div class="brick-board-panel">
        <h4 id="brick-opponent-title">${label('Computer’s board', 'Computerens plade')}</h4>
        <div class="brick-board brick-opponent" role="group" aria-labelledby="brick-opponent-title"></div>
      </div>
      <div class="brick-tower" aria-hidden="true">
        <span class="brick-lamp" data-lamp="player"></span>
        <span class="brick-lamp" data-lamp="computer"></span>
        <span class="brick-tower-base"></span>
      </div>
      <div class="brick-board-panel brick-player-panel">
        <h4 id="brick-player-title">${label('Your board', 'Din plade')}</h4>
        <div class="brick-board brick-player" role="group" aria-labelledby="brick-player-title"></div>
      </div>
    </div>
    <div class="brick-display" role="status" aria-atomic="true">
      <p class="brick-status"></p>
      <p class="brick-score"></p>
    </div>
    <div class="brick-actions">
      <button type="button" class="brick-sound" aria-pressed="false">${label('Sound', 'Lyd')}</button>
      <button type="button" class="brick-reset">${label('New round', 'Ny runde')}</button>
    </div>`;

  const opponentBoard = game.querySelector('.brick-opponent');
  const playerBoard = game.querySelector('.brick-player');
  const status = game.querySelector('.brick-status');
  const score = game.querySelector('.brick-score');
  const sound = game.querySelector('.brick-sound');
  const placement = game.querySelector('.brick-placement');
  const rotate = game.querySelector('.brick-rotate');
  const next = game.querySelector('.brick-next');
  const lamps = [game.querySelector('[data-lamp="player"]'), game.querySelector('[data-lamp="computer"]')];
  const positions = Array.from({ length: brickBoardSize ** 2 }, (_, index) => index);
  const enemyTiles = [];
  const ownTiles = [];
  let enemyBricks;
  let ownBricks;
  let playerShots;
  let computerChoices;
  let playerHits;
  let computerHits;
  let finished;
  let shipIndex;
  let vertical;
  let soundOn = false;

  function drawCell(choices) {
    return choices.splice(Math.floor(Math.random() * choices.length), 1)[0];
  }

  function placeFleet() {
    const fleet = new Map();
    for (const length of brickShipLengths) {
      const candidates = positions.flatMap(start => [false, true]
        .map(direction => brickShipCells(start, length, direction, fleet))
        .filter(cells => cells.length));
      for (const cell of drawCell(candidates)) fleet.set(cell, length);
    }
    return fleet;
  }

  function paintTile(tile, index, state, mark) {
    const coordinate = `${String.fromCharCode(65 + index % brickBoardSize)}${Math.floor(index / brickBoardSize) + 1}`;
    tile.textContent = coordinate;
    tile.dataset.state = state;
    tile.setAttribute('aria-label', mark ? `${coordinate}: ${mark}` : coordinate);
  }

  function updateScore() {
    score.textContent = label(
      `Hits: You ${playerHits}/${brickCount} · Computer ${computerHits}/${brickCount}`,
      `Træffere: Dig ${playerHits}/${brickCount} · Computer ${computerHits}/${brickCount}`,
    );
  }

  function markShot(tile, index, hit) {
    paintTile(tile, index, hit ? 'hit' : 'miss', hit ? label('Hit', 'Træffer') : label('Miss', 'Forbi'));
  }

  function updatePlacement() {
    const length = brickShipLengths[shipIndex];
    placement.hidden = !length;
    game.classList.toggle('brick-placing', Boolean(length));
    rotate.textContent = vertical
      ? label('Vertical ↕', 'Lodret ↕')
      : label('Horizontal ↔', 'Vandret ↔');
    rotate.disabled = length === 1;
    next.textContent = length ? label(
      `Place the ${length}-square ship on your board.`,
      `Placér skibet på ${length} ${length === 1 ? 'felt' : 'felter'} på din plade.`,
    ) : '';
    for (const index of positions) {
      const own = ownBricks.get(index);
      paintTile(ownTiles[index], index, own ? 'brick' : 'empty', own ? label(`${own}-square ship`, `Skib på ${own} ${own === 1 ? 'felt' : 'felter'}`) : '');
      ownTiles[index].dataset.ship = own || '';
      if (length) enemyTiles[index].setAttribute('aria-disabled', 'true');
      else enemyTiles[index].removeAttribute('aria-disabled');
      enemyTiles[index].tabIndex = length ? -1 : 0;
      ownTiles[index].tabIndex = length ? 0 : -1;
      ownTiles[index].setAttribute('aria-disabled', String(!length));
    }
    status.textContent = length
      ? label('Choose the first square on your board.', 'Vælg det første felt på din plade.')
      : label('Your fleet is ready. Choose a square on the computer’s board.', 'Din flåde er klar. Vælg et felt på computerens plade.');
  }

  function previewShip(index) {
    const length = brickShipLengths[shipIndex];
    const cells = length && index !== null ? brickShipCells(index, length, vertical, ownBricks) : [];
    for (const [position, tile] of ownTiles.entries()) {
      tile.classList.toggle('brick-preview', cells.includes(position));
    }
  }

  function placeShip(index) {
    const length = brickShipLengths[shipIndex];
    if (!length) return;
    const cells = brickShipCells(index, length, vertical, ownBricks);
    if (!cells.length) {
      status.textContent = label('The ship must fit without overlapping another ship.', 'Skibet skal være inden for pladen og må ikke overlappe et andet skib.');
      return;
    }
    for (const cell of cells) ownBricks.set(cell, length);
    shipIndex++;
    previewShip(null);
    updatePlacement();
    if (!brickShipLengths[shipIndex]) enemyTiles[0].focus();
  }

  function startRound() {
    enemyBricks = placeFleet();
    ownBricks = new Map();
    shipIndex = 0;
    vertical = false;
    playerShots = new Set();
    computerChoices = [...positions];
    playerHits = 0;
    computerHits = 0;
    finished = false;
    for (const index of positions) {
      paintTile(enemyTiles[index], index, 'empty');
    }
    for (const lamp of lamps) lamp.dataset.signal = 'idle';
    previewShip(null);
    updatePlacement();
    updateScore();
  }

  function shoot(index) {
    if (brickShipLengths[shipIndex] || finished || playerShots.has(index)) return;
    playerShots.add(index);
    const hit = enemyBricks.has(index);
    playerHits += Number(hit);
    markShot(enemyTiles[index], index, hit);
    enemyTiles[index].setAttribute('aria-disabled', 'true');
    lamps[0].dataset.signal = hit ? 'hit' : 'miss';
    lamps[1].dataset.signal = 'idle';

    const won = playerHits === brickCount;
    const playerResult = hit ? label('You hit a ship.', 'Du ramte et skib.') : label('You missed.', 'Du skød forbi.');
    let computerResult = '';
    let computerHit;
    if (!won) {
      const reply = drawCell(computerChoices);
      computerHit = ownBricks.has(reply);
      computerHits += Number(computerHit);
      markShot(ownTiles[reply], reply, computerHit);
      lamps[1].dataset.signal = computerHit ? 'hit' : 'miss';
      computerResult = computerHit ? label('The computer hit one of yours.', 'Computeren ramte en af dine.') : label('The computer missed.', 'Computeren skød forbi.');
    }

    finished = won || computerHits === brickCount;
    status.textContent = won
      ? label('You win! You hit every part of the computer’s fleet.', 'Du vinder! Du ramte alle felter i computerens flåde.')
      : finished
        ? label('The computer wins. It hit your whole fleet.', 'Computeren vinder. Den ramte hele din flåde.')
        : `${playerResult} ${computerResult}`;
    if (finished) {
      for (const tile of enemyTiles) tile.setAttribute('aria-disabled', 'true');
      for (const [cell, length] of enemyBricks) {
        if (!playerShots.has(cell)) {
          paintTile(enemyTiles[cell], cell, 'brick', label('Hidden ship', 'Skjult skib'));
          enemyTiles[cell].dataset.ship = length;
        }
      }
    }
    if (soundOn) {
      playBrickCue(hit);
      if (!won) playBrickCue(computerHit, hit ? .49 : .31);
    }
    updateScore();
  }

  for (const index of positions) {
    const enemyTile = document.createElement('button');
    enemyTile.type = 'button';
    enemyTile.addEventListener('click', () => shoot(index));
    enemyTiles.push(enemyTile);
    opponentBoard.append(enemyTile);
    const ownTile = document.createElement('button');
    ownTile.type = 'button';
    ownTile.addEventListener('click', () => placeShip(index));
    ownTile.addEventListener('pointerenter', () => previewShip(index));
    ownTile.addEventListener('pointerleave', () => previewShip(null));
    ownTile.addEventListener('focus', () => previewShip(index));
    ownTile.addEventListener('blur', () => previewShip(null));
    ownTiles.push(ownTile);
    playerBoard.append(ownTile);
  }
  rotate.addEventListener('click', () => {
    vertical = !vertical;
    updatePlacement();
  });

  sound.addEventListener('click', async () => {
    if (soundOn) {
      soundOn = false;
    } else {
      try {
        brickAudio ??= new AudioContext();
        await brickAudio.resume();
        soundOn = brickAudio.state === 'running';
      } catch {
        status.textContent = label('Sound is unavailable in this browser.', 'Lyd er ikke tilgængelig i denne browser.');
      }
    }
    sound.setAttribute('aria-pressed', String(soundOn));
    if (soundOn) playBrickCue(false);
  });
  game.querySelector('.brick-reset').addEventListener('click', startRound);
  startRound();
  return game;
}

function openProject(project, button) {
  opener = button;
  const id = projectId(project);
  if (id && location.hash !== `#${id}` && location.hash !== `#project-${id}`) {
    history.pushState({ portfolioCase: true }, '', `#project-${id}`);
  }
  caseBody.innerHTML = `
    <div class="case-content">
      <div class="case-eyebrow"></div>
      <h2 id="caseTitle"></h2>
      <p class="case-intro"></p>
      <div class="case-overview" hidden></div>
      ${page === 'work' ? `<div class="case-columns">
        <div><h3>${text(ui.challenge)}</h3><p class="case-challenge"></p></div>
        <div><h3>${text(ui.process)}</h3><p class="case-process"></p></div>
        <div><h3>${text(ui.outcome)}</h3><p class="case-outcome"></p></div>
      </div>` : ''}
      <div class="case-gallery"></div>
      ${project.videos?.length ? `<section class="case-videos" aria-label="${text(ui.videos)}"><h3>Video</h3><div class="case-video-grid"></div></section>` : ''}
    </div>`;

  const content = caseBody.querySelector('.case-content');
  content.querySelector('.case-eyebrow').textContent = project.category;
  content.querySelector('#caseTitle').textContent = project.title;
  content.querySelector('.case-intro').textContent = project.intro;
  const overview = content.querySelector('.case-overview');
  if (project.role) {
    for (const [heading, value] of [[ui.myRole, project.role], [ui.outcome, project.result]]) {
      const item = document.createElement('div');
      const title = document.createElement('h3');
      const paragraph = document.createElement('p');
      title.textContent = text(heading);
      paragraph.textContent = value;
      item.append(title, paragraph);
      overview.append(item);
    }
    overview.hidden = false;
  }
  const gallery = content.querySelector('.case-gallery');
  if (project.playable === 'colorvault') gallery.before(createColorVault());
  if (project.playable === 'brickbattle') gallery.before(createBrickBattle());
  renderGallery(gallery, project);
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
    link.textContent = project.linkLabel || text(ui.openProject);
    overview.after(link);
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
photoViewer.innerHTML = `
  <button class="photo-viewer-close" type="button" autofocus>×</button>
  <button class="photo-viewer-image" type="button"><img alt=""></button>`;
document.body.append(photoViewer);
const enlargedPhoto = photoViewer.querySelector('img');
let photoOpener = null;

function makePhotoZoomable(image, label) {
  const preview = image.closest('.annotated-photo') || image;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-zoom';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', `${text(ui.enlarge)}: ${label || image.alt || text(ui.portfolioPhoto)}`);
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

// Sprog til menuer, knapper og andre tekster, som genbruges på tværs af sider.
const ui = {
  seeWork: copy('See selected work', 'Se udvalgte projekter'),
  selectedWork: copy('Selected work', 'Udvalgte projekter'),
  getInTouch: copy('Get in touch', 'Kontakt mig'),
  myRole: copy('My role', 'Min rolle'),
  tryColorVault: copy('Try ColorVault', 'Prøv ColorVault'),
  tryBrickBattle: copy('Try BrickBattle', 'Prøv BrickBattle'),
  skip: copy('Skip to content', 'Gå til indhold'),
  workNav: copy('My Work', 'Mine projekter'),
  volunteerNav: copy('Voluntary Work', 'Frivilligt arbejde'),
  aboutNav: copy('About Me', 'Om mig'),
  darkMode: copy('Dark mode', 'Mørk tilstand'),
  back: copy('Back to top ↑', 'Til toppen ↑'),
  current: copy('Current', 'Aktuelle'),
  previous: copy('Previous', 'Tidligere'),
  projects: copy('Projects', 'projekter'),
  aboutFirst: copy('About', 'Om'),
  aboutLast: copy('Me', 'mig'),
  volunteerFirst: copy('Voluntary', 'Frivilligt'),
  volunteerLast: copy('Work', 'arbejde'),
  making: copy('How I work', 'Sådan arbejder jeg'),
  community: copy('Voluntary work', 'Frivilligt arbejde'),
  workLink: copy('See my projects ↗', 'Se mine projekter ↗'),
  volunteerLink: copy('See my voluntary work ↗', 'Se mit frivillige arbejde ↗'),
  contact: copy('Contact', 'Kontakt'),
  nav: copy('Main navigation', 'Hovedmenu'),
  language: copy('Language: English. Switch to Danish', 'Sprog: Dansk. Skift til engelsk'),
  close: copy('Close', 'Luk'),
  videos: copy('Project videos', 'Projektvideoer'),
  video: copy('Project video', 'Projektvideo'),
  captions: copy('Captions', 'Undertekster'),
  challenge: copy('Challenge', 'Udfordring'),
  process: copy('Process', 'Proces'),
  outcome: copy('Outcome', 'Resultat'),
  openProject: copy('Open live project ↗', 'Åbn projektet ↗'),
  enlarged: copy('Enlarged photo', 'Forstørret billede'),
  closePhoto: copy('Close photo', 'Luk billede'),
  closeEnlarged: copy('Close enlarged photo', 'Luk forstørret billede'),
  enlarge: copy('Enlarge photo', 'Forstør billede'),
  portfolioPhoto: copy('Portfolio photo', 'Billede fra portfolio'),
};

const pageTitle = { work: 'Portfolio', about: copy('About', 'Om mig'), volunteer: ui.volunteerNav };
const languageButton = document.getElementById('language-switch');
function getInitialLanguage() {
  try {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage === 'da' || savedLanguage === 'en') return savedLanguage;
  } catch {
    // Brug browserens sprog, hvis lageret er slået fra.
  }
  const browserLanguage = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
  return browserLanguage.split('-')[0] === 'da' ? 'da' : 'en';
}
let language = getInitialLanguage();

function text(value) {
  return typeof value === 'string' ? value : value[language];
}

function translateContent(value) {
  if (!value || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(translateContent);
  if ('en' in value && 'da' in value) return text(value);
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateContent(item)]));
}

function renderLanguage() {
  document.documentElement.lang = language;
  languageButton.setAttribute('aria-label', text(ui.language));
  languageButton.title = text(ui.language);
  document.getElementById('language-code').textContent = language.toUpperCase();
  for (const element of document.querySelectorAll('[data-copy]')) {
    element.textContent = text(ui[element.dataset.copy]);
  }
  document.querySelector('.site-header nav').setAttribute('aria-label', text(ui.nav));
  if (closeButton) document.getElementById('case-close-label').textContent = text(ui.close);
  photoViewer.setAttribute('aria-label', text(ui.enlarged));
  photoViewer.querySelector('.photo-viewer-close').setAttribute('aria-label', text(ui.closePhoto));
  photoViewer.querySelector('.photo-viewer-image').setAttribute('aria-label', text(ui.closeEnlarged));

  const profile = translateContent(site);
  document.title = `${fullName} | ${text(pageTitle[page])}`;
  document.querySelector('meta[name="description"]').content =
    page === 'about' ? profile.about : page === 'volunteer' ? text(copy(`Volunteer work by ${fullName}`, `Frivilligt arbejde af ${fullName}`)) : profile.description;
  document.getElementById('location').textContent = profile.location;
  document.getElementById('copyright').textContent = `© ${new Date().getFullYear()} ${fullName}`;

  if (page === 'work') {
    document.getElementById('intro-text').textContent = profile.intro;

    if (profile.photo) {
      const figure = document.getElementById('intro-photo');
      const photo = document.createElement('img');
      photo.src = profile.photo;
      photo.alt = profile.photoAlt;
      figure.replaceChildren(photo);
      makePhotoZoomable(photo);
      figure.hidden = false;
    }
  }

  if (page === 'about') {
    document.getElementById('about-text').textContent = profile.about;
    document.getElementById('about-making').textContent = profile.aboutMaking;
    document.getElementById('about-community').textContent = profile.aboutCommunity;
    const aboutPhotos = document.getElementById('about-photos');
    aboutPhotos.replaceChildren();
    for (const { src, alt } of [
      { src: profile.photo, alt: profile.photoAlt },
      { src: profile.aboutPhoto, alt: profile.aboutPhotoAlt },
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
    contacts.replaceChildren();
    document.getElementById('contact-copy-status').textContent = '';
    const contactLinks = [
      { title: text(copy('Email', 'E-mail')), label: profile.email, href: profile.email && `mailto:${profile.email}`, placeholder: 'name@example.com', copy: true },
      { title: text(copy('Phone', 'Telefon')), label: profile.phone, href: profile.phone && `tel:${profile.phone.replaceAll(' ', '')}`, placeholder: '+45 12 34 56 78', copy: true },
      { title: 'LinkedIn', label: text(copy('View profile ↗', 'Se profil ↗')), href: profile.linkedin, placeholder: text(copy('Profile link coming soon', 'Link til profil kommer snart')) },
      { title: 'CV', label: text(copy('Read my CV ↗', 'Læs mit CV ↗')), href: profile.cv, placeholder: text(copy('CV coming soon', 'CV kommer snart')) },
    ];

    for (const contact of contactLinks) {
      if (contact.title === 'CV' && !contact.href) continue;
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
          button.title = text(copy(`Copy ${contact.title.toLowerCase()}`, `Kopiér ${contact.title.toLowerCase()}`));
          button.setAttribute('aria-label', button.title);
          button.addEventListener('click', async () => {
            status.textContent = '';
            try {
              await navigator.clipboard.writeText(contact.label);
              status.textContent = text(copy(`${contact.title} copied.`, `${contact.title} kopieret.`));
            } catch {
              status.textContent = text(copy('Could not copy. You can select and copy the text manually.', 'Kunne ikke kopiere. Du kan markere og kopiere teksten manuelt.'));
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

  if (page === 'work') {
    const featuredIds = ['teamagotchi', 'sofa-website', 'brickbattle'];
    const current = translateContent(currentProjects);
    const previous = translateContent(previousProjects);
    const projects = [...current, ...previous];
    renderProjects(featuredIds.map(id => projects.find(project => projectId(project) === id)), document.getElementById('featured-projects'), 3, true);
    renderProjects(current.filter(project => !featuredIds.includes(projectId(project))), document.getElementById('current-projects'));
    renderProjects(previous.filter(project => !featuredIds.includes(projectId(project))), document.getElementById('previous-projects'));
  } else if (page === 'volunteer') {
    const award = translateContent(volunteerAward);
    const awardButton = document.getElementById('award-title');
    awardButton.textContent = award.title;
    document.getElementById('award-event').textContent = award.category;
    const awardPhoto = document.querySelector('.award-photo');
    const awardImage = awardPhoto.querySelector('img') || document.createElement('img');
    awardImage.width = 859;
    awardImage.height = 1050;
    awardImage.src = award.image;
    awardImage.alt = award.imageAlt;
    if (!awardImage.isConnected) awardPhoto.prepend(awardImage);
    renderProjects(translateContent(volunteerRoles), document.getElementById('volunteer-roles'), 2);
  }
}

if (page === 'work') {
  document.getElementById('name').prepend(`${site.firstName} `);
  document.getElementById('last-name').textContent = site.lastName;
} else if (page === 'volunteer') {
  const awardButton = document.getElementById('award-title');
  awardButton.addEventListener('click', () => openProject(translateContent(volunteerAward), awardButton));
}

renderLanguage();

if (page === 'work') {
  const gameLinks = document.querySelectorAll('.intro-game-links a');
  const gameHashes = new Set(Array.from(gameLinks, link => link.hash));

  function openLinkedProject() {
    const isGame = gameHashes.has(location.hash);
    const id = isGame ? location.hash.slice(1) : location.hash.match(/^#project-([a-z0-9-]+)$/)?.[1];
    if (!id) {
      if (dialog.open) dialog.close();
      return;
    }
    if (dialog.open) return;
    const card = document.getElementById(id);
    if (!card) return;
    card.scrollIntoView({ block: 'center' });
    card.querySelector('.project-copy button').click();
    if (isGame) focusProjectGame();
  }

  window.addEventListener('hashchange', openLinkedProject);
  dialog.addEventListener('close', () => {
    if (!gameHashes.has(location.hash) && !location.hash.startsWith('#project-')) return;
    if (history.state?.portfolioCase) history.back();
    else history.replaceState(null, '', location.pathname + location.search);
  });
  for (const link of gameLinks) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState({ portfolioCase: true }, '', link.hash);
      openLinkedProject();
    });
  }
  openLinkedProject();
}

languageButton.hidden = false;
languageButton.addEventListener('click', () => {
  language = language === 'da' ? 'en' : 'da';
  try {
    localStorage.setItem('portfolio-language', language);
  } catch {
    // Sproget gælder stadig på den åbne side.
  }
  clearPointerTrail();
  clearTitleSpotlight();
  renderLanguage();
});
