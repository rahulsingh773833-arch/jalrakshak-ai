export function cleanWikipediaQuestion(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').slice(0, 500);
}

export function buildWikipediaExplanation(question, page) {
  const title = String(page?.title || 'This topic').trim();
  const extract = String(page?.extract || '').trim();
  if (!extract) return `I found the Wikipedia article “${title}”, but its summary did not contain enough readable information to explain this question. Open the source article for the full entry.`;
  const sentences = extract.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [extract];
  const short = sentences.slice(0, 5).join(' ').trim();
  const asksMeaning = /\b(what is|what are|meaning|explain|define|how does|how do|why)\b/i.test(question);
  return asksMeaning
    ? `${title}, in simple terms: ${short}`
    : `The closest Wikipedia topic I found is ${title}. Here is the key background in everyday language: ${short}`;
}
