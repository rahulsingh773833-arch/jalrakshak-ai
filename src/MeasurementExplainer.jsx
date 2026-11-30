import { useEffect, useMemo, useState } from 'react';
import { BookOpenText, Volume2, VolumeX } from 'lucide-react';
import { explainAssessment, explainMeasurement } from '../measurementExplanation.js';

function speak(text, onFinish) {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.94;
  utterance.pitch = 1;
  utterance.onend = onFinish;
  utterance.onerror = onFinish;
  window.speechSynthesis.speak(utterance);
  return true;
}

export default function MeasurementExplainer({ metrics = [], assessment = {}, profile = 'surface', sourceLabel = 'selected data source' }) {
  const [expanded, setExpanded] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const explanations = useMemo(() => metrics.map(metric => explainMeasurement(metric, { profile, source: sourceLabel })), [metrics, profile, sourceLabel]);
  const overall = useMemo(() => explainAssessment(assessment), [assessment]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  const speakOne = item => {
    const ok = speak(`${item.label}. The value is ${item.value}. In simple terms, ${item.everyday} ${item.reading} Why it matters: ${item.why} Important limitation: ${item.caveat}`, () => setSpeaking(false));
    setSpeaking(ok);
  };
  const speakAll = () => {
    const text = `${overall.title}. ${overall.explanation} ${overall.caveat} ` + explanations.map(item => `${item.label}, ${item.value}. ${item.everyday} ${item.reading} ${item.caveat}`).join(' Next measurement. ');
    setSpeaking(speak(text, () => setSpeaking(false)));
  };
  const stop = () => { window.speechSynthesis?.cancel(); setSpeaking(false); };
  return <section className="measurement-explainer" aria-label="Plain-language measurement explanations">
    <div className="measurement-overview"><strong>{overall.title}</strong><p>{overall.explanation}</p><small>{overall.caveat}</small></div>
    <div className="measurement-explainer-heading">
      <div><span className="section-eyebrow">EXPLAINABLE MEASUREMENT ASSISTANT</span><h3><BookOpenText size={16}/> Understand these readings</h3></div>
      <div className="measurement-explainer-actions">
        <button type="button" onClick={speakAll}><Volume2 size={13}/> Read all</button>
        <button type="button" onClick={stop} disabled={!speaking}><VolumeX size={13}/> Stop</button>
      </div>
    </div>
    <p className="measurement-explainer-intro">Plain-language explanations of the values currently attached to this site. Screening comments are clearly separated from laboratory facts and do not certify water safety.</p>
    {!explanations.length ? <p className="measurement-explainer-empty">Add a sensor, manual or laboratory measurement to receive an explanation here.</p> : <div className="measurement-explainer-list">
      {explanations.map((item, index) => <article className={`measurement-explainer-item ${expanded === index ? 'open' : ''}`} key={`${item.label}-${index}`}>
        <button type="button" className="measurement-explainer-toggle" onClick={() => setExpanded(expanded === index ? -1 : index)} aria-expanded={expanded === index}>
          <span><strong>{item.label}</strong><small>{item.value}</small></span><span>{expanded === index ? '−' : '+'}</span>
        </button>
        {expanded === index && <div className="measurement-explainer-detail">
          <p><strong>In everyday language:</strong> {item.everyday}</p>
          <p><strong>What this reading suggests:</strong> {item.reading}</p>
          <p><strong>Why it matters:</strong> {item.why}</p>
          <p><strong>What it cannot tell us:</strong> {item.caveat}</p>
          <small>{item.meaning} · Source: {item.source}. {item.profileNote}</small>
          <button type="button" className="measurement-explainer-speak" onClick={() => speakOne(item)}><Volume2 size={12}/> Speak this explanation</button>
        </div>}
      </article>)}
    </div>}
  </section>;
}
