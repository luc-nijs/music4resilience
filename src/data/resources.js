// The workshops and online-course modules. Each one gets its own page at
// /workshops/<slug> or /resources/online-course/<slug> (and /fr/…, /de/…). The slug stays the same in every language.
// A workshop's date (YYYY-MM-DD) is written out in the page's language.
// An optional body (plain text) fills the page below the intro; without one the page says content is coming soon.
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
    en: { title: 'Workshop 3: Music, Technology and Disability', topic: 'Creativity and collaboration', body: 'Try easy-to-use music technologies, such as Launchpad, Dato Duo, and Playtronica’s Touchme/Playtron, that open creative, rhythm-based activities for young people with diverse needs. Learn how technology can support access, creativity and collaboration.' },
    fr: { title: 'Atelier 3 : Musique, technologie et handicap', topic: 'Créativité et collaboration', body: 'Essayez des technologies musicales faciles à utiliser, comme le Launchpad, le Dato Duo et le Touchme/Playtron de Playtronica, qui ouvrent des activités créatives et rythmiques aux jeunes aux besoins variés. Découvrez comment la technologie peut favoriser l’accessibilité, la créativité et la collaboration.' },
    de: { title: 'Workshop 3: Musik, Technologie und Behinderung', topic: 'Kreativität und Zusammenarbeit', body: 'Probieren Sie einfach zu bedienende Musiktechnologien wie Launchpad, Dato Duo und Touchme/Playtron von Playtronica aus, die jungen Menschen mit unterschiedlichen Bedürfnissen kreative, rhythmusbasierte Aktivitäten eröffnen. Erfahren Sie, wie Technologie Zugang, Kreativität und Zusammenarbeit unterstützen kann.' },
  },
  {
    slug: 'workshop-4', num: '4', date: '2027-05-21',
    en: { title: 'Workshop 4: Music and Movement', topic: 'Emotion awareness, labelling and regulation', body: "Think of a young person who can't find the words for what they feel. Often their body is already showing it: in tense shoulders, restless feet, the way they walk into the room. This workshop starts there. Over three hands-on hours, you'll explore how moving to music can help young people notice what they feel, name it, and find their way back to calm or to energy. You'll try the activities yourself: falling into a shared beat, moving to music that participants bring from home, turning a feeling into a gesture or a sound. Research suggests that moving together in time builds trust and a sense of belonging, and that getting in step with the music gives a feeling of being in control (Nijs & Nicolaou, 2021). No musical or dance experience is needed. You'll leave with ready-to-use activities for your own groups, and perhaps a moment to breathe for yourself." },
    fr: { title: 'Atelier 4 : Musique et mouvement', topic: 'Prise de conscience, identification et régulation des émotions', body: "Pensez à une jeune personne qui ne trouve pas les mots pour dire ce qu'elle ressent. Souvent, son corps le montre déjà : des épaules crispées, des pieds qui ne tiennent pas en place, sa façon d'entrer dans la pièce. Cet atelier part de là. Pendant trois heures de pratique, vous découvrirez comment bouger en musique peut aider les jeunes à percevoir leurs émotions, à les nommer, et à retrouver le calme ou l'énergie. Vous essaierez vous-même les activités : se caler ensemble sur une pulsation commune, bouger sur la musique que chaque membre du groupe apporte de chez soi, transformer une émotion en geste ou en son. La recherche suggère que bouger ensemble en rythme renforce la confiance et le sentiment d'appartenance, et que se mettre au diapason de la musique donne un sentiment de maîtrise (Nijs & Nicolaou, 2021). Aucune expérience en musique ou en danse n'est nécessaire. Vous repartirez avec des activités prêtes à l'emploi pour vos groupes, et peut-être un moment pour souffler, vous aussi." },
    de: { title: 'Workshop 4: Musik und Bewegung', topic: 'Emotionen wahrnehmen, benennen und regulieren', body: "Denken Sie an eine junge Person, die keine Worte für ihre Gefühle findet. Oft zeigt ihr Körper sie schon: angespannte Schultern, unruhige Füße, die Art, wie sie den Raum betritt. Hier setzt dieser Workshop an. In drei praxisnahen Stunden erfahren Sie, wie Bewegung zu Musik jungen Menschen helfen kann, ihre Gefühle wahrzunehmen, sie zu benennen und wieder zu Ruhe oder neuer Energie zu finden. Sie probieren die Aktivitäten selbst aus: sich gemeinsam auf einen Beat einschwingen, sich zu Musik bewegen, die die Teilnehmenden von zu Hause mitbringen, ein Gefühl in eine Geste oder einen Klang verwandeln. Die Forschung legt nahe, dass gemeinsame Bewegung im selben Takt Vertrauen und Zugehörigkeit stärkt und dass es ein Gefühl von Kontrolle gibt, mit der Musik in Einklang zu kommen (Nijs & Nicolaou, 2021). Musik- oder Tanzerfahrung ist nicht nötig. Sie gehen mit sofort einsetzbaren Aktivitäten für Ihre eigenen Gruppen nach Hause – und vielleicht mit einem Moment zum Durchatmen für sich selbst." },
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

const inLang = (list, lang) => list.map(({ slug, num, date, ...texts }) => ({
  slug, num, when: date && longDate(date, lang), ...pick(lang, texts),
}));
export const workshops = (lang = 'en') => inLang(workshopTexts, lang);
export const courseModules = (lang = 'en') => inLang(moduleTexts, lang);
