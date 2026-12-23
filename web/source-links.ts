/**
 * Where each citation in SOURCES can be read or looked up, by the same keys. DOIs for papers, the publisher
 * or a library record for books, the issuing body for guidelines. A guide cannot be built with a source that has no link.
 */
export const SOURCE_LINKS: Record<string, string> = {
  yunitri: 'https://doi.org/10.1016/j.jpsychires.2020.01.005',
  umbrella: 'https://doi.org/10.1016/j.janxdis.2026.103243',
  waterman: 'https://doi.org/10.1192/bjo.2020.92',
  dejongh: 'https://doi.org/10.1016/j.jbtep.2013.07.002',
  hornsveld: 'https://doi.org/10.1891/1933-3196.5.4.146',
  jarero: 'https://francineshapirolibrary.omeka.net/items/show/27518',
  shapiro: 'https://www.guilford.com/books/Eye-Movement-Desensitization-and-Reprocessing-EMDR-Therapy/Francine-Shapiro/9781462532766',
  who: 'https://www.who.int/publications/i/item/9789241505406',
  fincham: 'https://doi.org/10.1038/s41598-022-27247-y',
  balban: 'https://doi.org/10.1016/j.xcrm.2022.100895',
  nice: 'https://www.nice.org.uk/guidance/ng116',
  zaccaro: 'https://doi.org/10.3389/fnhum.2018.00353',
  laborde: 'https://doi.org/10.1016/j.neubiorev.2022.104711',
  najavits: 'https://www.guilford.com/books/Seeking-Safety/Lisa-Najavits/9781572306394',
  vonderembse: 'https://doi.org/10.1016/j.jad.2017.11.048',
  jacobson: 'https://openlibrary.org/books/OL19780715M',
  toussaint: 'https://doi.org/10.1155/2021/5924040',
  borkovec: 'https://doi.org/10.1016/0005-7967(83)90206-1',
  jamieson: 'https://doi.org/10.1016/j.jesp.2009.08.015',
  apa: 'https://doi.org/10.1176/appi.books.9780890425596',
  niceSocial: 'https://www.nice.org.uk/guidance/cg159',
  whoStress: 'https://www.who.int/publications/i/item/9789240003927',
  bootzin: 'https://www.med.upenn.edu/cbti/assets/user-content/documents/Bootzin%201972.pdf',
  scullin: 'https://pubmed.ncbi.nlm.nih.gov/29058942/',
  clevelandNight: 'https://my.clevelandclinic.org/health/diseases/22776-nocturnal-panic-attacks',
  mayoNight: 'https://www.mayoclinic.org/diseases-conditions/panic-attacks/expert-answers/panic-attacks/faq-20057984',
  harvey: 'https://doi.org/10.1016/s0005-7967(01)00061-4',
};
