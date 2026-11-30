import { useEffect, useRef, useState } from 'react';
import { ExternalLink, LoaderCircle, MessageCircle, Search, Send, Volume2, VolumeX, Sparkles, BrainCircuit, Globe2 } from 'lucide-react';
import { cleanQuestion, researchQuestion } from '../hybridKnowledge.js';

export default function JalRakshakResearchAssistant({ context = null }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const language = 'en';
  const [history, setHistory] = useState([]);
  const abortRef = useRef(null);

  useEffect(() => () => {
    abortRef.current?.abort();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const ask = async event => {
    event?.preventDefault();
    const prompt = cleanQuestion(question);
    if (!prompt || busy) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true); setError(''); setAnswer(null);
    window.speechSynthesis?.cancel(); setSpeaking(false);
    try {
      const result = await researchQuestion(prompt, { signal: controller.signal, context, language });
      setAnswer({ question: prompt, ...result });
      setHistory(items => [...items.slice(-5), { question: prompt, text: result.text }]);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') setError('Knowledge sources could not be reached. Check the internet connection and try again.');
    } finally { if (!controller.signal.aborted) setBusy(false); }
  };

  const speak = () => {
    if (!answer?.text || !('speechSynthesis' in window)) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const utterance = new SpeechSynthesisUtterance(answer.text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN'; utterance.rate = 0.94;
    utterance.onend = () => setSpeaking(false); utterance.onerror = () => setSpeaking(false);
    setSpeaking(true); window.speechSynthesis.speak(utterance);
  };

  return <section className="wiki-assistant hybrid-ai-assistant" aria-labelledby="wiki-assistant-title">
    <div className="wiki-assistant-topline"><div className="wiki-assistant-brand"><span className="wiki-assistant-icon"><BrainCircuit size={21} /></span><div><span className="wiki-kicker">JALRAKSHAK INTELLIGENCE · ASK ANYTHING</span><h2 id="wiki-assistant-title">JalRakshak AI — Research & Water Intelligence Assistant</h2><p>Ask general questions, explore water science, or ask about the selected site's measurements and mapped surroundings.</p></div></div><span className="wiki-powered"><Sparkles size={12} /> HYBRID KNOWLEDGE</span></div>
    <div className="hybrid-ai-source-strip"><span><Search size={12}/> Tavily web search</span><span><Globe2 size={12}/> OpenAlex research papers</span><span><ActivityIcon/> Current investigation context</span><label className="hybrid-language-label">Answer language <strong>English</strong> · Hindi voice depends on installed browser voices</label></div>
    <form className="wiki-question-form" onSubmit={ask}><Search size={18} aria-hidden="true"/><input value={question} onChange={event => setQuestion(event.target.value)} maxLength={500} aria-label="Ask JalRakshak AI a question" placeholder="Ask anything… e.g. Why is dissolved oxygen low at this site?"/><button type="submit" disabled={busy || !question.trim()}><Send size={15}/>{busy ? 'Researching' : 'Ask JalRakshak'}</button></form>
    <div className="wiki-assistant-hints"><span><MessageCircle size={12}/> Plain-language answers</span><span><ExternalLink size={12}/> Source links included</span><span><Volume2 size={12}/> Read aloud</span><span><ActivityIcon/> Site-aware explanations</span></div>
    {busy && <div className="wiki-status" role="status"><LoaderCircle className="wiki-spin" size={17}/> Searching the web and scientific research records, filtering relevant sources, and preparing an evidence-based answer…</div>}
    {error && <div className="wiki-error" role="alert">{error}</div>}
    {answer && <div className="wiki-answer" aria-live="polite"><div className="wiki-answer-heading"><strong>JALRAKSHAK EXPLANATION</strong><button type="button" onClick={speak} disabled={!('speechSynthesis' in window)}>{speaking ? <VolumeX size={14}/> :  <Volume2 size={14}/>}{speaking ? 'Stop reading' : 'Read aloud'}</button></div><div className="wiki-question-echo">{answer.question}</div><div className="hybrid-source-status">Tavily web search: {answer.sourceStatus?.tavily ? 'available' : 'unavailable'} · OpenAlex research: {answer.sourceStatus?.research ? 'available' : 'unavailable'}</div>{answer.configurationError && <div className="wiki-error" role="status">{answer.configurationError} Configure TAVILY_API_KEY on the server to enable web search.</div>}<p className="hybrid-answer-text">{answer.text}</p>{answer.contextUsed && <div className="hybrid-context-note"><strong>Current investigation context used</strong><small>{context?.siteName} · {context?.metrics?.length || 0} measurement(s) · {context?.flags?.length || 0} screening flag(s)</small></div>}{answer.contextUsed && <details className="hybrid-evidence-details"><summary>Show investigation evidence supplied to this answer</summary><pre>{answer.contextEvidence}</pre></details>}{answer.pages?.length > 0 && <div className="wiki-sources"><strong>RETRIEVED SOURCES</strong>{answer.pages.map((page, index) => <a key={`${page.url}-${index}`} href={page.url} target="_blank" rel="noreferrer"><span><b>{page.title}</b><small>{page.type}{page.year ? ` · ${page.year}` : ''}{page.authors ? ` · ${page.authors}` : ''}{page.description ? ` · ${page.description}` : ''}</small></span><ExternalLink size={13}/></a>)}</div>}{answer.officialReferences?.length > 0 && <div className="wiki-sources"><strong>OFFICIAL REFERENCE PORTALS · FURTHER READING</strong>{answer.officialReferences.map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer"><span><b>{item.title}</b><small>{item.note}</small></span><ExternalLink size={13}/></a>)}</div>}<small className="wiki-disclaimer">This is retrieval-grounded synthesis, not a certified expert opinion or a guaranteed answer to every question. Research abstracts can omit important methods and limitations. Official portals are suggested further reading unless explicitly listed as retrieved sources. Verify standards, dates, units and original evidence.</small></div>}
    {history.length > 0 && <details className="hybrid-ai-history"><summary>Recent questions ({history.length})</summary>{history.map((item, index) => <div key={`${item.question}-${index}`}><strong>{item.question}</strong><small>{item.text.slice(0, 240)}{item.text.length > 240 ? '…' : ''}</small></div>)}</details>}
    <div className="wiki-assistant-footnote">JalRakshak uses server-side Tavily web search for detailed, source-grounded answers and OpenAlex for scholarly research discovery. Search credentials stay on the server. Answers are evidence summaries, not certified laboratory or regulatory conclusions.</div>
  </section>;
}

function ActivityIcon() { return <span className="inline-activity-icon">●</span>; }
