// Saagise ülesannete õppesimulatsioon
// Kõik arvutused on tehtud õppemudeli jaoks ja kasutavad tasakaalustatud reaktsioonivõrrandi moolsuhteid.

const VM = 22.4; // dm3/mol normaaltingimustel

const reactions = [
  {
    id: "fes2-so3",
    name: "Püriit → vääveltrioksiid",
    equation: "FeS₂ → 2SO₃",
    reactant: "FeS₂",
    product: "SO₃",
    reactantM: 120,
    productM: 80,
    reactantCoeff: 1,
    productCoeff: 2
  },
  {
    id: "kclo3-o2",
    name: "Kaaliumkloraat → hapnik",
    equation: "2KClO₃ → 2KCl + 3O₂",
    reactant: "KClO₃",
    product: "O₂",
    reactantM: 122.5,
    productM: 32,
    reactantCoeff: 2,
    productCoeff: 3
  },
  {
    id: "glucose-ethanol",
    name: "Glükoos → etanool",
    equation: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
    reactant: "C₆H₁₂O₆",
    product: "C₂H₅OH",
    reactantM: 180,
    productM: 46,
    reactantCoeff: 1,
    productCoeff: 2
  },
  {
    id: "n2-nh3",
    name: "Lämmastik → ammoniaak",
    equation: "N₂ + 3H₂ → 2NH₃",
    reactant: "N₂",
    product: "NH₃",
    reactantM: 28,
    productM: 17,
    reactantCoeff: 1,
    productCoeff: 2
  },
  {
    id: "fes2-so2",
    name: "Püriit → vääveldioksiid",
    equation: "4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂",
    reactant: "FeS₂",
    product: "SO₂",
    reactantM: 120,
    productM: 64,
    reactantCoeff: 4,
    productCoeff: 8
  }
];

const examples = [
  {
    title: "Laboris tekib gaasi oodatust vähem",
    text: "Kui KClO₃ kuumutamisel peaks hapnikku tekkima 1,96 g, kuid saadakse 1,50 g, on saagis umbes 77%. Õpilane näeb, et osa hapnikust võis mõõtmisel kaduma minna."
  },
  {
    title: "Ammoniaagi tootmine tööstuses",
    text: "N₂ + 3H₂ → 2NH₃ on pöörduv reaktsioon. Kui teoreetiliselt võiks saada 10 mol NH₃, kuid saadakse 2,5 mol, on saagis 25%. Tööstuses mõjutavad saagist temperatuur, rõhk ja katalüsaator."
  },
  {
    title: "Mahla kääritamine",
    text: "Kui 25 kg glükoosist tekiks teoreetiliselt 12,8 kg etanooli, kuid kääritamise saagis on 72%, saadakse umbes 9,2 kg etanooli."
  },
  {
    title: "Väävelhappe tootmise lähteaine",
    text: "Püriidi särdamisel kasutatakse moolsuhet FeS₂ : SO₂ = 1 : 2. Kui saadakse 180 kg SO₂ ja saagis on 84%, saab arvutada, kui palju püriiti pidi tegelikult võtma."
  },
  {
    title: "Soovitud koguse planeerimine",
    text: "Kui soovitakse saada 500 g KCl, kuid protsessi saagis on 70%, tuleb võtta rohkem KClO₃, kui 100% saagise korral piisaks."
  },
  {
    title: "Ravimi või väetise süntees",
    text: "Keemiatööstuses aitab saagise arvutamine prognoosida, kui palju lähteainet kulub ja kui suur on tootmiskulu."
  }
];

const tasks = [
  {
    title: "1. KClO₃ lagunemine ja saagise leidmine",
    prompt: "5,0 g KClO₃ kuumutati. Tekkis 1,5 g O₂. Arvuta reaktsiooni saagis.",
    reaction: "2KClO₃ → 2KCl + 3O₂",
    steps: [
      { label: "M(KClO₃)", answer: 122.5, unit: "g/mol", tolerance: 0.2, help: "K + Cl + 3O = 39 + 35,5 + 48 = 122,5 g/mol." },
      { label: "n(KClO₃) = 5,0 g / 122,5 g/mol", answer: 0.0408, unit: "mol", tolerance: 0.001, help: "n = m / M." },
      { label: "n(O₂) teoreetiliselt, moolsuhe 2 : 3", answer: 0.0612, unit: "mol", tolerance: 0.001, help: "n(O₂) = 0,0408 × 3 / 2." },
      { label: "n(O₂) tegelikult = 1,5 g / 32 g/mol", answer: 0.0469, unit: "mol", tolerance: 0.001, help: "Hapniku molaarmass on 32 g/mol." },
      { label: "P(saagis)", answer: 77, unit: "%", tolerance: 1, help: "P = tegelik n / teoreetiline n × 100%." }
    ]
  },
  {
    title: "2. Ammoniaagi saagis ainehulkade järgi",
    prompt: "5,0 mol N₂ reageerimisel tekkis 2,5 mol NH₃. Arvuta saagise protsent.",
    reaction: "N₂ + 3H₂ → 2NH₃",
    steps: [
      { label: "n(NH₃) teoreetiliselt", answer: 10, unit: "mol", tolerance: 0.1, help: "Moolsuhe N₂ : NH₃ = 1 : 2, seega 5,0 × 2 = 10 mol." },
      { label: "n(NH₃) tegelikult", answer: 2.5, unit: "mol", tolerance: 0.1, help: "See on ülesandes antud." },
      { label: "P(saagis)", answer: 25, unit: "%", tolerance: 0.5, help: "2,5 / 10 × 100% = 25%." }
    ]
  },
  {
    title: "3. Ammoniaagi massist saagis ja ruumala",
    prompt: "17,5 mol N₂ reageerimisel tekkis 115 g NH₃. Arvuta saagis ja NH₃ ruumala normaaltingimustel.",
    reaction: "N₂ + 3H₂ → 2NH₃",
    steps: [
      { label: "n(NH₃) teoreetiliselt", answer: 35, unit: "mol", tolerance: 0.1, help: "N₂ : NH₃ = 1 : 2." },
      { label: "n(NH₃) tegelikult = 115 g / 17 g/mol", answer: 6.76, unit: "mol", tolerance: 0.05, help: "n = m / M." },
      { label: "P(saagis)", answer: 19, unit: "%", tolerance: 1, help: "6,76 / 35 × 100% ≈ 19%." },
      { label: "V(NH₃) tegelikult", answer: 152, unit: "dm³", tolerance: 2, help: "V = n × Vm = 6,76 × 22,4 dm³." }
    ]
  },
  {
    title: "4. Vesiniku ruumala järgi ammoniaagi saagis",
    prompt: "340 g NH₃ sünteesiks kulus 896 dm³ H₂. Leia saagise protsent.",
    reaction: "N₂ + 3H₂ → 2NH₃",
    steps: [
      { label: "n(H₂) = 896 dm³ / 22,4 dm³/mol", answer: 40, unit: "mol", tolerance: 0.1, help: "Gaasi ainehulk normaaltingimustel: n = V / Vm." },
      { label: "n(NH₃) teoreetiliselt, H₂ : NH₃ = 3 : 2", answer: 26.67, unit: "mol", tolerance: 0.1, help: "n(NH₃) = 40 × 2 / 3." },
      { label: "n(NH₃) tegelikult = 340 g / 17 g/mol", answer: 20, unit: "mol", tolerance: 0.1, help: "M(NH₃) = 17 g/mol." },
      { label: "P(saagis)", answer: 75, unit: "%", tolerance: 1, help: "20 / 26,67 × 100% ≈ 75%." }
    ]
  },
  {
    title: "5. Püriidi särdamise saagis",
    prompt: "200 kg FeS₂ särdamisel saadi 180 kg SO₂. Leia protsessi saagis.",
    reaction: "4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂",
    steps: [
      { label: "n(FeS₂) = 200 kg / 120 kg/kmol", answer: 1.67, unit: "kmol", tolerance: 0.03, help: "M(FeS₂) = 120 kg/kmol." },
      { label: "n(SO₂) teoreetiliselt", answer: 3.33, unit: "kmol", tolerance: 0.05, help: "FeS₂ : SO₂ = 4 : 8 = 1 : 2." },
      { label: "n(SO₂) tegelikult = 180 kg / 64 kg/kmol", answer: 2.81, unit: "kmol", tolerance: 0.03, help: "M(SO₂) = 64 kg/kmol." },
      { label: "P(saagis)", answer: 84, unit: "%", tolerance: 1, help: "2,81 / 3,33 × 100% ≈ 84%." }
    ]
  },
  {
    title: "6. H₂S kogus saagise põhjal",
    prompt: "0,08 mol HCl juhiti Na₂S lahusesse. Saagis oli 75%. Leia H₂S ainehulk ja ruumala normaaltingimustel.",
    reaction: "Na₂S + 2HCl → 2NaCl + H₂S",
    steps: [
      { label: "n(H₂S) teoreetiliselt", answer: 0.04, unit: "mol", tolerance: 0.002, help: "HCl : H₂S = 2 : 1, seega 0,08 / 2." },
      { label: "n(H₂S) tegelikult 75% saagisega", answer: 0.03, unit: "mol", tolerance: 0.002, help: "0,04 × 0,75 = 0,03 mol." },
      { label: "V(H₂S)", answer: 0.67, unit: "dm³", tolerance: 0.03, help: "V = 0,03 × 22,4 = 0,672 dm³." }
    ]
  },
  {
    title: "7. Etanool glükoosist saagisega",
    prompt: "Mitu kg etanooli saab 25 kg glükoosist, kui kääritamise saagis on 72%?",
    reaction: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
    steps: [
      { label: "n(glükoos)", answer: 0.139, unit: "kmol", tolerance: 0.005, help: "25 kg / 180 kg/kmol." },
      { label: "n(etanool) teoreetiliselt", answer: 0.278, unit: "kmol", tolerance: 0.006, help: "Glükoos : etanool = 1 : 2." },
      { label: "n(etanool) tegelikult 72% saagisega", answer: 0.2, unit: "kmol", tolerance: 0.01, help: "0,278 × 0,72 ≈ 0,20 kmol." },
      { label: "m(etanool)", answer: 9.2, unit: "kg", tolerance: 0.2, help: "m = n × M = 0,20 × 46 kg." }
    ]
  },
  {
    title: "8. Lähteaine kogus soovitud KCl saamiseks",
    prompt: "KCl sünteesiprotsessi saagis on 70%. Kui soovitakse saada 500 g KCl, mitu grammi KClO₃ tuleb võtta?",
    reaction: "2KClO₃ → 2KCl + 3O₂",
    steps: [
      { label: "n(KCl) tegelikult = 500 g / 74,5 g/mol", answer: 6.71, unit: "mol", tolerance: 0.05, help: "M(KCl) = 74,5 g/mol." },
      { label: "m(KClO₃) 100% saagise korral", answer: 822, unit: "g", tolerance: 5, help: "n(KClO₃)=n(KCl), m = 6,71 × 122,5 g." },
      { label: "m(KClO₃) 70% saagise korral", answer: 1174, unit: "g", tolerance: 8, help: "Kui saagis on 70%, tuleb jagada 0,70-ga." }
    ]
  },
  {
    title: "9. Glükoos vajalik eteeni saamiseks",
    prompt: "Saadi 150 dm³ eteeni. Etanooli dehüdraatimise kadu oli 45%. Mitu kg glükoosi oli vaja?",
    reaction: "C₆H₁₂O₆ → 2C₂H₅OH; C₂H₅OH → C₂H₄ + H₂O",
    steps: [
      { label: "n(C₂H₄) tegelikult", answer: 6.7, unit: "mol", tolerance: 0.1, help: "150 / 22,4 = 6,70 mol." },
      { label: "n(C₂H₄) teoreetiliselt, saagis 55%", answer: 12.18, unit: "mol", tolerance: 0.2, help: "Kadu 45%, saagis 55%; 6,70 / 0,55." },
      { label: "n(glükoos)", answer: 6.09, unit: "mol", tolerance: 0.15, help: "Glükoosist tekib kaks mooli etanooli ja hiljem kaks mooli eteeni." },
      { label: "m(glükoos)", answer: 1.1, unit: "kg", tolerance: 0.1, help: "6,09 × 180 g = 1096 g ≈ 1,1 kg." }
    ]
  },
  {
    title: "10. Vesinik vajalik ammoniaagi saamiseks",
    prompt: "Saadi 115 g NH₃ saagisega 25%. Mitu dm³ H₂ võeti reaktsiooniks?",
    reaction: "N₂ + 3H₂ → 2NH₃",
    steps: [
      { label: "n(NH₃) tegelikult", answer: 6.76, unit: "mol", tolerance: 0.05, help: "115 / 17 = 6,76 mol." },
      { label: "n(NH₃) teoreetiliselt", answer: 27.06, unit: "mol", tolerance: 0.15, help: "25% saagise korral 6,76 / 0,25." },
      { label: "n(H₂)", answer: 40.59, unit: "mol", tolerance: 0.2, help: "NH₃ : H₂ = 2 : 3, seega × 3 / 2." },
      { label: "V(H₂)", answer: 909, unit: "dm³", tolerance: 5, help: "40,59 × 22,4 ≈ 909 dm³." }
    ]
  }
];

const quiz = [
  {
    type: "choice",
    question: "Milline valem kirjeldab saagise protsenti?",
    options: [
      "P(saagis) = teoreetiline kogus / tegelik kogus × 100%",
      "P(saagis) = tegelik kogus / teoreetiline kogus × 100%",
      "P(saagis) = molaarmass / mass × 100%",
      "P(saagis) = 100% + kadu"
    ],
    answer: 1,
    explanation: "Saagis näitab, kui suur osa teoreetilisest kogusest saadi tegelikult kätte."
  },
  {
    type: "text",
    question: "Selgita ühe lausega, mida tähendab reaktsiooni kadu.",
    keywords: ["vähem", "kaduma", "saadus"],
    explanation: "Kadu tähendab osa saadusest, mida ei saada kätte; seetõttu on tegelik kogus teoreetilisest väiksem."
  },
  {
    type: "number",
    question: "Teoreetiliselt pidi tekkima 10 mol saadust, tegelikult tekkis 7 mol. Mitu protsenti on saagis?",
    answer: 70,
    tolerance: 0.5,
    unit: "%",
    explanation: "7 / 10 × 100% = 70%."
  },
  {
    type: "choice",
    question: "Millist väärtust kasutame selles simulatsioonis gaaside molaarruumalana normaaltingimustel?",
    options: ["2,24 dm³/mol", "22,4 dm³/mol", "24,2 g/mol", "1 mol/dm³"],
    answer: 1,
    explanation: "Normaaltingimustel kasutatakse kooliülesannetes sageli Vm = 22,4 dm³/mol."
  },
  {
    type: "number",
    question: "Kui teoreetiline saaduse mass on 40 g ja saagis on 80%, siis mitu grammi saadust tegelikult saadakse?",
    answer: 32,
    tolerance: 0.2,
    unit: "g",
    explanation: "40 g × 0,80 = 32 g."
  },
  {
    type: "number",
    question: "Kui tegelikult saadi 15 g saadust ja saagis oli 75%, siis kui suur oli teoreetiline saaduse mass?",
    answer: 20,
    tolerance: 0.2,
    unit: "g",
    explanation: "Teoreetiline mass = 15 g / 0,75 = 20 g."
  },
  {
    type: "choice",
    question: "Reaktsioonis N₂ + 3H₂ → 2NH₃ on moolsuhe N₂ : NH₃ ...",
    options: ["1 : 1", "1 : 2", "3 : 2", "2 : 3"],
    answer: 1,
    explanation: "Ühest moolist lämmastikust võib teoreetiliselt tekkida kaks mooli ammoniaaki."
  },
  {
    type: "text",
    question: "Mida tähendab teoreetiline kogus?",
    keywords: ["reaktsioonivõrrandi", "arvutatud"],
    explanation: "Teoreetiline kogus on reaktsioonivõrrandi järgi arvutatud kogus ideaaltingimustel."
  },
  {
    type: "number",
    question: "5,0 g KClO₃ lagunemisel tekkis 1,5 g O₂. Reaktsioon: 2KClO₃ → 2KCl + 3O₂. Saagis on ligikaudu mitu protsenti?",
    answer: 77,
    tolerance: 1.5,
    unit: "%",
    explanation: "n(KClO₃)=5/122,5=0,0408 mol; n(O₂) teoreetiliselt=0,0612 mol; n(O₂) tegelikult=1,5/32=0,0469 mol; saagis≈77%."
  },
  {
    type: "choice",
    question: "Milline väide kirjeldab õppemudeli piirangut kõige paremini?",
    options: [
      "Mudel arvestab kõiki kõrvalreaktsioone ja mõõtevigu.",
      "Mudel eeldab tasakaalustatud reaktsioonivõrrandit ja lihtsustatud tingimusi.",
      "Mudel ei kasuta ühikuid.",
      "Mudel sobib ainult bioloogiliste reaktsioonide jaoks."
    ],
    answer: 1,
    explanation: "Simulatsioon on lihtsustatud: see keskendub moolsuhtele, saagisele ja ühikutele."
  }
];

function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) return "–";
  const rounded = Number(value.toFixed(digits));
  return String(rounded).replace(".", ",");
}

function parseUserNumber(value) {
  if (typeof value !== "string") return NaN;
  const cleaned = value.trim().replace(",", ".");
  return Number(cleaned);
}

function selectedReaction() {
  const id = document.getElementById("reactionSelect").value;
  return reactions.find(r => r.id === id) || reactions[0];
}

function theoreticalProductMolesFromReactantMass(reaction, reactantMassG) {
  const nReactant = reactantMassG / reaction.reactantM;
  const nProduct = nReactant * reaction.productCoeff / reaction.reactantCoeff;
  return { nReactant, nProduct };
}

function syncRangeAndNumber(rangeId, numberId) {
  const range = document.getElementById(rangeId);
  const number = document.getElementById(numberId);
  range.addEventListener("input", () => {
    number.value = range.value;
    updateSimulation();
  });
  number.addEventListener("input", () => {
    range.value = number.value;
    updateSimulation();
  });
}

function initSimulationControls() {
  const select = document.getElementById("reactionSelect");
  reactions.forEach(reaction => {
    const option = document.createElement("option");
    option.value = reaction.id;
    option.textContent = `${reaction.name}: ${reaction.equation}`;
    select.appendChild(option);
  });

  syncRangeAndNumber("reactantMass", "reactantMassNumber");
  syncRangeAndNumber("yieldPercent", "yieldPercentNumber");
  syncRangeAndNumber("yieldReactantMass", "yieldReactantMassNumber");
  syncRangeAndNumber("actualProductMass", "actualProductMassNumber");
  syncRangeAndNumber("desiredProductMass", "desiredProductMassNumber");
  syncRangeAndNumber("requiredYieldPercent", "requiredYieldPercentNumber");

  document.getElementById("reactionSelect").addEventListener("change", updateSimulation);
  document.getElementById("modeSelect").addEventListener("change", updateSimulation);
  document.getElementById("resetButton").addEventListener("click", resetSimulation);
}

function setModeVisibility(mode) {
  document.getElementById("actualInputs").classList.toggle("hidden", mode !== "actual");
  document.getElementById("yieldInputs").classList.toggle("hidden", mode !== "yield");
  document.getElementById("requiredInputs").classList.toggle("hidden", mode !== "required");
}

function updateSimulation() {
  const reaction = selectedReaction();
  const mode = document.getElementById("modeSelect").value;
  setModeVisibility(mode);
  document.getElementById("reactionEquation").textContent = reaction.equation;

  let theoreticalMass = 0;
  let actualMass = 0;
  let yieldPercent = 0;
  let lossPercent = 0;
  let steps = [];

  if (mode === "actual") {
    const reactantMass = Number(document.getElementById("reactantMassNumber").value);
    yieldPercent = Number(document.getElementById("yieldPercentNumber").value);
    const { nReactant, nProduct } = theoreticalProductMolesFromReactantMass(reaction, reactantMass);
    theoreticalMass = nProduct * reaction.productM;
    actualMass = theoreticalMass * yieldPercent / 100;
    lossPercent = 100 - yieldPercent;
    const actualMoles = actualMass / reaction.productM;

    steps = [
      `n(${reaction.reactant}) = m / M = ${formatNumber(reactantMass)} g / ${formatNumber(reaction.reactantM, 1)} g/mol = ${formatNumber(nReactant, 4)} mol`,
      `Moolsuhe: ${reaction.reactantCoeff} mol ${reaction.reactant} → ${reaction.productCoeff} mol ${reaction.product}`,
      `n(${reaction.product}) teoreetiliselt = ${formatNumber(nProduct, 4)} mol`,
      `m(${reaction.product}) teoreetiliselt = ${formatNumber(nProduct, 4)} mol × ${formatNumber(reaction.productM, 1)} g/mol = ${formatNumber(theoreticalMass)} g`,
      `m(${reaction.product}) tegelikult = ${formatNumber(theoreticalMass)} g × ${formatNumber(yieldPercent, 1)}% / 100 = ${formatNumber(actualMass)} g`,
      `Kui ${reaction.product} on gaas, siis V ≈ ${formatNumber(actualMoles * VM)} dm³ normaaltingimustel.`
    ];
  }

  if (mode === "yield") {
    const reactantMass = Number(document.getElementById("yieldReactantMassNumber").value);
    actualMass = Number(document.getElementById("actualProductMassNumber").value);
    const { nReactant, nProduct } = theoreticalProductMolesFromReactantMass(reaction, reactantMass);
    theoreticalMass = nProduct * reaction.productM;
    yieldPercent = theoreticalMass > 0 ? actualMass / theoreticalMass * 100 : 0;
    lossPercent = 100 - yieldPercent;

    steps = [
      `n(${reaction.reactant}) = ${formatNumber(reactantMass)} g / ${formatNumber(reaction.reactantM, 1)} g/mol = ${formatNumber(nReactant, 4)} mol`,
      `n(${reaction.product}) teoreetiliselt = ${formatNumber(nReactant, 4)} × ${reaction.productCoeff}/${reaction.reactantCoeff} = ${formatNumber(nProduct, 4)} mol`,
      `m(${reaction.product}) teoreetiliselt = ${formatNumber(nProduct, 4)} mol × ${formatNumber(reaction.productM, 1)} g/mol = ${formatNumber(theoreticalMass)} g`,
      `P(saagis) = ${formatNumber(actualMass)} g / ${formatNumber(theoreticalMass)} g × 100% = ${formatNumber(yieldPercent, 1)}%`
    ];
  }

  if (mode === "required") {
    actualMass = Number(document.getElementById("desiredProductMassNumber").value);
    yieldPercent = Number(document.getElementById("requiredYieldPercentNumber").value);
    const theoreticalProductMassNeeded = actualMass / (yieldPercent / 100);
    const theoreticalProductMoles = theoreticalProductMassNeeded / reaction.productM;
    const reactantMolesNeeded = theoreticalProductMoles * reaction.reactantCoeff / reaction.productCoeff;
    const reactantMassNeeded = reactantMolesNeeded * reaction.reactantM;
    theoreticalMass = theoreticalProductMassNeeded;
    lossPercent = 100 - yieldPercent;

    steps = [
      `Soovitud tegelik m(${reaction.product}) = ${formatNumber(actualMass)} g`,
      `Kuna saagis on ${formatNumber(yieldPercent, 1)}%, peab teoreetiline m(${reaction.product}) olema ${formatNumber(actualMass)} / ${formatNumber(yieldPercent / 100, 2)} = ${formatNumber(theoreticalProductMassNeeded)} g`,
      `n(${reaction.product}) teoreetiliselt = ${formatNumber(theoreticalProductMassNeeded)} g / ${formatNumber(reaction.productM, 1)} g/mol = ${formatNumber(theoreticalProductMoles, 4)} mol`,
      `n(${reaction.reactant}) = ${formatNumber(theoreticalProductMoles, 4)} × ${reaction.reactantCoeff}/${reaction.productCoeff} = ${formatNumber(reactantMolesNeeded, 4)} mol`,
      `m(${reaction.reactant}) = ${formatNumber(reactantMolesNeeded, 4)} mol × ${formatNumber(reaction.reactantM, 1)} g/mol = ${formatNumber(reactantMassNeeded)} g`
    ];
  }

  renderSimulationResult(theoreticalMass, actualMass, yieldPercent, lossPercent, steps, mode);
}

function renderSimulationResult(theoreticalMass, actualMass, yieldPercent, lossPercent, steps, mode) {
  const maxMass = Math.max(theoreticalMass, actualMass, 1);
  const theoreticalHeight = Math.min(100, theoreticalMass / maxMass * 100);
  const actualHeight = Math.min(100, actualMass / maxMass * 100);

  document.getElementById("theoreticalFill").style.height = `${theoreticalHeight}%`;
  document.getElementById("actualFill").style.height = `${actualHeight}%`;

  document.getElementById("theoreticalResult").textContent =
    mode === "required" ? `${formatNumber(theoreticalMass)} g teoreetilist saadust` : `${formatNumber(theoreticalMass)} g`;
  document.getElementById("actualResult").textContent =
    mode === "yield" ? `${formatNumber(yieldPercent, 1)}%` : `${formatNumber(actualMass)} g`;
  document.getElementById("lossResult").textContent = `${formatNumber(lossPercent, 1)}%`;

  document.getElementById("lossCloud").textContent = `kadu ${formatNumber(lossPercent, 0)}%`;

  const stepsContainer = document.getElementById("calculationSteps");
  stepsContainer.innerHTML = `
    <h3>Arvutuskäik</h3>
    <ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>
  `;
}

function resetSimulation() {
  document.getElementById("reactionSelect").value = "fes2-so3";
  document.getElementById("modeSelect").value = "actual";
  const defaults = {
    reactantMass: 250,
    reactantMassNumber: 250,
    yieldPercent: 75,
    yieldPercentNumber: 75,
    yieldReactantMass: 250,
    yieldReactantMassNumber: 250,
    actualProductMass: 180,
    actualProductMassNumber: 180,
    desiredProductMass: 500,
    desiredProductMassNumber: 500,
    requiredYieldPercent: 70,
    requiredYieldPercentNumber: 70
  };
  Object.entries(defaults).forEach(([id, value]) => {
    document.getElementById(id).value = value;
  });
  updateSimulation();
}

function renderExamples() {
  const grid = document.getElementById("examplesGrid");
  grid.innerHTML = examples.map(example => `
    <article class="example-card">
      <h3>${example.title}</h3>
      <p>${example.text}</p>
    </article>
  `).join("");
}

function renderTasks() {
  const container = document.getElementById("tasksContainer");
  container.innerHTML = tasks.map((task, taskIndex) => `
    <article class="task-card">
      <h3>${task.title}</h3>
      <p>${task.prompt}</p>
      <div class="reaction-line">${task.reaction}</div>
      <div class="task-steps">
        ${task.steps.map((step, stepIndex) => `
          <div class="step-row">
            <div class="step-label">${step.label}</div>
            <div class="answer-word">Vastus</div>
            <input type="text" id="task-${taskIndex}-${stepIndex}" aria-label="${task.title}, ${step.label}" inputmode="decimal" />
            <div class="unit">${step.unit}</div>
            <button type="button" onclick="checkTaskStep(${taskIndex}, ${stepIndex})">Kontrolli</button>
          </div>
          <div id="feedback-${taskIndex}-${stepIndex}" class="feedback hidden"></div>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function checkTaskStep(taskIndex, stepIndex) {
  const step = tasks[taskIndex].steps[stepIndex];
  const input = document.getElementById(`task-${taskIndex}-${stepIndex}`);
  const feedback = document.getElementById(`feedback-${taskIndex}-${stepIndex}`);
  const value = parseUserNumber(input.value);

  feedback.classList.remove("hidden", "ok", "bad");

  if (Number.isNaN(value)) {
    feedback.classList.add("bad");
    feedback.textContent = "Sisesta arvuline vastus. Ühikut ei pea sisestama.";
    return;
  }

  const isCorrect = Math.abs(value - step.answer) <= step.tolerance;
  if (isCorrect) {
    feedback.classList.add("ok");
    feedback.textContent = `Õige. Selgitus: ${step.help}`;
  } else {
    feedback.classList.add("bad");
    feedback.textContent = `See ei ole päris õige. Õige vastus on ligikaudu ${formatNumber(step.answer, 3)} ${step.unit}. Lahenduskäik: ${step.help}`;
  }
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = quiz.map((item, index) => {
    if (item.type === "choice") {
      return `
        <article class="quiz-card">
          <h3>${index + 1}. küsimus</h3>
          <p>${item.question}</p>
          <div class="quiz-options">
            ${item.options.map((option, optionIndex) => `
              <label>
                <input type="radio" name="quiz-${index}" value="${optionIndex}" />
                <span>${option}</span>
              </label>
            `).join("")}
          </div>
          <div id="quiz-feedback-${index}" class="feedback hidden"></div>
        </article>
      `;
    }

    const inputType = item.type === "number" ? "text" : "text";
    return `
      <article class="quiz-card">
        <h3>${index + 1}. küsimus</h3>
        <p>${item.question}</p>
        <input type="${inputType}" id="quiz-${index}" aria-label="Vastus küsimusele ${index + 1}" inputmode="${item.type === "number" ? "decimal" : "text"}" />
        ${item.unit ? `<span class="unit">${item.unit}</span>` : ""}
        <div id="quiz-feedback-${index}" class="feedback hidden"></div>
      </article>
    `;
  }).join("");
}

function checkQuiz() {
  let score = 0;

  quiz.forEach((item, index) => {
    const feedback = document.getElementById(`quiz-feedback-${index}`);
    feedback.classList.remove("hidden", "ok", "bad");
    let isCorrect = false;

    if (item.type === "choice") {
      const checked = document.querySelector(`input[name="quiz-${index}"]:checked`);
      isCorrect = checked && Number(checked.value) === item.answer;
    }

    if (item.type === "number") {
      const value = parseUserNumber(document.getElementById(`quiz-${index}`).value);
      isCorrect = !Number.isNaN(value) && Math.abs(value - item.answer) <= item.tolerance;
    }

    if (item.type === "text") {
      const value = document.getElementById(`quiz-${index}`).value.toLowerCase();
      isCorrect = item.keywords.every(keyword => value.includes(keyword.toLowerCase()));
    }

    if (isCorrect) {
      score += 1;
      feedback.classList.add("ok");
      feedback.textContent = `Õige. Selgitus: ${item.explanation}`;
    } else {
      feedback.classList.add("bad");
      const correctText = item.type === "choice"
        ? item.options[item.answer]
        : item.type === "number"
          ? `${formatNumber(item.answer, 2)} ${item.unit || ""}`
          : `vastuses peaksid sisalduma märksõnad: ${item.keywords.join(", ")}`;
      feedback.textContent = `See ei ole päris õige. Õige vastus on ${correctText}. Sest ${item.explanation}`;
    }
  });

  const percent = score / quiz.length * 100;
  let level = "korda teooriaosa ja proovi uuesti";
  let advice = "Korda saagise valemit, moolsuhte kasutamist ja ühikuid.";

  if (percent >= 90) {
    level = "väga hea";
    advice = "Oskad saagise ülesannete põhimõtet väga hästi.";
  } else if (percent >= 75) {
    level = "hea";
    advice = "Harjuta veel keerukamaid ülesandeid, kus tuleb leida vajalik lähteaine kogus.";
  } else if (percent >= 50) {
    level = "vajab harjutamist";
    advice = "Tee uuesti läbi etapiviisilised harjutusülesanded.";
  }

  const summary = document.getElementById("quizSummary");
  summary.classList.remove("hidden");
  summary.innerHTML = `
    <h3>Tulemus</h3>
    <p><strong>${score}/${quiz.length} punkti</strong> ehk <strong>${formatNumber(percent, 0)}%</strong>.</p>
    <p>Hinnang: <strong>${level}</strong>.</p>
    <p>Soovitus: ${advice}</p>
  `;
}

function resetQuiz() {
  quiz.forEach((item, index) => {
    const feedback = document.getElementById(`quiz-feedback-${index}`);
    feedback.classList.add("hidden");
    feedback.textContent = "";

    if (item.type === "choice") {
      document.querySelectorAll(`input[name="quiz-${index}"]`).forEach(radio => {
        radio.checked = false;
      });
    } else {
      document.getElementById(`quiz-${index}`).value = "";
    }
  });

  const summary = document.getElementById("quizSummary");
  summary.classList.add("hidden");
  summary.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
  initSimulationControls();
  renderExamples();
  renderTasks();
  renderQuiz();
  updateSimulation();

  document.getElementById("checkQuizButton").addEventListener("click", checkQuiz);
  document.getElementById("resetQuizButton").addEventListener("click", resetQuiz);
});
