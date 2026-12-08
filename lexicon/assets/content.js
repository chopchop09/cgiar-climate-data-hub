/* CGIAR Climate Hub - what the editors fill in
 * ============================================================================
 * The channels, the feature channel, stories, results and community content.
 * The pages read everything from here, so adding a story or changing the feature
 * channel means editing this file and nothing else.
 *
 * Empty lists are meant to be empty: a page with nothing to show says what it is
 * waiting for. Please add only what has a source that can be linked to.
 * ============================================================================ */
window.HUB_CONTENT = {

  /* The two fixed thematic channels. */
  CHANNELS: {
    adaptation: { name: 'Adaptation', title: 'Climate adaptation', page: 'adaptation.html',
      lead: 'Tools, methods and publications from across CGIAR on adapting food, land and water systems to a changing climate.' },
    mitigation: { name: 'Mitigation', title: 'Climate mitigation', page: 'mitigation.html',
      lead: 'Tools, methods and publications from across CGIAR on reducing greenhouse gas emissions from food, land and water systems.' }
  },

  /* A CGSpace item joins a channel when one of its CGSpace subject terms contains
     one of these words. Hand-picked items carry their theme in catalogue.js. */
  THEME_RULES: {
    adaptation: ['adapt'],
    mitigation: ['mitigation', 'emission', 'greenhouse', 'methane', 'carbon']
  },

  /* The feature channel. It holds no content of its own: it brings forward whatever
     the site already lists that names one of the terms in its title, summary or
     subject terms. To change the feature, change this block and rename the page. */
  FEATURE: {
    label: 'El Niño', page: 'el-nino.html',
    terms: ['el niño', 'el nino'],
    lead: 'A feature channel brings one current issue to the front. It draws on what the Adaptation and Mitigation channels already list, so nothing here is kept in two places.'
  },

  /* Impact stories. One entry per story, each linked to where it is published:
     { title: '', url: '', summary: '', centre: '', country: '', theme: 'adaptation' | 'mitigation', date: 'YYYY-MM-DD' } */
  STORIES: [],

  /* Measured results: CGIAR's collective climate results, each with its date and source.
     { figure: '', label: '', source: '', url: '', date: 'YYYY-MM-DD' } */
  RESULTS: [],

  /* Community members who have agreed to be listed.
     { name: '', centre: '', country: '', themes: ['adaptation'], topics: [''] } */
  PEOPLE: [],

  /* Climate Action's benefit countries, as listed on cgiar.org ("Where we bring benefits"). */
  TIERS: {
    1: ['Bangladesh', 'Brazil', 'China', 'Colombia', 'Egypt', 'Ethiopia', 'Ghana', 'India', 'Indonesia', 'Kenya',
        'Mali', 'Myanmar', 'Niger', 'Nigeria', 'Pakistan', 'Philippines', 'Sudan', 'Tanzania', 'Uganda', 'Viet Nam'],
    2: ['Cambodia', 'Guatemala', 'Honduras', 'Senegal', 'Sri Lanka', 'Zambia']
  },

  /* CGIAR's centres and their own sites, from cgiar.org ("Our Centers across the world"). */
  CENTRES: [
    { name: 'AfricaRice', url: 'https://www.africarice.org/' },
    { name: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/' },
    { name: 'CIFOR-ICRAF', url: 'https://www.cifor-icraf.org/' },
    { name: 'CIMMYT', url: 'https://www.cimmyt.org/' },
    { name: 'CIP', url: 'https://cipotato.org/' },
    { name: 'ICARDA', url: 'https://www.icarda.org/' },
    { name: 'ICRISAT', url: 'https://www.icrisat.org' },
    { name: 'IFPRI', url: 'https://www.ifpri.org/' },
    { name: 'IITA', url: 'https://www.iita.org/' },
    { name: 'ILRI', url: 'https://www.ilri.org/' },
    { name: 'IRRI', url: 'https://www.irri.org/' },
    { name: 'IWMI', url: 'https://www.iwmi.org' },
    { name: 'WorldFish', url: 'https://www.worldfishcenter.org/' }
  ],

  /* Where the join form sends its email. */
  CONTACT: 'climate@cgiar.org'
};
