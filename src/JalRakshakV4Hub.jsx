import { useMemo, useState } from 'react';
import {
  Activity, Bot, BrainCircuit, Camera, ChartNoAxesCombined, Database, Droplets,
  FileText, FlaskConical, Globe2, MapPin, RadioTower, Settings2, Waves, Box
} from 'lucide-react';
import { answerWaterQuestion } from '../v4Intelligence.js';

const MODULES = [
  { id: 'command', label: 'Command Center', icon: Activity, description: 'System overview' },
  { id: 'intelligence', label: 'AI Intelligence Lab', icon: BrainCircuit, description: 'Explainable assessment' },
  { id: 'pollution', label: 'Pollution Vision AI', icon: Camera, description: 'Photo inspection' },
  { id: 'quality', label: 'Water Quality Lab', icon: FlaskConical, description: 'Measurements' },
  { id: 'predictive', label: 'Predictive Intelligence', icon: ChartNoAxesCombined, description: 'Model training' },
  { id: 'explorer', label: 'Waterbody Explorer', icon: MapPin, description: 'GPS and maps' },
  { id: 'hologram', label: 'Hologram Studio', icon: Box, description: '3D digital twin' },
  { id: 'sensors', label: 'Sensor Network', icon: RadioTower, description: 'Device readings' },
  { id: 'data', label: 'Data Laboratory', icon: Database, description: 'Import datasets' },
  { id: 'assistant', label: 'AI Assistant', icon: Bot, description: 'Investigation help' },
  { id: 'reports', label: 'Report Center', icon: FileText, description: 'Export findings' },
  { id: 'settings', label: 'Settings', icon: Settings2, description: 'Assessment profile' },
];

function jumpTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function JalRakshakV4Hub({ selected, assessment, fusedData, assessmentProfile, onProfileChange }) {
  const [active, setActive] = useState('command');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [showAdvancedGuide, setShowAdvancedGuide] = useState(false);
  const measured = useMemo(() => (selected?.metrics || []).filter(row => {
    const value = Number.parseFloat(String(row[1]).replaceAll(',', ''));
    return Number.isFinite(value);
  }), [selected]);
  const selectModule = id => {
    setActive(id);
    if (id === 'quality') jumpTo('#manual-assessment-panel');
    if (id === 'explorer') jumpTo('#waterbody-explorer');
    if (id === 'hologram') jumpTo('#hologram-scene');
    if (id === 'sensors') jumpTo('#sensor-network');
    if (id === 'data') jumpTo('#data-laboratory');
    if (id === 'predictive') jumpTo('#predictive-lab');
    if (id === 'reports') jumpTo('#report-center');
  };
  const ask = event => {
    event.preventDefault();
    setAnswer(answerWaterQuestion(question, { selected, assessment, fusedData }));
  };
  const onPhoto = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setPhotoName(file.name);
  };

  return <section className="v4-hub" aria-label="JalRakshak AI 4.2 command center">
    <div className="v4-hub-heading">
      <div><span className="section-eyebrow">AUTONOMOUS WATER INTELLIGENCE PLATFORM</span>
        <h2>JALRAKSHAK <span>AI 4.2</span></h2>
        <p>Explore · Analyze · Predict · Protect — one connected environmental workspace</p></div>
      <div className="v4-status"><i /> V4 WORKSPACE ACTIVE <small>LOCAL ANALYSIS · SOURCE-AWARE</small></div>
    </div>
    <section className="v4-beginner-start" aria-label="Quick start guide">
      <div className="v4-beginner-copy">
        <span className="section-eyebrow">NEW HERE? START WITH THESE 3 STEPS</span>
        <h3>Water investigation, made simple</h3>
        <p>You do not need scientific or technical experience. Follow the steps in order; advanced laboratories remain available whenever you need them.</p>
      </div>
      <div className="v4-quick-steps">
        <button type="button" className="v4-quick-step" onClick={() => selectModule('explorer')}>
          <span className="v4-step-number">1</span><span><strong>Find a waterbody</strong><small>Use GPS, search a place, or enter coordinates.</small></span><MapPin size={17}/>
        </button>
        <button type="button" className="v4-quick-step" onClick={() => selectModule('quality')}>
          <span className="v4-step-number">2</span><span><strong>Add water readings</strong><small>Enter actual test values or import a report.</small></span><FlaskConical size={17}/>
        </button>
        <button type="button" className="v4-quick-step" onClick={() => selectModule('intelligence')}>
          <span className="v4-step-number">3</span><span><strong>Understand the result</strong><small>See flags, explanations and next steps.</small></span><BrainCircuit size={17}/>
        </button>
      </div>
      <button type="button" className="v4-guide-toggle" aria-expanded={showAdvancedGuide} onClick={() => setShowAdvancedGuide(value => !value)}>
        {showAdvancedGuide ? 'Hide' : 'Show'} advanced capabilities and data limitations
      </button>
      {showAdvancedGuide && <div className="v4-advanced-guide">
        <span><strong>Advanced tools:</strong> sensor gateway, predictive model training, 3D hologram, data fusion, map layers and downloadable reports.</span>
        <span><strong>Important:</strong> map locations are not water tests. AI screening is not a certified diagnosis. Only connected hardware or documented laboratory results count as measured data.</span>
      </div>}
    </section>
    <nav className="v4-module-nav" aria-label="JalRakshak laboratories">
      {MODULES.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={active === id ? 'active' : ''} onClick={() => selectModule(id)}><Icon size={15}/><span>{label}</span></button>)}
    </nav>
    <div className="v4-module-panel">
      {active === 'command' && <div className="v4-overview">
        <div className="v4-overview-copy"><span className="section-eyebrow">MISSION CONTROL / CURRENT INVESTIGATION</span><h3>{selected?.name || 'No waterbody selected'}</h3><p>{selected?.location || 'Select a waterbody or use the explorer to begin.'}</p><span className="v4-assessment">{assessment?.priorityLabel || 'Awaiting measurements'}</span></div>
        <div className="v4-stat"><strong>{measured.length}</strong><span>MEASURED PARAMETERS</span></div>
        <div className="v4-stat"><strong>{assessment?.flags?.length || 0}</strong><span>SCREENING FLAGS</span></div>
        <div className="v4-stat"><strong>{fusedData?.hasDeviceSensorData ? 'DEVICE' : fusedData?.hasLabReport ? 'LAB' : 'MANUAL / DEMO'}</strong><span>ACTIVE DATA SOURCE</span></div>
      </div>}
      {active === 'intelligence' && <div className="v4-content">
        <h3><BrainCircuit size={17}/> Explainable AI Intelligence Laboratory</h3>
        <p>Current assessment is calculated from the selected site's recorded measurements. It is transparent screening logic, not a trained diagnostic AI or a certified water-quality verdict.</p>
        <div className="v4-result-line"><strong>{assessment?.priorityLabel || 'Insufficient data'}</strong><span>{assessment?.summary || 'Add measured values to start an assessment.'}</span></div>
        <button className="secondary-button" onClick={() => jumpTo('#manual-assessment-panel')}>Add or review measurements</button>
      </div>}
      {active === 'pollution' && <div className="v4-content">
        <h3><Camera size={17}/> Pollution Vision Inspection</h3>
        <p>Upload a waterbody photograph for an on-screen visual review. This build provides image preview only; a validated computer-vision model is not configured, so it will not claim to detect waste or chemical contamination automatically.</p>
        <label className="v4-upload"><Camera size={16}/> Choose waterbody photograph<input type="file" accept="image/*" onChange={onPhoto}/></label>
        {photoUrl && <div className="v4-photo-review"><img src={photoUrl} alt="Uploaded waterbody inspection preview"/><div><strong>{photoName}</strong><span>Image loaded locally · no AI classification performed</span><button className="secondary-button" onClick={() => { URL.revokeObjectURL(photoUrl); setPhotoUrl(''); setPhotoName(''); }}>Remove image</button></div></div>}
        <div className="v4-caveat">Photographs cannot establish pH, dissolved chemicals, pathogens, or drinking-water safety. Use field observations and laboratory sampling.</div>
      </div>}
      {active === 'quality' && <div className="v4-content"><h3><FlaskConical size={17}/> Water Quality Laboratory</h3><p>Use the measurement form below to add actual readings. Missing values are not treated as zero.</p><div className="v4-chip-row">{measured.map(row => <span key={row[0]}>{row[0]}: <b>{row[1]} {row[2]}</b></span>)}</div><button className="secondary-button" onClick={() => jumpTo('#manual-assessment-panel')}>Open measurement input</button></div>}
      {active === 'predictive' && <div className="v4-content"><h3><ChartNoAxesCombined size={17}/> Predictive Intelligence</h3><p>The existing training workspace requires a user-provided, documented, labelled dataset. No prediction is generated until a model is trained and evaluated.</p><button className="secondary-button" onClick={() => jumpTo('#predictive-lab')}>Open model training workspace</button></div>}
      {active === 'explorer' && <div className="v4-content"><h3><Globe2 size={17}/> Waterbody Explorer</h3><p>Use GPS, coordinates, or place search in the existing map explorer. Map lookup failure means data unavailable, not that a waterbody does not exist.</p><button className="secondary-button" onClick={() => jumpTo('#waterbody-explorer')}>Open map explorer</button></div>}
      {active === 'hologram' && <div className="v4-content"><h3><Waves size={17}/> Hologram Studio</h3><p>The existing Three.js digital twin supports camera interaction. Geometry without a mapped source is labelled schematic.</p><button className="secondary-button" onClick={() => jumpTo('#hologram-scene')}>Open 3D scene</button></div>}
      {active === 'sensors' && <div className="v4-content"><h3><RadioTower size={17}/> Sensor Network</h3><p>Connect a supported sensor through the existing gateway. Synthetic demonstration readings are labelled and must not be mistaken for live hardware.</p><button className="secondary-button" onClick={() => jumpTo('#sensor-network')}>Open sensor gateway</button></div>}
      {active === 'data' && <div className="v4-content"><h3><Database size={17}/> Data Laboratory</h3><p>Import supported CSV, JSON, XML, text, PDF, and spreadsheet records using the existing import workflow. Review extracted values before using them.</p><button className="secondary-button" onClick={() => jumpTo('#data-laboratory')}>Open dataset import</button></div>}
      {active === 'assistant' && <div className="v4-content"><h3><Bot size={17}/> Investigation Assistant</h3><p>Context-aware local helper using the current investigation values and screening results. It does not call an external generative AI service.</p><form className="v4-assistant-form" onSubmit={ask}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about the current water assessment…" aria-label="Question about current water assessment"/><button className="primary-button" type="submit" disabled={!question.trim()}>Ask</button></form>{answer && <div className="v4-answer" role="status">{answer}</div>}</div>}
      {active === 'reports' && <div className="v4-content"><h3><FileText size={17}/> Report Center</h3><p>Generate the current inspection report from measured data, data provenance, screening flags, and recommendations.</p><button className="primary-button" onClick={() => jumpTo('#report-center')}>Go to report export</button></div>}
      {active === 'settings' && <div className="v4-content"><h3><Settings2 size={17}/> Assessment Settings</h3><p>Select the screening profile used by the existing water-quality assessment.</p><div className="v4-setting-options"><label><input type="radio" name="v4profile" checked={assessmentProfile === 'surface'} onChange={() => onProfileChange('surface')}/> Surface-water screening</label><label><input type="radio" name="v4profile" checked={assessmentProfile === 'bis10500'} onChange={() => onProfileChange('bis10500')}/> BIS IS 10500 comparison profile</label></div><small>Confirm applicable standards, sampling methods, units and intended water use before interpreting any result.</small></div>}
    </div>
  </section>;
}
