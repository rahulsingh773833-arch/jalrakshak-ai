import { useMemo, useState } from 'react';
import { Download, FileJson, FileSpreadsheet, Printer, Save, GitCompareArrows, Trash2 } from 'lucide-react';

function safeName(value) { return String(value || 'water-investigation').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 55) || 'water-investigation'; }
function csvCell(value) { return `"${String(value ?? '').replaceAll('"', '""')}"`; }
function download(filename, content, type) {
  const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character])); }

export default function InvestigationReportTools({ siteId, siteName, metrics = [], assessment, fusion, profile = 'surface', location = null, structures = [] }) {
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jalrakshak.reportSnapshots.v1') || '[]'); } catch { return []; }
  });
  const report = useMemo(() => ({
    application: 'JalRakshak AI', version: '5.0.1-dev', generatedAt: new Date().toISOString(), site: { id: siteId, name: siteName, coordinates: location?.coordinates || null },
    profile, dataProvenance: fusion?.provenance || [], sourceMix: fusion?.sourceMix || {},
    measurements: metrics.map(([label, value, unit]) => ({ parameter: label, value, unit: unit || null })),
    assessment: { measuredCount: assessment?.measuredCount ?? 0, screenedCount: assessment?.screenedCount ?? 0, priority: assessment?.priorityLabel || 'Not assessed', summary: assessment?.summary || 'No assessment available', flags: assessment?.flags || [], hypotheses: assessment?.hypotheses || [], nextSteps: assessment?.nextSteps || [], thresholdSource: assessment?.thresholdSource || null },
    mappedStructures: structures.map(item => ({ name: item.name || item.label, category: item.category, distanceM: item.distanceM ?? null, source: item.source || 'Map provider' })),
    limitations: ['Map proximity does not prove a discharge connection or pollution source.', 'Screening flags are prompts for verification, not a safety verdict.', 'Missing measurements are unknown, not zero.', 'Predictions are estimates and must be validated against calibrated field or laboratory measurements.', 'Mapped 3D heights and schematic geometry are not engineering survey data.'],
  }), [siteId, siteName, metrics, assessment, fusion, profile, location, structures]);
  const stem = safeName(siteName);
  const exportJson = () => { download(`${stem}-jalrakshak-report.json`, JSON.stringify(report, null, 2), 'application/json'); setMessage('JSON report exported.'); };
  const exportCsv = () => {
    const rows = [['Parameter', 'Value', 'Unit', 'Data source']];
    for (const item of report.measurements) {
      const source = report.dataProvenance.find(entry => String(entry.label || entry.key || '').toLowerCase().includes(item.parameter.toLowerCase().split(' ')[0]))?.source || '';
      rows.push([item.parameter, item.value, item.unit || '', source]);
    }
    rows.push([], ['Assessment priority', report.assessment.priority], ['Summary', report.assessment.summary]);
    for (const flag of report.assessment.flags) rows.push(['Screening flag', flag.label, `${flag.value} ${flag.unit || ''}`, flag.tone]);
    download(`${stem}-measurements.csv`, rows.map(row => row.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8'); setMessage('CSV measurements exported.');
  };
  const printReport = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=720');
    if (!printWindow) { setMessage('Allow pop-ups to create a printable PDF report.'); return; }
    const rows = report.measurements.map(item => `<tr><td>${escapeHtml(item.parameter)}</td><td>${escapeHtml(item.value)}</td><td>${escapeHtml(item.unit || '—')}</td></tr>`).join('');
    const flags = report.assessment.flags.map(flag => `<li>${escapeHtml(flag.label)}: ${escapeHtml(flag.value)} ${escapeHtml(flag.unit || '')} — ${escapeHtml(flag.message || '')}</li>`).join('') || '<li>No configured screening flags reported.</li>';
    printWindow.document.write(`<!doctype html><html><head><title>${escapeHtml(siteName)} · JalRakshak report</title><style>body{font:14px Arial,sans-serif;color:#172b38;max-width:900px;margin:36px auto;padding:0 24px}h1,h2{color:#07566c}small,.note{color:#526b78}table{border-collapse:collapse;width:100%;margin:18px 0}td,th{border:1px solid #b9cbd3;padding:9px;text-align:left}th{background:#eaf3f6}.notice{padding:12px;background:#fff6dc;border-left:4px solid #d79a22;line-height:1.5}.footer{margin-top:28px;border-top:1px solid #ccd8dd;padding-top:12px;font-size:11px;color:#536b76}@media print{body{margin:0;max-width:none}}</style></head><body><h1>JalRakshak AI · Water Investigation Report</h1><p><b>Site:</b> ${escapeHtml(siteName)}<br><b>Generated:</b> ${escapeHtml(report.generatedAt)}<br><b>Profile:</b> ${escapeHtml(profile)}<br><b>Data sources:</b> ${escapeHtml(Object.keys(report.sourceMix).filter(key => report.sourceMix[key]).join(', ') || 'Not specified')}</p><h2>Measurements</h2><table><thead><tr><th>Parameter</th><th>Value</th><th>Unit</th></tr></thead><tbody>${rows || '<tr><td colspan="3">No measurements</td></tr>'}</tbody></table><h2>Screening assessment</h2><p><b>${escapeHtml(report.assessment.priority)}</b></p><p>${escapeHtml(report.assessment.summary)}</p><ul>${flags}</ul><h2>Recommended follow-up</h2><ul>${report.assessment.nextSteps.map(step => `<li>${escapeHtml(step)}</li>`).join('') || '<li>Collect validated measurements.</li>'}</ul><div class="notice"><b>Important:</b> This report is decision support, not a water-safety certificate. Screening triggers are not proof of contamination. Confirm units, calibration, sampling method and results with a qualified laboratory or authority. Missing measurements are unknown, not zero.</div><div class="footer">JalRakshak AI ${report.version} · ${escapeHtml(report.assessment.thresholdSource || 'Prototype screening rules')} · Generated locally from the currently selected investigation.</div><script>window.onload=()=>window.print()</script></body></html>`);
    printWindow.document.close(); setMessage('Printable report opened. Choose “Save as PDF” in the print dialog.');
  };
  const saveSnapshot = () => {
    const next = [{ id: `${Date.now()}`, timestamp: report.generatedAt, siteId, siteName, report }, ...saved].slice(0, 12);
    setSaved(next); localStorage.setItem('jalrakshak.reportSnapshots.v1', JSON.stringify(next)); setMessage('Investigation snapshot saved in this browser.');
  };
  const sameSite = saved.filter(item => item.siteId === siteId);
  const comparison = sameSite.length >= 2 ? { previous: sameSite[1], current: sameSite[0] } : null;
  const removeSnapshots = () => { const next = saved.filter(item => item.siteId !== siteId); setSaved(next); localStorage.setItem('jalrakshak.reportSnapshots.v1', JSON.stringify(next)); setMessage('Saved snapshots for this site removed.'); };
  return <section className="platform-panel report-tools-panel" aria-labelledby="report-tools-title">
    <div className="platform-panel-heading"><div><span className="section-eyebrow">EXPORT · TRACEABILITY · TREND REVIEW</span><h2 id="report-tools-title"><FileSpreadsheet size={18}/> Investigation reports & comparison</h2></div><span className="assessment-chip">LOCAL EXPORTS</span></div>
    <p className="platform-panel-intro">Create a portable evidence bundle, export measurement rows, print a PDF, and save snapshots for later comparison. Snapshots are stored in this browser only.</p>
    <div className="report-action-grid"><button className="secondary-button" onClick={exportJson}><FileJson size={14}/> Export full JSON</button><button className="secondary-button" onClick={exportCsv}><FileSpreadsheet size={14}/> Export measurements CSV</button><button className="secondary-button" onClick={printReport}><Printer size={14}/> Print / Save PDF</button><button className="primary-button" onClick={saveSnapshot}><Save size={14}/> Save snapshot</button></div>
    {message && <div className="platform-feedback info" role="status">{message}</div>}
    <div className="report-snapshot-row"><span><b>{sameSite.length}</b> saved snapshot(s) for this site</span>{sameSite.length > 0 && <button className="secondary-button" onClick={removeSnapshots}><Trash2 size={13}/> Clear site snapshots</button>}</div>
    {comparison ? <div className="report-comparison"><div className="snapshot-history-head"><strong><GitCompareArrows size={14}/> Latest two snapshots</strong><span>{new Date(comparison.previous.timestamp).toLocaleDateString()} → {new Date(comparison.current.timestamp).toLocaleDateString()}</span></div><div className="report-compare-grid"><div><small>Previous screening</small><strong>{comparison.previous.report.assessment.priority}</strong><span>{comparison.previous.report.measurements.length} measurements · {comparison.previous.report.assessment.flags.length} flags</span></div><div><small>Latest screening</small><strong>{comparison.current.report.assessment.priority}</strong><span>{comparison.current.report.measurements.length} measurements · {comparison.current.report.assessment.flags.length} flags</span></div></div><small>Snapshot comparison is descriptive; changed values may reflect sampling, units, methods or source differences.</small></div> : <div className="platform-empty"><GitCompareArrows size={18}/><strong>Save at least two snapshots to compare</strong><span>Use the same site and confirm matching parameter units and sampling methods before interpreting trends.</span></div>}
  </section>;
}
