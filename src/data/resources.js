// The workshops and online-course modules. Each one gets its own page at
// /workshops/<slug> or /resources/online-course/<slug> (and /fr/…, /de/…). The slug stays the same in every language.
// A workshop's date (YYYY-MM-DD) is written out in the page's language.
// An optional body (plain text, \n\n between paragraphs) fills the page below the intro; without one the page says content is coming soon.
// Optional tiles (name and photo, the same in every language) are shown below the body.
import { pick } from '../i18n.js';

const workshopTexts = [
  {
    slug: 'workshop-1', num: '1', date: '2027-02-19',
    en: { title: 'Workshop 1: Inclusive Music Making', topic: 'Planning and problem-solving', body: 'Learn how making music together can build decision-making, organization and problem-solving skills. The session focuses on accessible, inclusive activities and on navigating resources, so that every young person can take part.' },
    fr: { title: 'Atelier 1 : Faire de la musique de manière inclusive', topic: 'Planification et résolution de problèmes', body: 'Découvrez comment faire de la musique ensemble peut développer la prise de décision, l’organisation et la résolution de problèmes. La séance met l’accent sur des activités accessibles et inclusives et sur l’utilisation des ressources, afin que chaque jeune puisse participer.' },
    de: { title: 'Workshop 1: Inklusives Musizieren', topic: 'Planen und Probleme lösen', body: 'Erfahren Sie, wie gemeinsames Musizieren Entscheidungsfähigkeit, Organisation und Problemlösen stärken kann. Im Mittelpunkt stehen zugängliche, inklusive Aktivitäten und der Umgang mit Ressourcen, damit alle jungen Menschen teilnehmen können.' },
  },
  {
    slug: 'workshop-2', num: '2', date: '2027-03-19',
    en: { title: 'Workshop 2: Musical Care', topic: 'Communication and self-regulation', body: 'Discover how music can support listening, presenting and assertiveness, and strengthen self-confidence, agency and self-efficacy. You will practise group activities that build communication and self-regulation and learn how to adapt them for the young people you work with.' },
    fr: { title: 'Atelier 2 : Le soin par la musique', topic: 'Communication et autorégulation', body: 'Découvrez comment la musique peut soutenir l’écoute, la prise de parole et l’affirmation de soi, et renforcer la confiance en soi, la capacité d’agir et le sentiment d’efficacité personnelle. Vous pratiquerez des activités de groupe qui développent la communication et l’autorégulation, et apprendrez à les adapter aux jeunes avec qui vous travaillez.' },
    de: { title: 'Workshop 2: Musikalische Fürsorge', topic: 'Kommunikation und Selbstregulation', body: 'Entdecken Sie, wie Musik Zuhören, Präsentieren und Durchsetzungsvermögen unterstützen und Selbstvertrauen, Handlungsfähigkeit und Selbstwirksamkeit stärken kann. Sie üben Gruppenaktivitäten, die Kommunikation und Selbstregulation fördern, und lernen, sie an die jungen Menschen anzupassen, mit denen Sie arbeiten.' },
  },
  {
    slug: 'workshop-3', num: '3', date: '2027-04-16',
    tiles: [
      { name: 'Launchpad', image: '/images/tech-launchpad.jpg', width: 447, height: 447 },
      { name: 'Dato Duo', image: '/images/tech-dato-duo.jpg', width: 1000, height: 713 },
      { name: 'Playtronica Touchme', image: '/images/tech-playtronica-touchme.jpg', width: 600, height: 600 },
    ],
    en: { title: 'Workshop 3: Music, Technology and Disability', topic: 'Creativity and collaboration', body: "Touch, press, play! Try easy-to-use music technologies, such as Launchpad, Dato Duo, and Playtronica’s Touchme/Playtron, and discover how they let everyone join in and create music together, whatever their abilities or experience.\n\nMaking music with technology can give people with disabilities confidence, a sense of achievement and new friendships (Samuels, 2019). These are important building blocks of resilience (Nijs & Nicolaou, 2021).\n\nNo musical or technical experience is needed. You’ll leave with simple activities to use with your own groups." },
    fr: { title: 'Atelier 3 : Musique, technologie et handicap', topic: 'Créativité et collaboration', body: "Touchez, appuyez, jouez ! Essayez des technologies musicales faciles à utiliser, comme le Launchpad, le Dato Duo et le Touchme/Playtron de Playtronica, et découvrez comment elles permettent à chaque personne de participer et de créer de la musique avec les autres, quelles que soient ses capacités ou son expérience.\n\nFaire de la musique avec la technologie peut apporter aux personnes en situation de handicap de la confiance, un sentiment de réussite et de nouvelles amitiés (Samuels, 2019). Ce sont des éléments importants pour construire la résilience (Nijs & Nicolaou, 2021).\n\nAucune expérience musicale ou technique n’est nécessaire. Vous repartirez avec des activités simples à utiliser avec vos propres groupes." },
    de: { title: 'Workshop 3: Musik, Technologie und Behinderung', topic: 'Kreativität und Zusammenarbeit', body: "Berühren, drücken, spielen! Probieren Sie einfach zu bedienende Musiktechnologien wie Launchpad, Dato Duo und Touchme/Playtron von Playtronica aus und entdecken Sie, wie alle damit mitmachen und gemeinsam Musik gestalten können, unabhängig von ihren Fähigkeiten oder ihrer Erfahrung.\n\nMusizieren mit Technologie kann Menschen mit Behinderungen Selbstvertrauen, Erfolgserlebnisse und neue Freundschaften geben (Samuels, 2019). Das sind wichtige Bausteine der Resilienz (Nijs & Nicolaou, 2021).\n\nMusikalische oder technische Erfahrung ist nicht nötig. Sie nehmen einfache Aktivitäten für Ihre eigenen Gruppen mit." },
  },
  {
    slug: 'workshop-4', num: '4', date: '2027-05-21',
    en: { title: 'Workshop 4: Music and Movement', topic: 'Emotion awareness, labelling and regulation', body: "Play, move and make music together! With a simple instrument in your hands, you’ll explore how movement shapes music and how music makes you move. There are no steps to learn: you’ll try things out, improvise and find a shared beat as a group.\n\nMaking music in this way can help young people build resilience. They express and regulate their emotions, gain confidence, and feel connected to others (Nijs & Nicolaou, 2021).\n\nNo musical or dance experience is needed. You’ll leave with simple activities to use with your own groups." },
    fr: { title: 'Atelier 4 : Musique et mouvement', topic: 'Prise de conscience, identification et régulation des émotions', body: "Jouez, bougez et faites de la musique ensemble ! Un instrument simple entre les mains, vous explorerez comment le mouvement façonne la musique et comment la musique vous fait bouger. Il n’y a pas de pas à apprendre : vous essaierez, improviserez et trouverez une pulsation commune en groupe.\n\nFaire de la musique de cette manière peut aider les jeunes à développer leur résilience. Ils expriment et régulent leurs émotions, prennent confiance et se sentent en lien avec les autres (Nijs & Nicolaou, 2021).\n\nAucune expérience en musique ou en danse n’est nécessaire. Vous repartirez avec des activités simples à utiliser avec vos propres groupes." },
    de: { title: 'Workshop 4: Musik und Bewegung', topic: 'Emotionen wahrnehmen, benennen und regulieren', body: "Spielen, sich bewegen und gemeinsam Musik machen! Mit einem einfachen Instrument in den Händen erkunden Sie, wie Bewegung die Musik formt und wie Musik Sie in Bewegung bringt. Es gibt keine Schritte zu lernen: Sie probieren aus, improvisieren und finden als Gruppe einen gemeinsamen Beat.\n\nAuf diese Weise Musik zu machen, kann jungen Menschen helfen, Resilienz aufzubauen. Sie drücken ihre Emotionen aus und regulieren sie, gewinnen Selbstvertrauen und fühlen sich mit anderen verbunden (Nijs & Nicolaou, 2021).\n\nMusik- oder Tanzerfahrung ist nicht nötig. Sie nehmen einfache Aktivitäten für Ihre eigenen Gruppen mit." },
  },
];

const moduleTexts = [
  { slug: 'sel', num: '1', en: { title: 'Social and Emotional Learning (SEL)' }, fr: { title: 'Apprentissage socio-émotionnel (ASE)' }, de: { title: 'Sozial-emotionales Lernen (SEL)' } },
  { slug: 'resilience', num: '2', en: { title: 'Resilience' }, fr: { title: 'Résilience' }, de: { title: 'Resilienz' } },
  { slug: 'embodiment', num: '3', en: { title: 'Embodiment' }, fr: { title: 'Incarnation et corporéité' }, de: { title: 'Verkörperung (Embodiment)' } },
  { slug: 'musical-care', num: '4', en: { title: 'Musical Care' }, fr: { title: 'Le soin par la musique' }, de: { title: 'Musikalische Fürsorge' } },
  { slug: 'digital-tools', num: '5', en: { title: 'Digital tools' }, fr: { title: 'Outils numériques' }, de: { title: 'Digitale Werkzeuge' } },
  { slug: 'practical-applications', num: '6', en: { title: 'Practical applications' }, fr: { title: 'Applications pratiques' }, de: { title: 'Praktische Anwendungen' } },
];

// '2027-02-19' → 'Friday, 19 February 2027', 'Vendredi 19 février 2027', 'Freitag, 19. Februar 2027'
const longDate = (date, lang) => {
  const text = new Intl.DateTimeFormat({ en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[lang], {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
  return text[0].toUpperCase() + text.slice(1);
};

const inLang = (list, lang) => list.map(({ slug, num, date, tiles, ...texts }) => ({
  slug, num, tiles, when: date && longDate(date, lang), ...pick(lang, texts),
}));
export const workshops = (lang = 'en') => inLang(workshopTexts, lang);
export const courseModules = (lang = 'en') => inLang(moduleTexts, lang);
