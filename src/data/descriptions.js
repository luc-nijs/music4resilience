// The short text search engines show under each page's title (meta description).
// Keyed by the page's English address. A page not listed here gets the general
// description from src/i18n.js. Workshop and course-module pages build theirs
// from their own title and text (see itemDescription below).

export const pageDescriptions = {
  '/project': {
    en: 'What Music4Resilience does, why and how: four experiential workshops that train youth workers in Luxembourg to support vulnerable young people through music.',
    fr: 'Ce que fait Music4Resilience, pourquoi et comment : quatre ateliers pratiques qui forment les professionnels de la jeunesse au Luxembourg à accompagner les jeunes vulnérables par la musique.',
    de: 'Was Music4Resilience macht, warum und wie: vier praxisnahe Workshops, die Fachkräfte der Jugendarbeit in Luxemburg schulen, vulnerable Jugendliche mit Musik zu unterstützen.',
  },
  '/resources': {
    en: 'Music4Resilience resources for youth workers: the practitioner manual and workbook, a self-paced online course and project reports.',
    fr: 'Les ressources de Music4Resilience pour les professionnels de la jeunesse : le manuel et le cahier d’exercices, un cours en ligne et les rapports du projet.',
    de: 'Ressourcen von Music4Resilience für Fachkräfte der Jugendarbeit: Handbuch und Arbeitsheft, ein Online-Kurs und Projektberichte.',
  },
  '/workshops': {
    en: 'The four Music4Resilience workshops for youth workers: music and movement, musical care, inclusive music making, and music technology and disability.',
    fr: 'Les quatre ateliers Music4Resilience pour les professionnels de la jeunesse : musique et mouvement, soin par la musique, pratique musicale inclusive, technologie et handicap.',
    de: 'Die vier Music4Resilience-Workshops für Fachkräfte der Jugendarbeit: Musik und Bewegung, musikalische Fürsorge, inklusives Musizieren, Musiktechnologie und Behinderung.',
  },
  '/resources/manual-workbook': {
    en: 'The Music4Resilience practitioner manual and workbook: guidance and exercises for youth workers who use music with young people.',
    fr: 'Le manuel et le cahier d’exercices de Music4Resilience : repères et exercices pour les professionnels de la jeunesse qui utilisent la musique avec les jeunes.',
    de: 'Handbuch und Arbeitsheft von Music4Resilience: Anleitungen und Übungen für Fachkräfte der Jugendarbeit, die mit Jugendlichen musizieren.',
  },
  '/resources/online-course': {
    en: 'The Music4Resilience online course: six self-paced modules on social and emotional learning, resilience, embodiment, musical care, digital tools and practice.',
    fr: 'Le cours en ligne Music4Resilience : six modules à suivre à son rythme sur l’apprentissage socio-émotionnel, la résilience, la corporéité, le soin par la musique, les outils numériques et la pratique.',
    de: 'Der Online-Kurs von Music4Resilience: sechs Module im eigenen Tempo zu sozial-emotionalem Lernen, Resilienz, Embodiment, musikalischer Fürsorge, digitalen Werkzeugen und Praxis.',
  },
  '/resources/reports': {
    en: 'Music4Resilience project reports and evaluation results: well-being, self-confidence and professional competence of the participating youth workers.',
    fr: 'Rapports et résultats d’évaluation du projet Music4Resilience : bien-être, confiance en soi et compétences professionnelles des professionnels de la jeunesse participants.',
    de: 'Projektberichte und Evaluationsergebnisse von Music4Resilience: Wohlbefinden, Selbstvertrauen und berufliche Kompetenz der teilnehmenden Fachkräfte.',
  },
  '/dissemination': {
    en: 'Music4Resilience workshop materials, publications and lectures, shared as the workshops take place from January to April 2027.',
    fr: 'Matériel d’atelier, publications et conférences de Music4Resilience, partagés au fil des ateliers de janvier à avril 2027.',
    de: 'Workshop-Materialien, Publikationen und Vorträge von Music4Resilience, veröffentlicht im Laufe der Workshops von Januar bis April 2027.',
  },
  '/team': {
    en: 'The Music4Resilience team: Potheini Vaiouli and Luc Nijs, Department of Education and Social Work, University of Luxembourg.',
    fr: 'L’équipe de Music4Resilience : Potheini Vaiouli et Luc Nijs, Département des sciences de l’éducation et du travail social, Université du Luxembourg.',
    de: 'Das Team von Music4Resilience: Potheini Vaiouli und Luc Nijs, Department of Education and Social Work, Universität Luxemburg.',
  },
  '/partners': {
    en: 'Music4Resilience partners and funding: FEDAS, EME, the Croix-Rouge luxembourgeoise, the André Losch Fondation and the University of Luxembourg.',
    fr: 'Partenaires et financement de Music4Resilience : FEDAS, EME, la Croix-Rouge luxembourgeoise, l’André Losch Fondation et l’Université du Luxembourg.',
    de: 'Partner und Förderung von Music4Resilience: FEDAS, EME, die Croix-Rouge luxembourgeoise, die André Losch Fondation und die Universität Luxemburg.',
  },
  '/contact': {
    en: 'Contact the Music4Resilience team at the University of Luxembourg, or register your interest in joining a workshop.',
    fr: 'Contactez l’équipe de Music4Resilience à l’Université du Luxembourg, ou signalez votre intérêt pour un atelier.',
    de: 'Kontaktieren Sie das Team von Music4Resilience an der Universität Luxemburg oder melden Sie Ihr Interesse an einem Workshop an.',
  },
};

// For one workshop or course-module page.
const itemTail = {
  '/workshops': {
    en: 'A Music4Resilience workshop for youth workers in Luxembourg.',
    fr: 'Un atelier Music4Resilience pour les professionnels de la jeunesse au Luxembourg.',
    de: 'Ein Music4Resilience-Workshop für Fachkräfte der Jugendarbeit in Luxemburg.',
  },
  '/resources/online-course': {
    en: 'A module of the Music4Resilience online course on music, well-being and youth work.',
    fr: 'Un module du cours en ligne Music4Resilience sur la musique, le bien-être et le travail de jeunesse.',
    de: 'Ein Modul des Music4Resilience-Online-Kurses zu Musik, Wohlbefinden und Jugendarbeit.',
  },
};

export const itemDescription = (base, lang, item) =>
  [item.title + '.', item.text, itemTail[base]?.[lang] ?? itemTail[base]?.en].filter(Boolean).join(' ');

