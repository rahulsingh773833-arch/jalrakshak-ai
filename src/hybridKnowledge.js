const OPENALEX_API = 'https://api.openalex.org/works';

export function cleanQuestion(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').slice(0, 500);
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Source returned HTTP ${response.status}`);
  return response.json();
}

function abstractFromInvertedIndex(index) {
  if (!index || typeof index !== 'object') return '';
  const words = [];
  for (const [word, positions] of Object.entries(index)) for (const position of positions || []) words[position] = word;
  return words.filter(Boolean).join(' ');
}

const OFFICIAL_REFERENCES = [
  { keys: /drinking water|potable|bis|water standard|arsenic|lead|e coli/i, title: 'BIS — Drinking Water Specification (IS 10500)', url: 'https://www.bis.gov.in/' , note: 'Check the current standard edition and applicable requirements.' },
  { keys: /surface water|river water|cpcb|pollution|effluent|water quality/i, title: 'Central Pollution Control Board (CPCB)', url: 'https://cpcb.nic.in/' , note: 'Indian water-quality monitoring, criteria and pollution-control publications.' },
  { keys: /groundwater|aquifer|borewell|well water|cgwb/i, title: 'Central Ground Water Board (CGWB)', url: 'https://cgwb.gov.in/' , note: 'Groundwater resource and quality publications.' },
  { keys: /water health|pathogen|microbial|disease|safe water|health/i, title: 'World Health Organization — Water, sanitation and health', url: 'https://www.who.int/health-topics/water-sanitation-and-hygiene-wash', note: 'Public-health guidance and technical resources.' },
  { keys: /water resources|watershed|river basin|india-wris|hydrology/i, title: 'India-WRIS', url: 'https://indiawris.gov.in/' , note: 'Water-resources information system; coverage and dataset dates vary.' },
];

const STOP_WORDS = new Set(['what', 'why', 'how', 'when', 'where', 'which', 'who', 'does', 'this', 'that', 'with', 'from', 'into', 'about', 'explain', 'describe', 'give', 'detail', 'detailed', 'the', 'and', 'for', 'are', 'is', 'can', 'could', 'would', 'should', 'please']);

function terms(value) {
  return String(value || '').toLowerCase().match(/[a-z0-9]+/g)?.filter(word => word.length > 2 && !STOP_WORDS.has(word)) || [];
}

export function scoreRelevantSource(question, page) {
  const queryTerms = [...new Set(terms(question))];
  if (!queryTerms.length) return Number(page.score || 0);
  const title = new Set(terms(page.title));
  const content = new Set(terms(`${page.description || ''} ${page.extract || ''}`));
  const titleHits = queryTerms.filter(term => title.has(term)).length;
  const contentHits = queryTerms.filter(term => content.has(term)).length;
  const lexical = (titleHits * 2 + contentHits) / (queryTerms.length * 2);
  const providerScore = Number.isFinite(Number(page.score)) ? Number(page.score) : 0;
  return Math.max(lexical, providerScore * 0.65);
}

export function filterRelevantSources(question, pages, limit = 7) {
  return (pages || []).map(page => ({ ...page, relevance: scoreRelevantSource(question, page) }))
    .filter(page => page.extract && page.url && page.relevance >= 0.12)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, limit);
}

function contextSummary(context) {
  if (!context) return '';
  const metrics = (context.metrics || []).map(([label, value, unit, source]) => `${label}: ${value}${unit ? ` ${unit}` : ''}${source ? ` [${source}]` : ''}`).join('; ');
  const flags = (context.flags || []).map(flag => `${flag.label}: ${flag.value} ${flag.unit} (${flag.tone} screening flag)`).join('; ');
  const structures = (context.structures || []).slice(0, 12).map(item => `${item.name || item.label} (${item.category || 'mapped feature'}, ${item.distanceM != null ? `${Math.round(item.distanceM)} m from water` : 'distance unavailable'})`).join('; ');
  return [
    `Selected investigation: ${context.siteName || 'Not specified'}.`,
    `Data source: ${context.sourceLabel || 'Not specified'}.`,
    `Assessment profile: ${context.profile || 'Not specified'}.`,
    `Current screening summary: ${context.summary || 'No assessment summary supplied'}.`,
    metrics ? `Available measurements: ${metrics}.` : 'No current measurement values are attached.',
    flags ? `Screening flags: ${flags}.` : 'No configured screening flags are currently reported.',
    structures ? `Nearby mapped structures: ${structures}.` : 'No nearby mapped structures are attached.',
    'Treat mapped proximity as geographic context only; it does not prove discharge or pollution. Treat model screening as preliminary, not certification.',
  ].join('\n');
}

function simplify(text, language) {
  if (language === 'hi') return `सरल भाषा में: ${text}\n\nध्यान दें: यह उपलब्ध स्रोतों और चुने गए JalRakshak डेटा का सार है। इसे प्रयोगशाला पुष्टि या विशेषज्ञ सलाह का विकल्प न मानें।`;
  return text;
}

export function buildGroundedAnswer(question, pages, context, language = 'en', searchAnswer = '') {
  const useful = filterRelevantSources(question, pages, 7);
  const contextText = contextSummary(context);
  const contextQuestion = /my|this|these|current|selected|measurement|reading|result|sample|waterbody|water body|nearby|structure|site|report/i.test(question);
  const sourceList = useful.map((page, index) => `[${index + 1}] ${page.title}${page.year ? ` (${page.year})` : ''}: ${page.extract.slice(0, 900)}`).join('\n\n');
  let answer;
  if (searchAnswer && useful.length) {
    answer = `${searchAnswer.trim()}\n\n${useful.length ? `Evidence and source details:\n${useful.map((page, index) => `[${index + 1}] ${page.title}${page.year ? ` (${page.year})` : ''}${page.authors ? ` — ${page.authors}` : ''}. ${page.extract.slice(0, 500)}`).join('\n\n')}` : 'No source records passed the relevance filter.'}`;
  } else if (useful.length) {
    answer = `## Direct explanation\nThe search found ${useful.length} source(s) that passed the relevance filter. The evidence below is a source-based summary; it should not be treated as a verified site diagnosis.\n\n## What the sources say\n${sourceList}\n\n## How to interpret this evidence\nCompare the sources for agreement, differences in methods, publication dates, and the conditions studied. Research abstracts and search excerpts may omit important methods and limitations. Open the original publications before relying on a technical conclusion.\n\n## What remains uncertain\nThe retrieved material may not describe your exact location, sample, or operating conditions. No cause should be assigned without suitable measurements and confirmatory investigation.`;
  } else {
    answer = 'I could not retrieve a sufficiently relevant source for this question. Try adding the scientific subject, parameter, location, or time period. I will not invent an evidence-based answer when relevant sources are unavailable.';
  }
  if (contextQuestion && context) {
    const measured = context.metrics?.length ? context.metrics.map(([label, value, unit]) => `${label}: ${value}${unit ? ` ${unit}` : ''}`).join('; ') : 'No numeric measurements are attached.';
    const flags = context.flags?.length ? context.flags.map(flag => flag.label).join(', ') : 'No configured screening flags are reported.';
    answer += `\n\n## Selected investigation context\n${context.siteName || 'Selected site'}: ${context.summary || 'No assessment summary is available.'}\nMeasurements supplied: ${measured}.\nScreening flags: ${flags}. A screening flag is a prompt for follow-up, not a confirmed diagnosis. Nearby mapped infrastructure is geographic context only and does not establish pollution or causation.`;
    answer += '\n\n## Suggested next checks\nConfirm units, sample date, sampling method, instrument calibration, and the applicable standard. For health or drinking-water decisions, obtain suitable accredited laboratory testing.';
  }
  const refs = OFFICIAL_REFERENCES.filter(item => item.keys.test(question)).slice(0, 3);
  return { text: simplify(answer, language), pages: useful, officialReferences: refs, contextUsed: Boolean(context && contextQuestion), contextEvidence: contextText };
}

async function searchOpenAlex(question, signal) {
  const url = new URL(OPENALEX_API);
  url.search = new URLSearchParams({ search: question, 'per-page': '6', select: 'id,doi,title,publication_year,authorships,primary_location,abstract_inverted_index' });
  const result = await fetchJson(url, signal);
  return (result.results || []).slice(0, 6).map(item => ({
    type: 'Research', title: item.title || 'Research work', year: item.publication_year || null,
    authors: (item.authorships || []).slice(0, 3).map(author => author.author?.display_name).filter(Boolean).join(', '),
    extract: abstractFromInvertedIndex(item.abstract_inverted_index).slice(0, 2400),
    url: item.doi ? (item.doi.startsWith('http') ? item.doi : `https://doi.org/${item.doi}`) : item.primary_location?.landing_page_url || item.id,
  })).filter(item => item.title && item.url);
}

export async function researchQuestion(question, { signal, context, language = 'en' } = {}) {
  const searchJob = fetch('/api/research', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal,
    body: JSON.stringify({ question }),
  }).then(async response => {
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw Object.assign(new Error(payload.error || `Web search returned HTTP ${response.status}`), { status: response.status, code: payload.code });
    return payload;
  });
  const jobs = await Promise.allSettled([searchJob, searchOpenAlex(question, signal)]);
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  const web = jobs[0].status === 'fulfilled' ? jobs[0].value : null;
  const research = jobs[1].status === 'fulfilled' ? jobs[1].value : [];
  const webPages = (web?.results || []).map(item => ({
    type: 'Web search', title: item.title || item.url, extract: item.raw_content || item.content || '',
    description: item.content || '', url: item.url, score: item.score, year: item.published_date || null,
  }));
  const pages = [...webPages, ...research];
  const answer = buildGroundedAnswer(question, pages, context, language, web?.answer || '');
  const configError = jobs[0].status === 'rejected' ? jobs[0].reason?.message || 'Web search unavailable.' : '';
  return {
    ...answer, pages: answer.pages,
    sourceStatus: { tavily: jobs[0].status === 'fulfilled', research: jobs[1].status === 'fulfilled' },
    configurationError: configError,
    searchProvider: web?.provider || 'Tavily Web Search',
  };
}
