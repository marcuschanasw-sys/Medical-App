// src/data/anatomyBackgrounds.js

export const SYSTEM_ANATOMY_CONTEXT = {
  'Nervous System': {
    title: 'Central & Peripheral Neuroanatomy',
    organFocus: 'Cerebral Cortex, Meninges & Cranial Nerves',
    background:
      'The brain receives roughly 15–20% of total cardiac output via the internal carotid and vertebral arteries. Protected by the skull and three meningeal layers (dura, arachnoid, and pia mater), neurons rely on continuous oxygen and glucose delivery as well as balanced electrical signaling to coordinate sensation, movement, and cognition.',
    clues: [
      'Focus on whether symptoms appeared abruptly (vascular/traumatic) or gradually over months/years (degenerative).',
      'Check for meningeal irritation signs (high fever + stiff neck + photophobia) versus focal unilateral motor/speech deficits.'
    ]
  },
  'Respiratory System': {
    title: 'Upper Airway & Alveolar Gas Exchange',
    organFocus: 'Trachea, Bronchi, Alveoli & Pulmonary Capillaries',
    background:
      'Air travels through the pharynx, larynx, and cartilaginous trachea into branching bronchi and millions of thin-walled alveoli. Across the alveolar-capillary membrane, inhaled oxygen diffuses into pulmonary venous blood while carbon dioxide is exhaled—a process sensitive to airway swelling, bronchospasm, or capillary fluid leakage.',
    clues: [
      'Distinguish upper-airway stridor/barking cough (neck/larynx) from lower-airway wheezing or alveolar crackles (lungs).',
      'Review environmental and infectious exposures such as indoor respiratory aerosols, dusty rodent habitats, or chronic smoking.'
    ]
  },
  'Cardiovascular System': {
    title: 'Cardiac Chambers, Coronary Flow & Pulmonary Circulation',
    organFocus: 'Heart, Aorta, Vena Cavae & Deep Venous Return',
    background:
      'Deoxygenated blood returns from the legs and body via the inferior and superior vena cavae into the right atrium and right ventricle, which pumps it through the pulmonary arteries into the lungs for oxygenation. The left ventricle then ejects oxygenated blood into the aorta and coronary arteries—meaning clots in deep leg veins can travel directly to the lungs, while coronary blockages starve heart muscle.',
    clues: [
      'Trace the blood flow pathway: deep leg veins → inferior vena cava → right heart → pulmonary arteries (lungs).',
      'Differentiate acute arterial occlusion (crushing chest pain or exertional calf claudication) from venous clot obstruction (unilateral swollen warm calf or sudden pleuritic dyspnea).'
    ]
  },
  'Digestive System': {
    title: 'Gastrointestinal Tract & Hepatobiliary Organs',
    organFocus: 'Esophagus, Stomach, Liver, Gallbladder, Appendix & Intestines',
    background:
      'Digestion coordinates mechanical peristalsis with acid, bile, and enzymatic breakdown. The liver synthesizes bile stored in the gallbladder to emulsify dietary fats, the stomach secretes hydrochloric acid protected by a mucosal bicarbonate barrier, and the small intestinal villi absorb essential nutrients into the portal circulation.',
    clues: [
      'Pinpoint the abdominal quadrant: right upper quadrant (liver/gallbladder), epigastric (stomach/GERD), or right lower quadrant (appendix).',
      'Note meal triggers: fatty meals provoke gallbladder contraction, recumbency worsens acid reflux, and wheat/barley/rye trigger villous atrophy in celiac disease.'
    ]
  },
  'Endocrine System': {
    title: 'Hormonal Regulation & Metabolic Homeostasis',
    organFocus: 'Thyroid Gland & Pancreatic Islets of Langerhans',
    background:
      'Endocrine glands release hormones directly into the bloodstream to regulate cellular metabolism. The butterfly-shaped thyroid gland in the anterior neck secretes T3 and T4 to control basal metabolic rate and body temperature, while pancreatic beta cells secrete insulin to move glucose from blood into muscle and adipose tissues.',
    clues: [
      'Compare metabolic speed: excess thyroid hormone accelerates heart rate, heat production, and weight loss, whereas deficiency slows metabolism.',
      'In glucose disorders, distinguish autoimmune beta-cell destruction (absolute insulin lack) from peripheral insulin resistance.'
    ]
  },
  'Urinary & Renal System': {
    title: 'Nephron Filtration, Ureters & Bladder Outflow',
    organFocus: 'Kidneys, Ureters, Urinary Bladder, Prostate & Urethra',
    background:
      'The paired kidneys filter roughly 120–180 liters of plasma daily through millions of nephrons, balancing electrolytes, fluid volume, and red blood cell production (via erythropoietin). Urine travels down the muscular ureters into the bladder and exits through the urethra—which passes directly through the prostate gland in males.',
    clues: [
      'Separate lower urinary bladder symptoms (burning dysuria, frequency) from upper kidney involvement (high fever, chills, flank/costovertebral tenderness).',
      'Consider mechanical outflow blockage: sharp colicky flank-to-groin pain suggests a ureteral stone, while gradual weak stream in older men points to prostate enlargement.'
    ]
  },
  'Musculoskeletal System': {
    title: 'Joints, Tendons, Ligaments & Peripheral Nerves',
    organFocus: 'Shoulder, Wrist, Knee, Ankle & Plantar Arch',
    background:
      'Skeletal muscles anchor to bone via collagen-rich tendons, while ligaments stabilize joints against excessive translation. Narrow anatomical tunnels—such as the carpal tunnel at the wrist—house both tendons and peripheral nerves, making them vulnerable to repetitive overuse, mechanical trauma, or crystal inflammation.',
    clues: [
      'Match the mechanism of injury: acute pivoting pop (ACL), fall onto outstretched hand (Colles fracture), or repetitive overuse (tendinitis/carpal tunnel).',
      'Check symptom timing: first-step morning heel pain indicates plantar fasciitis, nocturnal thumb/index numbness indicates median nerve compression, and sudden 3 AM red big-toe swelling indicates gout.'
    ]
  }
};

export function getQuestionBackgroundAndClues(questionObj, diseaseObj) {
  const sysContext =
    SYSTEM_ANATOMY_CONTEXT[questionObj?.system] ||
    SYSTEM_ANATOMY_CONTEXT['Cardiovascular System'];

  const specificClues = [
    ...sysContext.clues,
    diseaseObj?.symptoms?.length
      ? `Key clinical hallmark to look for: ${diseaseObj.symptoms.slice(0, 2).join(' and ')}.`
      : null,
    diseaseObj?.riskFactors?.length
      ? `Consider the patient's primary risk profile: ${diseaseObj.riskFactors[0]}.`
      : null
  ].filter(Boolean);

  return {
    title: sysContext.title,
    organFocus: sysContext.organFocus,
    background: sysContext.background,
    clues: specificClues
  };
}