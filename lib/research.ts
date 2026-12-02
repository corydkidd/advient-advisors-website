// Selected research for the publications page, in order of Google Scholar
// citations, most cited first. Citation counts are left off on purpose
// because they go out of date. Each link is a DOI (which resolves to the
// publisher's page) or, for the theses, the MIT DSpace record.
export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  url?: string;
};

export const SELECTED_RESEARCH: Paper[] = [
  {
    title: 'The Aware Home: A living laboratory for ubiquitous computing research',
    authors:
      'C. D. Kidd, R. Orr, G. D. Abowd, C. G. Atkeson, I. A. Essa, B. MacIntyre, E. D. Mynatt, T. E. Starner, W. Newstetter',
    venue: 'International Workshop on Cooperative Buildings, Springer',
    year: '1999',
    url: 'https://doi.org/10.1007/10705432_17',
  },
  {
    title: 'Effects of nonverbal communication on efficiency and robustness in human-robot teamwork',
    authors: 'C. Breazeal, C. D. Kidd, A. L. Thomaz, G. Hoffman, M. Berlin',
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    year: '2005',
    url: 'https://doi.org/10.1109/iros.2005.1545011',
  },
  {
    title: 'Explorations in engagement for humans and robots',
    authors: 'C. L. Sidner, C. Lee, C. D. Kidd, N. Lesh, C. Rich',
    venue: 'Artificial Intelligence',
    year: '2005',
    url: 'https://doi.org/10.1016/j.artint.2005.03.005',
  },
  {
    title: 'Robots at home: Understanding long-term human-robot interaction',
    authors: 'C. D. Kidd, C. Breazeal',
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    year: '2008',
    url: 'https://doi.org/10.1109/iros.2008.4651113',
  },
  {
    title: 'A sociable robot to encourage social interaction among the elderly',
    authors: 'C. D. Kidd, W. Taggart, S. Turkle',
    venue: 'IEEE International Conference on Robotics and Automation (ICRA)',
    year: '2006',
    url: 'https://doi.org/10.1109/robot.2006.1642311',
  },
  {
    title: 'Relational artifacts with children and elders: The complexities of cybercompanionship',
    authors: 'S. Turkle, W. Taggart, C. D. Kidd, O. Dasté',
    venue: 'Connection Science',
    year: '2006',
    url: 'https://doi.org/10.1080/09540090600868912',
  },
  {
    title: 'Effect of a robot on user perceptions',
    authors: 'C. D. Kidd, C. Breazeal',
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    year: '2004',
    url: 'https://doi.org/10.1109/iros.2004.1389967',
  },
  {
    title: 'Where to look: A study of human-robot engagement',
    authors: 'C. L. Sidner, C. D. Kidd, C. Lee, N. Lesh',
    venue: 'International Conference on Intelligent User Interfaces (IUI)',
    year: '2004',
    url: 'https://doi.org/10.1145/964442.964458',
  },
  {
    title: 'Sociable robots: The role of presence and task in human-robot interaction',
    authors: 'C. D. Kidd',
    venue: "Master's thesis, MIT Media Lab",
    year: '2003',
    url: 'https://hdl.handle.net/1721.1/61863',
  },
  {
    title: 'Designing for long-term human-robot interaction and application to weight loss',
    authors: 'C. D. Kidd',
    venue: 'PhD thesis, MIT Media Lab',
    year: '2008',
    url: 'https://hdl.handle.net/1721.1/42407',
  },
];

export const SCHOLAR_URL = 'https://scholar.google.com/citations?user=6nSOR68AAAAJ&hl=en&oi=ao';
