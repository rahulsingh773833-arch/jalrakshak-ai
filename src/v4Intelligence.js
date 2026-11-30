const KNOWN = [
  ['pH', /\bph\b/i], ['Turbidity', /turbidity/i], ['TDS', /\btds\b/i],
  ['Dissolved oxygen', /dissolved oxygen|\bdo\b/i], ['BOD', /\bbod\b|biochemical oxygen demand/i],
  ['COD', /\bcod\b|chemical oxygen demand/i], ['Temperature', /temperature/i],
  ['Conductivity', /conductivity/i], ['Nitrate', /nitrate/i], ['Phosphate', /phosphate/i],
];

export function answerWaterQuestion(question, { selected, assessment, fusedData } = {}) {
  const q = String(question || '').trim().toLowerCase();
  const metrics = Array.isArray(selected?.metrics) ? selected.metrics : [];
  const measured = metrics.filter(row => Number.isFinite(Number.parseFloat(String(row[1]).replaceAll(',', ''))));
  if (!q) return 'Enter a question about the current investigation.';
  if (/what.*(site|waterbody|location)|where/.test(q)) {
    return `${selected?.name || 'No waterbody selected'} — ${selected?.location || 'No location recorded'}. Location and map context do not establish water quality.`;
  }
  if (/source|provenance|where.*data|sensor|lab/.test(q)) {
    const source = fusedData?.hasDeviceSensorData ? 'device sensor readings are present' : fusedData?.hasLabReport ? 'laboratory-uploaded readings are present' : 'no connected device or laboratory source is currently linked';
    return `For this investigation, ${source}. Check each value's timestamp, units, calibration and source record before relying on it.`;
  }
  if (/flag|abnormal|problem|risk|status|assessment/.test(q)) {
    const flags = assessment?.flags || [];
    return flags.length
      ? `${assessment.priorityLabel}. ${flags.map(f => `${f.label}: ${f.value}${f.unit ? ` ${f.unit}` : ''} — ${f.message}`).join(' ')} These are screening triggers, not proof of contamination.`
      : `${assessment?.priorityLabel || 'Insufficient data'}. ${assessment?.summary || 'No assessment summary is available.'} No configured trigger is not a safety clearance.`;
  }
  if (/missing|not measured|available|parameter/.test(q)) {
    const names = KNOWN.map(([name, matcher]) => `${name}: ${metrics.some(row => matcher.test(String(row[0]))) ? 'recorded' : 'not recorded'}`);
    return `Current dataset contains ${measured.length} numeric measurement(s). ${names.join('; ')}. Unreported parameters remain unknown, not zero.`;
  }
  if (/next|recommend|do now|investigat/.test(q)) {
    return (assessment?.nextSteps?.length ? assessment.nextSteps.join(' ') : 'Add traceable measurements, verify units and calibration, and arrange suitable laboratory testing for the intended use.') + ' Do not use this prototype as a drinking-water safety certificate.';
  }
  return `I can summarize the current investigation, its screening flags, recorded parameters, data sources, or suggested next steps. Current site: ${selected?.name || 'not selected'}; numeric measurements: ${measured.length}.`;
}
