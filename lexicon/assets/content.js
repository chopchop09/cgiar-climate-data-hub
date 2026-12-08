/* CGIAR Climate Hub - what the editors fill in
 * ============================================================================
 * The channels, the feature channel, stories, results and community content.
 * The pages read everything from here, so adding a story or changing the feature
 * channel means editing this file and nothing else.
 *
 * Everything below was read on its source page on 08/12/2026. Titles are copied
 * as published; summaries are our own words; every figure is as the source states
 * it, with the source and its date. Please add only what has a source that can be
 * linked to, and leave a list empty rather than fill it with an estimate.
 * ============================================================================ */
window.HUB_CONTENT = {

  /* The two fixed thematic channels. */
  CHANNELS: {
    adaptation: { name: 'Adaptation', title: 'Climate adaptation', page: 'adaptation.html',
      lead: 'Tools, methods, publications and stories from across CGIAR on adapting food, land and water systems to a changing climate.' },
    mitigation: { name: 'Mitigation', title: 'Climate mitigation', page: 'mitigation.html',
      lead: 'Tools, methods, publications and stories from across CGIAR on reducing greenhouse gas emissions from food, land and water systems.' }
  },

  /* A CGSpace item joins a channel when one of its CGSpace subject terms contains
     one of these words. Hand-picked items carry their theme in catalogue.js. */
  THEME_RULES: {
    adaptation: ['adapt', 'resilien', 'early warning', 'climate services', 'climate information', 'drought',
                 'anticipatory', 'climate risk', 'index insurance', 'heat stress', 'flood'],
    mitigation: ['mitigation', 'emission', 'greenhouse', 'methane', 'carbon', 'low-emission', 'sequestration',
                 'net zero', 'net-zero', 'enteric', 'nitrous']
  },

  /* The feature channel. It holds no content of its own: it brings forward whatever
     the site already lists (catalogue, CGSpace list and stories) that names one of
     the terms. To change the feature, change this block and rename the page. */
  FEATURE: {
    label: 'El Niño', page: 'el-nino.html',
    terms: ['el niño', 'el nino'],
    response: { text: 'CGIAR’s 2026 El Niño response',
      url: 'https://www.cgiar.org/cgiar-research-portfolio-2025-2030/climate-action/cgiars-2026-el-nino-response' }
  },

  /* Impact stories, newest first. theme: adaptation | mitigation | cross (both channels).
     countries: names as they appear on the map, so each story also shows on its country pages. */
  STORIES: [
    { title: 'Before the radio goes on air: What farmers in eastern Zambia know and how they prepare for El Niño',
      url: 'https://alliancebioversityciat.org/stories/farmers-eastern-zambia-prepare-el-nino', date: '2026-12-08',
      centre: 'Alliance of Bioversity International and CIAT', countries: ['Zambia'], place: 'Katete and Sinda districts, Zambia', theme: 'adaptation',
      summary: 'A survey of 606 households before a radio campaign on El Niño found that 85 percent had a working radio or a mobile phone with FM radio, and that women owned radios less often than men. In the 2025/26 season, 57 percent had received a seasonal forecast or El Niño warning.' },

    { title: 'From forecasts to fields: How a decade of investment helps Vietnam prepare for El Niño',
      url: 'https://alliancebioversityciat.org/stories/decade-investment-helps-vietnam-prepare-nino', date: '2026-12-03',
      centre: 'Alliance of Bioversity International and CIAT, with IRRI', countries: ['Viet Nam'], place: 'Mekong Delta, Viet Nam', theme: 'adaptation',
      summary: 'Climate-risk maps were first drawn after the 2015–16 El Niño affected about 339,000 hectares of rice, and by 2021 they were in use in 41 provinces. IRRI and the national met service are now mapping drought and salinity risk for the 2026–27 winter–spring season.' },

    { title: 'Vietnam maps its path to low-emission rice: New assessments highlight opportunities for AWD adoption and rice straw collection',
      url: 'https://www.irri.org/news-and-events/news/vietnam-maps-its-path-low-emission-rice-new-assessments-highlight', date: '2026-12-02',
      centre: 'IRRI', countries: ['Viet Nam'], place: 'Viet Nam', theme: 'mitigation',
      summary: 'New assessments find 3.44 million hectares, about half of Viet Nam’s annual rice area, suitable for alternate wetting and drying, an irrigation practice that cuts methane. They also find about 60 percent of the country’s rice straw collectable by machine.' },

    { title: 'IRRI develops promising heat-tolerant rice hybrids as El Niño raises production risks',
      url: 'https://www.irri.org/news-and-events/news/irri-develops-promising-heat-tolerant-rice-hybrids-el-nino-raises-production', date: '2026-12-02',
      centre: 'IRRI', countries: ['Philippines', 'India'], place: 'Next trials in the Philippines and India', theme: 'adaptation',
      summary: 'Under heat stress in early trials, the lead hybrid IR173374H produced 60 percent more grain per plant than the heat-tolerant check variety N22. Seed is being multiplied for national trials in the Philippines and India.' },

    { title: 'IRRI launches the AcceLER project in Bangladesh to help measure and scale low-emission rice',
      url: 'https://www.irri.org/news-and-events/news/irri-launches-acceler-project-bangladesh-help-measure-and-scale-low-emission', date: '2026-11-20',
      centre: 'IRRI', countries: ['Bangladesh'], place: 'Bangladesh', theme: 'mitigation',
      summary: 'Rice accounts for 47 percent of Bangladesh’s agricultural methane emissions. Over the next two years the project will work with national partners on a roadmap for cutting methane from rice, and pilot ways to measure, report and verify progress.' },

    { title: 'Where to act, what to fund: Ethiopia turns El Niño forecasts into agricultural preparedness',
      url: 'https://alliancebioversityciat.org/stories/ethiopia-el-nino-forecasts-agricultural-preparedness', date: '2026-11-17',
      centre: 'Alliance of Bioversity International and CIAT, with CIMMYT', countries: ['Ethiopia'], place: 'Ethiopia', theme: 'adaptation',
      summary: 'The Alliance and Ethiopian partners rated El Niño risk for the 2026 Kiremt season in 690 districts and put 261 of them in the two highest risk categories. These ratings guided the choice of contingency measures and the estimate of emergency funding needs, set out in advisories to the Ministry of Agriculture.' },

    { title: 'Measure it, finance it, share it: what Nigeria’s livestock climate plan offers other countries',
      url: 'https://www.ilri.org/news/measure-it-finance-it-share-it-what-nigerias-livestock-climate-plan-offers-other-countries', date: '2026-11-13',
      centre: 'ILRI', countries: ['Nigeria'], place: 'Nigeria', theme: 'mitigation',
      summary: 'Nigeria has included livestock in its third NDC and, with the World Bank, developed a national framework for measurement, reporting and verification. ILRI reported on the country’s livestock growth plan from a COP31 side event in Antalya.' },

    { title: 'Ten years, 17 countries, 32 varieties: what the world’s largest coffee variety trial has taught us about climate resilience',
      url: 'https://alliancebioversityciat.org/stories/world-largest-coffee-variety-trial-climate-resilience', date: '2026-11-11',
      centre: 'Alliance of Bioversity International and CIAT, with World Coffee Research', countries: ['Rwanda', 'India'], place: '30 sites in 17 countries', theme: 'adaptation',
      summary: 'Across 30 sites, introgressed coffee varieties outperformed pure arabica on both yield and rust resistance, and rust was more severe at warm, humid sites. In Rwanda some varieties yielded more than twice as much as older ones.' },

    { title: 'Different journeys, one mission: Advancing low-emission livestock solutions',
      url: 'https://www.ilri.org/news/different-journeys-one-mission-advancing-low-emission-livestock-solutions', date: '2026-10-16',
      centre: 'ILRI', countries: ['Kenya'], place: 'Mazingira Centre, Nairobi, Kenya', theme: 'mitigation',
      summary: 'Two early-career fellows at ILRI’s Mazingira Centre are testing whether local legumes reduce methane from sheep, and building sensors to measure biogas output.' },

    { title: 'Getting ahead of El Niño: turning early warnings into action across the Horn of Africa',
      url: 'https://www.cgiar.org/news-events/news/getting-ahead-el-nino-turning-early-warnings-action-across-horn-africa', date: '2026-10-08',
      centre: 'ILRI', countries: ['Kenya', 'Ethiopia', 'Somalia'], place: 'Horn of Africa', theme: 'adaptation',
      summary: 'More than 500,000 index-based livestock insurance policies have been sold, and insured pastoralists are 36 percent less likely to make distress sales of their livestock.' },

    { title: 'What do fishing communities need to adapt to climate change? Fishers in Mongla set out their priorities',
      url: 'https://www.cgiar.org/news-events/news/what-do-fishing-communities-need-adapt-climate-change-fishers-mongla-set-out-their', date: '2026-10-02',
      centre: 'WorldFish', countries: ['Bangladesh'], place: 'Ulubunia village, Mongla, Bangladesh', theme: 'adaptation',
      summary: 'In a village hit by Cyclone Remal in 2024, fishers and fish farmers met in August 2026 to set four priorities: safer water and salinity management, early warning and recovery, other sources of income, and better local services.' },

    { title: 'Côte d’Ivoire secures climate finance to support smallholder farmers to adapt to climate change',
      url: 'https://www.cgiar.org/news-events/news/cote-divoire-secures-climate-finance-support-smallholder-farmers-adapt-climate', date: '2026-07-02',
      centre: 'CGIAR: AfricaRice, the Alliance and IITA, with FIRCA', countries: ['Côte d\'Ivoire'], place: 'Five central regions, Côte d’Ivoire', theme: 'cross',
      summary: 'A USD 50 million project approved by the Green Climate Fund, USD 40 million of it a GCF grant, will help rice, cassava and yam farmers in five central regions. It will support 147,000 smallholders and targets more than 600,000 tonnes of CO2 equivalent in emission reductions.' },

    { title: 'Doubling the impact: Bundling technical and social innovations',
      url: 'https://www.cgiar.org/news-events/news/doubling-impact-bundling-technical-and-social-innovations', date: '2026-06-08',
      centre: 'Alliance of Bioversity International and CIAT', countries: ['Kenya', 'Ethiopia'], place: 'Kenya and Ethiopia', theme: 'adaptation',
      summary: 'Climate-resilient seeds and practices, irrigation, digital advice, credit and market links were bundled with gender-sensitive nutrition training and group discussions on gender roles. Across more than 1,500 households the bundles went with better resilience and diets, and yields in Makueni County rose by 80 percent.' },

    { title: 'Climate science powers anticipatory action during Cyclone Ditwah',
      url: 'https://www.cgiar.org/news-events/news/climate-science-powers-anticipatory-action-during-cyclone-ditwah', date: '2026-06-08',
      centre: 'IWMI', countries: ['Sri Lanka'], place: 'Sri Lanka', theme: 'adaptation',
      summary: 'When Cyclone Ditwah brought more than 300 mm of rain in 24 hours in November 2025, IWMI’s AWARE platform gave Sri Lanka’s Emergency Operations Centre joint briefings on rainfall, flood forecasts and flooded areas.' },

    { title: 'ICRISAT–Niger Partnership Sets New Benchmark for Resilient Agriculture in Africa’s Drylands',
      url: 'https://www.cgiar.org/news-events/news/icrisat-niger-partnership-sets-new-benchmark-resilient-agriculture-africas', date: '2026-02-11',
      centre: 'ICRISAT', countries: ['Niger'], place: 'Niger', theme: 'adaptation',
      summary: 'ICRISAT has worked with Niger for four decades and has reached more than 400,000 farmers directly. The work has included biofortified crop varieties, soil restoration through conservation agriculture and national capacity in biological pest control.' },

    { title: 'Scaling Impact in Nepal: From Pilots to Policy Change',
      url: 'https://www.cgiar.org/news-events/news/scaling-impact-nepal-pilots-policy-change', date: '2026-01-15',
      centre: 'CIMMYT and IWMI, CGIAR Scaling for Impact Program', countries: ['Nepal'], place: 'Terai, Nepal', theme: 'adaptation',
      summary: 'Adoption of spring maize in the Western Terai rose by 700 percent between 2021 and 2025, and maize sales by the cooperatives taking part reached USD 3.3 million a year. The government is funding the model’s spread to the Eastern Terai.' }
  ],

  /* Measured results: what CGIAR climate work has achieved, each from a single project or
     program, with its scope, source and date. There is no published CGIAR-wide climate total. */
  RESULTS: [
    { figure: 'Nearly 12 million', label: 'beneficiaries of AICCRA’s climate information services and climate-smart agriculture',
      scope: 'Six African countries and two regional programs, 2021 to 2025, through 309 institutional partnerships', theme: 'adaptation',
      source: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/stories/aiccra-science-reach-farmers', date: '2026-06-05' },
    { figure: '1.5 million', label: 'farmers and livestock keepers reached by ILRI-supported digital advisories, climate forecasts and decision-support systems, almost a third of them women',
      scope: 'Ethiopia, Kenya and Senegal', theme: 'adaptation',
      source: 'CGIAR, on ILRI’s 2026 corporate report', url: 'https://www.cgiar.org/news-events/news/introducing-ilris-2026-corporate-report-advancing-sustainable-livestock', date: '2026-07-03' },
    { figure: '1 million', label: 'farmers and pastoralists in Senegal who receive climate information through a system run by ANACIM, the national meteorological agency',
      scope: 'Senegal, through AICCRA', theme: 'adaptation',
      source: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/stories/aiccra-science-reach-farmers', date: '2026-06-05' },
    { figure: 'More than 500,000', label: 'index-based livestock insurance policies sold, with more than three million people benefiting',
      scope: 'Kenya, Ethiopia and Somalia', theme: 'adaptation',
      source: 'CGIAR, on ILRI’s work', url: 'https://www.cgiar.org/news-events/news/getting-ahead-el-nino-turning-early-warnings-action-across-horn-africa', date: '2026-10-08' },
    { figure: 'More than 500,000', label: 'people in Sri Lanka supported by IWMI’s AWARE platform for earlier flood and drought preparedness',
      scope: 'Sri Lanka; AWARE has been piloted or deployed in more than 10 countries', theme: 'adaptation',
      source: 'CGIAR', url: 'https://www.cgiar.org/news-events/news/climate-science-powers-anticipatory-action-during-cyclone-ditwah', date: '2026-06-08' },
    { figure: '456,000', label: 'farmers in Mali who adopted climate-smart practices',
      scope: 'Mali, through AICCRA (2021 to 2025)', theme: 'adaptation',
      source: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/stories/aiccra-science-reach-farmers', date: '2026-06-05' },
    { figure: '403,185', label: 'farmers and 6,566 agricultural extension agents reached in 169 districts',
      scope: 'Ethiopia, 2026, in the advisory work supported through LERSHA', theme: 'adaptation',
      source: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/stories/ethiopia-el-nino-forecasts-agricultural-preparedness', date: '2026-11-17' },
    { figure: 'About 171,600', label: 'rice-growing households, 27.4 percent of the Mekong Delta total, planted within the recommended two-week window in 2023',
      scope: 'Viet Nam, as assessed by CGIAR’s Standing Panel on Impact Assessment in 2024', theme: 'adaptation',
      source: 'Alliance of Bioversity International and CIAT', url: 'https://alliancebioversityciat.org/stories/decade-investment-helps-vietnam-prepare-nino', date: '2026-12-03' }
  ],

  /* Community members who have agreed to be listed.
     { name: '', centre: '', country: '', themes: ['adaptation'], topics: [''] } */
  PEOPLE: [],

  /* Networks people can join or follow. */
  NETWORKS: [
    { name: 'CGIAR Climate Community of Practice', who: 'For CGIAR staff',
      desc: 'Launched on 12 April 2024 by CGIAR’s Climate Change Impact Platform, with around 600 members from across CGIAR centres who work on climate.',
      url: 'https://www.cgiar.org/news-events/news/cgiar-launches-climate-community-of-practice', source: 'CGIAR', date: '2024-05-01' },
    { name: 'CGIAR news and updates', who: 'Open to anyone',
      desc: 'Sign up for CGIAR’s news and updates.',
      url: 'https://cgiar.org/sign-up-for-news-and-updates', source: 'CGIAR' },
    { name: 'CGIAR Climate Action on LinkedIn', who: 'Open to anyone',
      desc: 'News from CGIAR’s Climate Action Science Program.',
      url: 'https://www.linkedin.com/showcase/cgiar-climate/', source: 'CGIAR' }
  ],

  /* Where to follow climate work at CGIAR and its centres. */
  FOLLOW: [
    { name: 'CGIAR Climate Action Science Program', url: 'https://www.cgiar.org/cgiar-research-portfolio-2025-2030/climate-action' },
    { name: 'CGIAR’s 2026 El Niño response', url: 'https://www.cgiar.org/cgiar-research-portfolio-2025-2030/climate-action/cgiars-2026-el-nino-response' },
    { name: 'Alliance of Bioversity International and CIAT: climate action stories', url: 'https://alliancebioversityciat.org/research-themes/climate-action/stories' },
    { name: 'ILRI: Livestock, Climate and Environment', url: 'https://www.ilri.org/research/themes/livestock-climate-and-environment' }
  ],

  /* Events with a confirmed date and an official page. */
  EVENTS: [
    { name: 'CGIAR Science and Partnership Week 2027', date: '12 to 17 April 2027', place: 'New Delhi, India',
      desc: 'Organised by CGIAR and the Indian Council of Agricultural Research (ICAR) and hosted by ICRISAT. Registration is free; 1 March 2027 is the deadline to register for field visits and side events.',
      url: 'https://www.cgiar.org/spw2027' }
  ],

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
