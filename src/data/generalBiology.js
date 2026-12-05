// src/data/generalBiology.js

export const GENERAL_BIOLOGY_TOPICS = [
  {
    id: 'bio-cardio-heart-anatomy',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'chest',
    system: 'Cardiovascular System',
    name: 'Heart Chambers, Valves & Blood Flow',
    description:
      'The human heart is a four-chambered muscular pump divided by the septum into a right side (pumping deoxygenated blood to the lungs via the pulmonary circuit) and a thicker-walled left side (pumping oxygenated blood to the entire body via the systemic circuit).',
    keyConcepts: [
      'Right Atrium → Tricuspid Valve → Right Ventricle → Pulmonary Valve → Pulmonary Artery → Lungs',
      'Lungs → Pulmonary Veins → Left Atrium → Bicuspid (Mitral) Valve → Left Ventricle → Aortic Valve → Aorta',
      'Left ventricular myocardium is ~3× thicker than the right to generate high systemic pressure',
      'Chordae tendineae ("heart strings") anchor AV valves to papillary muscles to prevent prolapse',
      'Coronary arteries branch off the base of the aorta to supply cardiac muscle with O₂ and glucose'
    ],
    diagramKey: [
      '1: Right Atrium',
      '2: Left Atrium',
      '3: Superior Vena Cava',
      '4: Aorta',
      '5: Pulmonary Artery',
      '6: Pulmonary Veins',
      '7: Bicuspid (Mitral) Valve',
      '8: Aortic Semilunar Valve',
      '9: Left Ventricle',
      '10: Right Ventricle',
      '11: Inferior Vena Cava',
      '12: Tricuspid Valve',
      '13: Pulmonary Semilunar Valve',
      '14: Septum / Apex'
    ],
    mechanism:
      'One-way semilunar and atrioventricular (AV) valves open and close passively in response to pressure gradients between chambers, preventing backflow during atrial and ventricular systole.',
    studyTakeaway:
      'Remember: Arteries carry blood Away from the heart (pulmonary artery carries deoxygenated blood), while Veins return blood to the heart (pulmonary veins carry oxygenated blood).'
  },
  {
    id: 'bio-cardio-vessels-blood',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'arms',
    system: 'Cardiovascular System',
    name: 'Blood Vessels, Blood Components & Diffusion',
    description:
      'Blood circulates through a closed network of arteries, capillaries, and veins while transporting respiratory gases, nutrients, hormones, immune cells, and heat across body tissues.',
    keyConcepts: [
      'Arteries: Thick elastic & smooth muscle walls, narrow lumen, withstand high pulsatile pressure',
      'Veins: Thin walls, wide lumen, lower pressure, contain pocket valves to prevent backflow',
      'Capillaries: One-cell-thick endothelium providing a short diffusion distance for O₂, CO₂ & nutrients',
      'Red Blood Cells (Erythrocytes): Biconcave discs, no nucleus, packed with hemoglobin for O₂ transport',
      'White Blood Cells (Phagocytes/Lymphocytes), Platelets (clotting) & Plasma (55% liquid matrix)'
    ],
    mechanism:
      'At systemic capillary beds, oxygen and glucose diffuse down their concentration gradients from high concentration in blood into respiring cells, while carbon dioxide and urea diffuse into blood.',
    studyTakeaway:
      'At high altitude (lower atmospheric O₂), the kidneys release erythropoietin to stimulate bone marrow production of extra red blood cells, increasing oxygen-carrying capacity.'
  },
  {
    id: 'bio-digestive-enzymes-nutrients',
    category: 'General Biology',
    unit: 'Digestive System',
    region: 'abdomen',
    system: 'Digestive System',
    name: 'Mechanical vs. Chemical Digestion & Enzymes',
    description:
      'Digestion breaks large, insoluble food polymers into small, soluble monomers that can diffuse across the small intestinal wall into the bloodstream for cellular respiration, growth, and repair.',
    keyConcepts: [
      'Mechanical Digestion: Teeth chewing, stomach churning & bile emulsification increase surface area',
      'Chemical Digestion: Biological catalyst enzymes hydrolyze covalent bonds into soluble monomers',
      'Amylase (Salivary glands & Pancreas): Breaks Starch (polymer) → Maltose / Glucose (monomer)',
      'Protease / Pepsin & Trypsin (Stomach & Pancreas): Breaks Proteins → Amino Acids',
      'Lipase (Pancreas): Breaks Lipids (triglycerides) → Glycerol + 3 Fatty Acids'
    ],
    mechanism:
      'Each enzyme has a specific 3D active site complementary to its substrate (lock-and-key model). Stomach pepsin works best at pH ~2 (HCl), whereas pancreatic enzymes work best at alkaline pH ~8.',
    studyTakeaway:
      'Food Tests: Iodine turns blue-black for starch; Benedict’s turns brick-red (heated) for reducing sugars; Biuret turns purple for protein; Ethanol emulsion turns cloudy white for lipids.'
  },
  {
    id: 'bio-digestive-organs-villi',
    category: 'General Biology',
    unit: 'Digestive System',
    region: 'abdomen',
    system: 'Digestive System',
    name: 'Digestive Organs, Accessory Glands & Villi Absorption',
    description:
      'Food moves via peristalsis from the mouth through the esophagus, stomach, small intestine, and large intestine, supported by secretions from the liver, gallbladder, and pancreas.',
    keyConcepts: [
      'Liver & Gallbladder: Liver synthesizes bile; gallbladder stores & releases bile to emulsify fats & neutralize HCl',
      'Pancreas: Secretes alkaline pancreatic juice containing amylase, trypsin, and lipase into the duodenum',
      'Small Intestine Villi: Finger-like projections with microvilli, one-cell-thick walls, capillary bed & lacteal',
      'Assimilation: Liver & body cells absorb glucose/amino acids/lipids to build proteins, membranes & glycogen',
      'Large Intestine (Colon): Absorbs remaining water; undigested cellulose fiber forms feces stored in rectum'
    ],
    mechanism:
      'Villi maximize nutrient absorption through massive surface area, thin epithelial walls for rapid diffusion/active transport, dense capillaries for glucose/amino acids, and central lacteals for fatty acids.',
    studyTakeaway:
      'Assimilation is the uptake and use of absorbed food molecules by cells—such as assembling amino acids into new enzymes and structural proteins.'
  },
  {
    id: 'bio-cell-cycle-mitosis',
    category: 'General Biology',
    unit: 'Cell Cycle & Specialization',
    region: 'head',
    system: 'Nervous System',
    name: 'The Cell Cycle, Mitosis & Checkpoints',
    description:
      'The cell cycle regulates somatic cell growth, DNA replication, and division into two genetically identical diploid daughter cells for growth, tissue repair, and asexual reproduction.',
    keyConcepts: [
      'Interphase (G1, S, G2): Cell grows, produces organelles, duplicates DNA in S-phase & prepares to divide',
      'Prophase: Chromatin condenses into visible sister chromatids; nuclear membrane breaks down',
      'Metaphase: Chromosomes align along the cell equator attached to spindle fibers',
      'Anaphase: Sister chromatids are pulled apart to opposite poles of the cell',
      'Telophase & Cytokinesis: Two nuclear envelopes reform and the cytoplasm divides into 2 identical cells'
    ],
    mechanism:
      'Cell cycle checkpoints (G1, G2, and M) verify DNA integrity before division proceeds. Mutations in checkpoint genes allow damaged cells to divide uncontrollably, forming tumors (cancer).',
    studyTakeaway:
      'Mnemonic for Mitosis order: PMAT (Prophase, Metaphase, Anaphase, Telophase), preceded by Interphase and completed by Cytokinesis.'
  },
  {
    id: 'bio-cell-specialization-hierarchy',
    category: 'General Biology',
    unit: 'Cell Cycle & Specialization',
    region: 'neck',
    system: 'Endocrine System',
    name: 'Cell Specialization & Biological Organization',
    description:
      'Multicellular organisms rely on stem cell differentiation to produce specialized cells whose unique structures enable specific physiological roles within tissues, organs, and organ systems.',
    keyConcepts: [
      'Levels of Organization: Specialized Cells → Tissues → Organs → Organ Systems → Organism',
      'Red Blood Cells: Lack a nucleus & contain hemoglobin to maximize O₂ transport volume',
      'Ciliated Epithelial Cells (Trachea): Hair-like cilia sweep mucus and trapped pathogens out of airways',
      'Muscle Cells: Packed with mitochondria for ATP and protein filaments for contraction',
      'Nerve Cells (Neurons): Long myelinated axons transmit rapid electrical impulses across the body'
    ],
    mechanism:
      'During differentiation, specific genes are switched on or off so each cell develops specialized organelles, shapes, and surface proteins suited to its tissue function.',
    studyTakeaway:
      'Example hierarchy: Cardiac muscle cells → Cardiac muscle tissue → Heart (organ) → Cardiovascular system → Human organism.'
  }
];

export const GENERAL_BIOLOGY_QUIZZES = [
  {
    id: 'gb-q1',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'chest',
    system: 'Cardiovascular System',
    question:
      'Which chamber of the human heart has the thickest muscular wall, and why is this structural adaptation necessary?',
    options: [
      'Left ventricle — it must generate high pressure to pump oxygenated blood around the entire systemic body circuit',
      'Right ventricle — it pumps deoxygenated blood under extreme pressure through the pulmonary capillaries',
      'Left atrium — it receives oxygenated blood from four pulmonary veins simultaneously',
      'Right atrium — it initiates the electrical impulse at the sinoatrial node'
    ],
    correctAnswer:
      'Left ventricle — it must generate high pressure to pump oxygenated blood around the entire systemic body circuit',
    explanation:
      'The left ventricle pumps blood through the aorta to the entire body (high vascular resistance), requiring roughly three times thicker myocardium than the right ventricle, which only pumps to the nearby low-pressure lungs.',
    backgroundContext: {
      title: 'Cardiovascular System — Heart Structure & Circuits',
      organFocus: 'Left & Right Ventricles, Septum & Aorta',
      background:
        'The heart operates as a double pump: the right side drives the low-pressure pulmonary circuit to the lungs, while the left side drives the high-pressure systemic circuit to the head, organs, and limbs.',
      clues: [
        'Compare the distance and resistance between the lungs (right next to the heart) versus the toes and brain.',
        'Atria only push blood a short distance downward into the ventricles, so their walls are relatively thin.'
      ]
    }
  },
  {
    id: 'gb-q2',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'chest',
    system: 'Cardiovascular System',
    question:
      'What is the primary function of the chordae tendineae ("heart strings") and papillary muscles inside the ventricles?',
    options: [
      'To anchor the tricuspid and bicuspid valves so they do not invert or prolapse backward into the atria during ventricular contraction',
      'To conduct electrical action potentials directly from the atria to the aortic semilunar valve',
      'To secrete anticoagulant enzymes that prevent blood clots inside the ventricular chambers',
      'To constrict the coronary arteries during exercise to raise systemic blood pressure'
    ],
    correctAnswer:
      'To anchor the tricuspid and bicuspid valves so they do not invert or prolapse backward into the atria during ventricular contraction',
    explanation:
      'When the ventricles contract (ventricular systole), high pressure slams the AV valves shut. The chordae tendineae hold the valve cusps taut so blood cannot regurgitate backward into the atria.',
    backgroundContext: {
      title: 'Cardiovascular System — Heart Valves & Pressure',
      organFocus: 'Tricuspid Valve, Bicuspid Valve & Chordae Tendineae',
      background:
        'Unidirectional blood flow depends on atrioventricular (AV) valves between atria and ventricles, and semilunar valves at the exits of the ventricles.',
      clues: [
        'Think about what happens to an umbrella in strong wind without ribs holding it down—ventricular contraction creates huge upward pressure.',
        'These fibrous cords connect specifically to the flaps of the AV valves.'
      ]
    }
  },
  {
    id: 'gb-q3',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'chest',
    system: 'Cardiovascular System',
    question:
      'Based on the MYP CVD Mortality graphs comparing BMI and Physical Activity, what is the strongest scientific conclusion?',
    options: [
      'Unfit individuals have higher CVD mortality risk across every BMI category than fit individuals, though extreme obesity (BMI > 35) also elevates risk',
      'Having a BMI under 25 completely eliminates cardiovascular mortality risk regardless of fitness level',
      'High physical activity only reduces heart disease risk in individuals who consume 14+ alcoholic drinks per week',
      'BMI is the sole predictor of cardiovascular mortality and physical fitness has no measurable effect'
    ],
    correctAnswer:
      'Unfit individuals have higher CVD mortality risk across every BMI category than fit individuals, though extreme obesity (BMI > 35) also elevates risk',
    explanation:
      'In the CVD mortality bar chart, unfit individuals with BMI < 25 had a higher relative risk (~2.8) than fit individuals with BMI > 27.8 (~1.9), showing cardiorespiratory fitness is a major protective factor alongside maintaining a healthy BMI.',
    backgroundContext: {
      title: 'MYP Aspect 2 & 3 Data Evaluation — CVD Risk Factors',
      organFocus: 'Coronary Arteries & Atherosclerosis Prevention',
      background:
        'Atherosclerosis occurs when fatty plaques narrow coronary arteries. Epidemiological data compares how body mass index (mass/height²), physical fitness, and lifestyle affect relative mortality risk.',
      clues: [
        'Compare the purple "Unfit" bar at BMI < 25 against the blue "Fit" bar at BMI > 27.8 in the unit review graph.',
        'Remember to weigh both sides: fitness lowers risk across all groups, yet severe obesity still increases overall death risk.'
      ]
    }
  },
  {
    id: 'gb-q4',
    category: 'General Biology',
    unit: 'Cardiovascular System',
    region: 'arms',
    system: 'Cardiovascular System',
    question:
      'In the high-altitude mountaineer study (Figure 7.7), why did mean red blood cell count rise from 4.6 to ~6.2 × 10¹² per dm³ over 6 weeks?',
    options: [
      'Lower oxygen partial pressure at high altitude stimulates extra RBC and hemoglobin production to maintain oxygen delivery to tissues',
      'Cold mountain temperatures cause white blood cells to transform directly into red blood cells',
      'Dehydration permanently destroys blood plasma over the entire 10-week expedition',
      'Higher atmospheric pressure at the summit forces extra red blood cells out of the spleen'
    ],
    correctAnswer:
      'Lower oxygen partial pressure at high altitude stimulates extra RBC and hemoglobin production to maintain oxygen delivery to tissues',
    explanation:
      'At high altitude, air pressure and oxygen availability drop. Producing more red blood cells increases total hemoglobin concentration so each unit of blood carries more oxygen for aerobic cellular respiration.',
    backgroundContext: {
      title: 'MYP Data Analysis — Altitude Acclimatization & RBCs',
      organFocus: 'Erythrocytes, Hemoglobin & Alveolar Gas Exchange',
      background:
        'Red blood cells contain hemoglobin, which binds oxygen in lung alveoli and releases it in respiring muscles. Mountaineers ascending over several weeks show a steady rise in RBC count that plateaus at maximum altitude.',
      clues: [
        'Calculate the first 4 weeks: RBC count rose from 4.6 to ~5.7 × 10¹²/dm³ (~24% increase) as oxygen became scarcer.',
        'Connect red blood cells to their specific protein molecule that binds oxygen.'
      ]
    }
  },
  {
    id: 'gb-q5',
    category: 'General Biology',
    unit: 'Digestive System',
    region: 'abdomen',
    system: 'Digestive System',
    question:
      'Which combination correctly matches a digestive enzyme, its site of action, and the monomer product it forms?',
    options: [
      'Lipase — secreted by the pancreas into the small intestine — breaks lipids into fatty acids and glycerol',
      'Amylase — secreted by the stomach wall — breaks proteins into amino acids',
      'Pepsin — secreted by salivary glands — breaks starch into maltose and glucose',
      'Bile — secreted by the pancreas — chemically digests cellulose fiber into glucose'
    ],
    correctAnswer:
      'Lipase — secreted by the pancreas into the small intestine — breaks lipids into fatty acids and glycerol',
    explanation:
      'Pancreatic lipase hydrolyzes triglycerides into glycerol and fatty acids in the small intestine, assisted by bile from the liver/gallbladder which mechanically emulsifies fat droplets.',
    backgroundContext: {
      title: 'Digestive System — Enzymes, Polymers & Monomers',
      organFocus: 'Pancreas, Liver, Gallbladder & Small Intestine',
      background:
        'Large insoluble polymers (starch, proteins, lipids) must be enzymatically broken down into small soluble monomers (glucose, amino acids, fatty acids & glycerol) before absorption.',
      clues: [
        'Eliminate bile as an enzyme—bile contains bile salts for mechanical emulsification, not catalytic enzymes.',
        'Match each "-ase" enzyme prefix to its macromolecule: amyl- (starch), prote- (protein), lip- (lipid).'
      ]
    }
  },
  {
    id: 'gb-q6',
    category: 'General Biology',
    unit: 'Digestive System',
    region: 'abdomen',
    system: 'Digestive System',
    question:
      'How do intestinal villi and microvilli maximize the efficiency of nutrient absorption in the small intestine?',
    options: [
      'They provide a huge surface area, a one-cell-thick epithelial lining for short diffusion distance, and a dense capillary & lacteal network',
      'They secrete concentrated hydrochloric acid to sterilize absorbed amino acids before entering the colon',
      'They store undigested cellulose fiber until egestion through the rectum',
      'They produce bile salts that directly neutralize salivary amylase'
    ],
    correctAnswer:
      'They provide a huge surface area, a one-cell-thick epithelial lining for short diffusion distance, and a dense capillary & lacteal network',
    explanation:
      'Villi and microvilli dramatically increase surface area, maintain a steep concentration gradient via rich blood capillaries (for glucose/amino acids) and lacteals (for lipids), and keep diffusion distance minimal.',
    backgroundContext: {
      title: 'Digestive System — Structure & Function of Villi',
      organFocus: 'Small Intestine Epithelium, Capillaries & Lacteals',
      background:
        'After chemical digestion produces monomers, molecules cross the small intestinal lining via diffusion and active transport to be assimilated by body cells.',
      clues: [
        'Look for the three classic biological exchange adaptations: large surface area, thin walls, and rich blood supply.',
        'Remember that lacteals absorb fatty acids/glycerol while blood capillaries absorb glucose and amino acids.'
      ]
    }
  },
  {
    id: 'gb-q7',
    category: 'General Biology',
    unit: 'Cell Cycle & Specialization',
    region: 'head',
    system: 'Nervous System',
    question:
      'During which phase of the cell cycle does DNA replication occur, and why are cell cycle checkpoints critical for preventing cancer?',
    options: [
      'S-phase of Interphase; checkpoints halt division to repair DNA damage so mutated cells do not divide uncontrollably into tumors',
      'Anaphase of Mitosis; checkpoints dissolve the cell membrane to allow red blood cells to divide',
      'Cytokinesis; checkpoints convert diploid somatic cells into haploid gametes',
      'Metaphase of Mitosis; checkpoints duplicate mitochondria after the cell splits'
    ],
    correctAnswer:
      'S-phase of Interphase; checkpoints halt division to repair DNA damage so mutated cells do not divide uncontrollably into tumors',
    explanation:
      'DNA is duplicated during the Synthesis (S) phase of Interphase before mitosis begins. Checkpoints verify accurate DNA replication; loss of checkpoint control leads to uncontrolled cell division (cancer).',
    backgroundContext: {
      title: 'Cell Cycle — Interphase, Mitosis & Checkpoints',
      organFocus: 'Somatic Cell Nucleus, Chromosomes & Spindle Apparatus',
      background:
        'The cell cycle consists of Interphase (G1 growth, S DNA synthesis, G2 preparation), Mitosis (Prophase, Metaphase, Anaphase, Telophase), and Cytokinesis.',
      clues: [
        '"S" stands for Synthesis—the copying of genetic material prior to nuclear division.',
        'Cancer is fundamentally defined as uncontrolled mitotic cell division caused by mutated checkpoint regulation.'
      ]
    }
  },
  {
    id: 'gb-q8',
    category: 'General Biology',
    unit: 'Cell Cycle & Specialization',
    region: 'neck',
    system: 'Endocrine System',
    question:
      'Which sequence accurately illustrates the hierarchy of biological organization from specialized cell to organ system?',
    options: [
      'Cardiac muscle cell → Cardiac muscle tissue → Heart → Cardiovascular system',
      'Heart → Cardiac muscle tissue → Cardiac muscle cell → Cardiovascular system',
      'Cardiovascular system → Heart → Blood plasma → Specialized stem cell',
      'Epithelial tissue → Ciliated tracheal cell → Lungs → Respiratory system'
    ],
    correctAnswer:
      'Cardiac muscle cell → Cardiac muscle tissue → Heart → Cardiovascular system',
    explanation:
      'Specialized cells group together to form a tissue; multiple tissues work together as an organ; and coordinated organs form an organ system.',
    backgroundContext: {
      title: 'Cell Specialization & Levels of Organization',
      organFocus: 'Specialized Cells, Tissues, Organs & Systems',
      background:
        'Cell division and specialization enable multicellular organisms to grow, repair damaged tissues, and assign specialized structures to distinct physiological roles.',
      clues: [
        'Start from the smallest living unit (a single specialized cell) and build upward in scale.',
        'A group of similar specialized cells working together forms a tissue, not directly an organ.'
      ]
    }
  }
];