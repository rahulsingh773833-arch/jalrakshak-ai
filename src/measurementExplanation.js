const EXPLANATIONS = [
  { match: /\bph\b/i, meaning: 'how acidic or alkaline the water is', everyday: 'Think of pH as a scale that tells us whether water is more like lemon juice (acidic), plain water (near neutral), or soapy water (alkaline).', why: 'It can affect aquatic life and how chemicals behave in water.', unit: 'pH units', caveat: 'pH does not identify a pollutant. Temperature, calibration and sampling can affect the reading.' },
  { match: /turbidity/i, meaning: 'how cloudy the water is because of suspended particles', everyday: 'A higher number usually means more tiny particles are floating in the water, making it look cloudy. Clear-looking water can still contain germs or dissolved chemicals.', why: 'Particles can reduce light, affect aquatic habitats and make disinfection less effective.', unit: 'NTU', caveat: 'Turbidity is not a direct count of germs and does not prove the water is safe or unsafe by itself.' },
  { match: /dissolved oxygen/i, meaning: 'how much oxygen is available in the water for aquatic organisms', everyday: 'Fish and many small water organisms need oxygen dissolved in water, much as people need oxygen in the air.', why: 'Low readings can stress aquatic life and may occur with stagnant water, warm conditions or organic matter breaking down.', unit: 'mg/L', caveat: 'Interpret it with water temperature, time of day, depth and local ecological conditions.' },
  { match: /\btds\b|total dissolved solids/i, meaning: 'the combined amount of dissolved material in the water', everyday: 'It is a broad estimate of dissolved salts and minerals. It is a bit like weighing all the dissolved ingredients together without identifying each ingredient.', why: 'A high result can point to mineral-rich water, salinity or a possible discharge that deserves more testing.', unit: 'mg/L', caveat: 'TDS cannot tell us which particular chemical is present or whether it is harmful.' },
  { match: /conductivity/i, meaning: 'how easily the water carries an electrical current', everyday: 'Water with more dissolved charged salts usually carries electricity more easily, so conductivity can act like a quick clue about dissolved ions.', why: 'It helps identify changes in dissolved salts and can be useful when comparing upstream and downstream samples.', unit: 'µS/cm', caveat: 'It does not identify the ions and is affected by temperature; check whether the instrument compensates for temperature.' },
  { match: /nitrate/i, meaning: 'the amount of nitrate measured in the sample', everyday: 'Nitrate is a form of nitrogen. It can enter water from fertiliser, sewage, animal waste and natural processes.', why: 'High nutrient levels can contribute to excessive plant or algae growth; drinking-water concerns need the correct standard and reporting basis.', unit: 'check report unit', caveat: 'Confirm whether the result is reported as nitrate (NO₃⁻) or nitrate-nitrogen (NO₃-N); the numbers are not interchangeable.' },
  { match: /phosphate/i, meaning: 'the amount of phosphate measured in the sample', everyday: 'Phosphate is a nutrient used by plants. Too much can help algae grow rapidly in lakes and ponds.', why: 'It can contribute to eutrophication, where excess plant growth later decomposes and can reduce oxygen.', unit: 'check report unit', caveat: 'Check whether the laboratory reports phosphorus or phosphate and whether the result is dissolved or total.' },
  { match: /ammonia/i, meaning: 'the amount of ammonia or ammonium reported', everyday: 'Ammonia can come from waste, sewage, fertiliser or the natural breakdown of organic matter.', why: 'Some forms can be toxic to aquatic life, and the risk depends strongly on pH and temperature.', unit: 'check report unit', caveat: 'Confirm whether the result is reported as NH₃, NH₄⁺ or nitrogen, and interpret it with pH and temperature.' },
  { match: /\bbod\b|biochemical oxygen demand/i, meaning: 'how much oxygen microorganisms may use while breaking down biodegradable material', everyday: 'It is a way of estimating how much oxygen could be used up as microbes break down organic waste in the water.', why: 'A higher BOD can indicate more biodegradable organic material and a greater potential to deplete oxygen.', unit: 'usually mg/L', caveat: 'The test duration and method matter; compare results from the same method.' },
  { match: /\bcod\b|chemical oxygen demand/i, meaning: 'the oxygen equivalent needed to chemically oxidise material in the sample', everyday: 'COD is a laboratory measure of material that can be chemically oxidised. It is a broad indicator, not a list of specific chemicals.', why: 'It helps track changes in wastewater or organic and chemically oxidisable loads.', unit: 'usually mg/L', caveat: 'COD does not identify the substance responsible and is not the same as BOD.' },
  { match: /e\.? ?coli|ecoli|coliform/i, meaning: 'the presence or amount of indicator bacteria', everyday: 'These bacteria are used as warning clues that faecal contamination may have reached the water. They are not a complete test for every disease-causing germ.', why: 'A confirmed positive result can require prompt public-health follow-up, especially for drinking-water supplies.', unit: 'check report unit', caveat: 'Confirm sample volume, method, detection limit and result with the laboratory. Do not use an unverified result as a safety clearance.' },
  { match: /temperature/i, meaning: 'the temperature of the water at the time of measurement', everyday: 'Water temperature changes how much oxygen it can hold and how quickly chemical and biological processes happen.', why: 'It helps interpret dissolved oxygen, aquatic conditions and some chemical measurements.', unit: '°C', caveat: 'Record the time, depth, location and whether the reading was taken in situ.' },
  { match: /water level|depth/i, meaning: 'the water height or depth at the measurement point', everyday: 'This tells us how high the water is or how deep it is at the point where it was measured.', why: 'It can help track seasonal changes, flood conditions and habitat depth.', unit: 'check report unit', caveat: 'A level needs a known reference point or gauge datum before it can be compared accurately over time.' },
  { match: /lead|mercury|cadmium|arsenic/i, meaning: 'the concentration of a potentially harmful trace element', everyday: 'This is a laboratory measurement of a specific element. A small-looking number can still matter, so it must be compared using the correct unit and standard.', why: 'Some trace elements can affect health or ecosystems depending on concentration, chemical form and exposure.', unit: 'check report unit', caveat: 'Confirm dissolved versus total concentration, detection limit, sample preparation and the applicable standard.' },
];

export function explainMeasurement([label, rawValue, unit = '', sourceTone = ''], { source = 'recorded measurement', profile = 'surface' } = {}) {
  const value = Number.parseFloat(String(rawValue ?? '').replaceAll(',', '').trim());
  const definition = EXPLANATIONS.find(item => item.match.test(String(label))) || {
    meaning: 'a recorded water or site indicator',
    everyday: 'This is a measured indicator. Its meaning depends on the test method, unit and local context.',
    why: 'It may help describe the site, but it should be interpreted with other measurements and reliable reference information.',
    unit: 'check report unit',
    caveat: 'This prototype does not have a validated interpretation rule for this parameter. Do not infer a safety status from it alone.',
  };
  const displayValue = Number.isFinite(value) ? `${value} ${unit}`.trim() : `${rawValue ?? 'not available'} ${unit}`.trim();
  let reading = 'No numeric interpretation is available for this entry.';
  if (Number.isFinite(value)) {
    if (/\bph\b/i.test(label)) reading = value < 6.5 ? 'This is on the acidic side of the prototype screening band.' : value > 8.5 ? 'This is on the alkaline side of the prototype screening band.' : 'This falls within the prototype pH screening band of 6.5 to 8.5.';
    else if (/turbidity/i.test(label)) reading = profile === 'bis10500' ? (value > 5 ? 'This is above the BIS drinking-water permissible value of 5 NTU (which applies only in the absence of an alternate source); it is also above the 1 NTU acceptable value.' : value > 1 ? 'This is above the BIS drinking-water acceptable value of 1 NTU but does not exceed the 5 NTU permissible value used only in the absence of an alternate source.' : 'This is at or below the BIS drinking-water acceptable value of 1 NTU.') : value > 25 ? 'This is a high turbidity reading against the prototype review bands.' : value > 5 ? 'This is above the prototype 5 NTU review trigger.' : 'This is at or below the prototype 5 NTU review trigger.';
    else if (/dissolved oxygen/i.test(label)) reading = profile === 'bis10500' ? 'Dissolved oxygen is not one of the configured drinking-water checks in this prototype profile; use ecological context and the appropriate surface-water reference instead.' : value < 3 ? 'This is a low dissolved-oxygen reading and deserves prompt ecological review.' : value < 5 ? 'This is below the prototype 5 mg/L review trigger.' : 'This is at or above the prototype 5 mg/L review trigger.';
    else if (/\btds\b/i.test(label)) reading = profile === 'bis10500' ? (value > 2000 ? 'This is above the BIS drinking-water permissible value of 2,000 mg/L.' : value > 500 ? 'This is above the BIS drinking-water acceptable value of 500 mg/L, but does not exceed the 2,000 mg/L permissible value used only in the absence of an alternate source.' : 'This is at or below the BIS drinking-water acceptable value of 500 mg/L.') : value > 500 ? 'This is above the prototype 500 mg/L review trigger.' : 'This is at or below the prototype 500 mg/L review trigger.';
    else reading = `The recorded number is ${displayValue}. Use the context and limitations below before deciding what it means.`;
  }
  return {
    label, value: displayValue, meaning: definition.meaning, everyday: definition.everyday,
    why: definition.why, reading, caveat: definition.caveat, unitNote: definition.unit,
    source, sourceTone, profileNote: profile === 'bis10500' ? 'The selected drinking-water profile may apply a specific BIS reference only to parameters it explicitly checks. This explanation is not a complete BIS compliance decision.' : 'Prototype screening triggers are prompts for review, not universal environmental limits.',
  };
}


export function explainAssessment(assessment = {}) {
  const measured = Number(assessment.measuredCount) || 0;
  const screened = Number(assessment.screenedCount) || 0;
  const flags = Array.isArray(assessment.flags) ? assessment.flags : [];
  if (!measured) return {
    title: 'Not enough measurements yet',
    explanation: 'The system does not have enough numeric readings to make its current screening checks. This is not a prediction that the water is clean or polluted. Add real sensor or laboratory results before drawing a conclusion.',
    caveat: 'Missing measurements are unknown, not zero.',
  };
  if (flags.length) return {
    title: `${flags.length} screening item(s) need a closer look`,
    explanation: `The system checked ${screened} parameter(s) with configured screening rules and found ${flags.length} item(s) that crossed a review trigger. Think of these as warning lights on a dashboard: they tell you what to investigate next, but they do not identify the pollutant, prove the cause, or make a final safety decision.`,
    caveat: 'Confirm the result, units, instrument calibration, sample date and laboratory method. Follow the parameter-specific next steps.',
  };
  return {
    title: 'No configured screening trigger was crossed',
    explanation: `The system checked ${screened} parameter(s) that have screening rules and none crossed those configured triggers. This only means those particular checks did not raise a flag. It does not mean every contaminant was tested or that the water is safe.`,
    caveat: 'Unmeasured hazards and parameters without a configured rule remain unknown.',
  };
}
