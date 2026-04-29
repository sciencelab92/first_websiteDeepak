// ===== MCQ DATA =====
const mcqQuestions = [
  { q: "Which of the following is NOT a life process?", opts: ["Nutrition", "Reproduction", "Respiration", "Locomotion"], ans: 3, exp: "Locomotion (movement from one place to another) is not classified as a basic life process. The main life processes are nutrition, respiration, transportation, and excretion. Reproduction, while important for species survival, is also sometimes debated." },
  { q: "The autotrophic mode of nutrition requires:", opts: ["CO₂ and water", "Chlorophyll", "Sunlight", "All of these"], ans: 3, exp: "Autotrophic nutrition (photosynthesis) requires all three: CO₂, water, sunlight as energy source, and chlorophyll as the pigment to absorb light." },
  { q: "The breakdown of pyruvate to give carbon dioxide, water and energy takes place in:", opts: ["Cytoplasm", "Mitochondria", "Chloroplast", "Nucleus"], ans: 1, exp: "Pyruvate from glycolysis enters the mitochondria where it is completely oxidized to CO₂ and H₂O in the Krebs cycle, releasing maximum energy (ATP)." },
  { q: "Which of the following statements about the autotrophs is incorrect?", opts: ["They synthesize carbohydrates from CO₂ and H₂O using sunlight", "They store carbohydrates in the form of starch", "They convert CO₂ and H₂O into carbohydrates in the absence of sunlight", "They constitute the first trophic level in food chains"], ans: 2, exp: "Autotrophs need sunlight to convert CO₂ and H₂O into carbohydrates. Without sunlight, the light reactions of photosynthesis cannot occur." },
  { q: "The inner lining of the small intestine has numerous finger-like projections called:", opts: ["Cilia", "Villi", "Microvilli", "Flagella"], ans: 1, exp: "Villi are finger-like projections in the small intestine that increase the surface area for efficient absorption of digested nutrients into the blood." },
  { q: "In the absence of oxygen, glucose is broken down into:", opts: ["CO₂ and water", "Alcohol and CO₂", "Lactic acid only", "Both (b) and (c) depending on organism"], ans: 3, exp: "In anaerobic respiration, yeast produces ethanol and CO₂ (fermentation), while in muscle cells, lactic acid is produced. So the answer depends on the organism." },
  { q: "The blood vessel that carries blood from the lungs to the heart is:", opts: ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], ans: 1, exp: "The pulmonary vein carries oxygenated blood from the lungs back to the left atrium of the heart. It is the only vein that carries oxygenated blood." },
  { q: "Which of the following is the correct sequence of blood flow?", opts: ["Heart → Arteries → Veins → Capillaries", "Heart → Veins → Arteries → Capillaries", "Heart → Arteries → Capillaries → Veins", "Heart → Capillaries → Arteries → Veins"], ans: 2, exp: "Blood flows from the heart through arteries, which branch into smaller arterioles, then into tiny capillaries (where exchange occurs), and then into venules and veins back to the heart." },
  { q: "The basic filtration unit of the kidney is:", opts: ["Neuron", "Nephron", "Glomerulus", "Ureter"], ans: 1, exp: "The nephron is the structural and functional unit of the kidney. Each kidney contains about 1 million nephrons that filter blood and form urine." },
  { q: "During transpiration, water evaporates from the:", opts: ["Roots", "Stem", "Stomata of leaves", "Xylem vessels"], ans: 2, exp: "Transpiration is the loss of water vapour from the stomata (tiny pores) on the surface of leaves. This creates a suction pull that helps draw water upward." },
  { q: "The enzyme pepsin is secreted by:", opts: ["Mouth / Salivary glands", "Stomach / Gastric glands", "Pancreas", "Small intestine"], ans: 1, exp: "Pepsin is a protein-digesting enzyme secreted by the gastric glands in the stomach. It works in an acidic medium provided by HCl." },
  { q: "Translocation of food in plants takes place through:", opts: ["Xylem", "Phloem", "Companion cells", "Tracheids"], ans: 1, exp: "Phloem transports food (sucrose and amino acids) from leaves to other parts of the plant. This process is called translocation and requires ATP energy." },
  { q: "Why is it necessary to separate oxygenated and deoxygenated blood in mammals?", opts: ["To maintain body temperature", "For efficient supply of oxygen to the body", "To prevent mixing of blood", "Both (a) and (b)"], ans: 3, exp: "Mammals and birds are warm-blooded and need a constant body temperature. Separation ensures efficient oxygen supply for the high energy needs and helps maintain body temperature." },
  { q: "Which of the following is reabsorbed in the kidney tubule?", opts: ["Urea", "Glucose", "Excess salts", "Creatinine"], ans: 1, exp: "Glucose, amino acids, salts, and water are selectively reabsorbed from the filtrate back into the blood in the renal tubule. Urea and other wastes remain in the filtrate." },
  { q: "The site of complete digestion and absorption in humans is:", opts: ["Stomach", "Large intestine", "Small intestine", "Mouth"], ans: 2, exp: "The small intestine is where digestion is completed (by pancreatic and intestinal enzymes + bile) and where most absorption of nutrients occurs through the villi." }
];

// ===== SUBJECTIVE DATA =====
const subjectiveQuestions = [
  { q: "Why is diffusion insufficient to meet the oxygen requirements of multicellular organisms like humans?", ans: "In multicellular organisms, all cells are not in direct contact with the environment. Diffusion is a slow process and can only supply gases over short distances. The body volume is large and oxygen would take too long to reach deep tissues. Hence, specialized organs (lungs) and a circulatory system (heart, blood) are needed to efficiently deliver O₂ to every cell." },
  { q: "What would happen to the rate of photosynthesis if the stomata of a leaf are blocked?", ans: "If stomata are blocked: (1) CO₂ cannot enter the leaf, so the raw material for photosynthesis is unavailable — rate of photosynthesis decreases drastically. (2) O₂ cannot be released. (3) Transpiration stops, causing the leaf to overheat. (4) Water vapor cannot escape, disrupting the transpiration pull." },
  { q: "Compare aerobic and anaerobic respiration in terms of location, end products, and energy released.", ans: "Aerobic: Occurs in mitochondria, requires O₂, produces CO₂ + H₂O, releases 38 ATP (more energy), complete breakdown of glucose. Anaerobic: Occurs in cytoplasm, does not require O₂, produces ethanol + CO₂ (in yeast) or lactic acid (in muscles), releases only 2 ATP (less energy), incomplete breakdown of glucose." },
  { q: "Explain the role of bile juice in digestion. Why is it important even though it has no enzymes?", ans: "Bile juice is produced by the liver and stored in the gall bladder. Although it has no digestive enzymes, it plays crucial roles: (1) It makes the acidic food from the stomach alkaline for pancreatic enzymes to act. (2) It emulsifies fats — breaks large fat globules into smaller ones, increasing the surface area for lipase to act. Without bile, fat digestion would be very slow and inefficient." },
  { q: "Describe the process of urine formation in the nephron.", ans: "Urine formation involves three steps: (1) Glomerular Filtration: Blood enters the glomerulus under high pressure. Small molecules (glucose, amino acids, urea, salts, water) are filtered into Bowman's capsule, while blood cells and proteins remain. (2) Tubular Reabsorption: Useful substances like glucose, amino acids, and most water are reabsorbed back into the blood in the proximal tubule. (3) Tubular Secretion: Additional wastes like K⁺ and H⁺ ions are secreted from blood into the tubular fluid. The remaining fluid is urine." },
  { q: "How does transportation of water occur in tall trees against gravity?", ans: "Water transport in tall trees occurs through xylem by a combination of forces: (1) Root Pressure: Roots actively absorb minerals, creating an osmotic gradient that pushes water upward. (2) Transpiration Pull (main force): Evaporation of water from stomata in leaves creates a suction force that pulls water upward through the xylem — like a continuous column. (3) Cohesion-tension: Water molecules stick together (cohesion) and to xylem walls (adhesion), forming an unbroken column from roots to leaves." },
  { q: "Why do ventricles have thicker walls than atria? Why is the left ventricle thicker than the right?", ans: "Ventricles pump blood to organs, so they need more muscular (thicker) walls to generate higher pressure. Atria only receive blood and push it into ventricles — a shorter distance requiring less force. The left ventricle is the thickest because it pumps oxygenated blood to the entire body (systemic circulation) — the farthest distance. The right ventricle only pumps blood to the nearby lungs (pulmonary circulation)." },
  { q: "What is the significance of double circulation in humans?", ans: "In double circulation, blood passes through the heart twice in one complete cycle: (1) Pulmonary circulation: Right ventricle → Lungs (for oxygenation) → Left atrium. (2) Systemic circulation: Left ventricle → Body organs → Right atrium. Significance: It ensures complete separation of oxygenated and deoxygenated blood, provides efficient oxygen delivery for high energy needs, and helps maintain constant body temperature in warm-blooded animals." },
  { q: "Explain why the rate of breathing becomes faster during physical exercise.", ans: "During exercise, muscles need more energy, so they respire faster. This increases the demand for oxygen and produces more CO₂. The increased CO₂ level in blood is detected by the brain (medulla oblongata). The brain signals the diaphragm and intercostal muscles to contract faster, increasing the breathing rate to supply more O₂ and remove excess CO₂." },
  { q: "A student observes that when a potted plant is kept in sunlight, bubbles appear on the surface of a submerged leaf. What gas is being released and why?", ans: "The gas released is oxygen (O₂). This is a competency-based observation question. When the leaf is submerged and exposed to sunlight, photosynthesis occurs: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. The oxygen produced as a by-product is released through the stomata and appears as bubbles in water. This experiment (similar to Hydrilla experiment) proves that oxygen is evolved during photosynthesis." },
  { q: "Draw a flowchart showing the breakdown of glucose in aerobic and anaerobic respiration.", ans: "Glucose (C₆H₁₂O₆) → [Glycolysis in Cytoplasm] → Pyruvate (3-carbon). Then: PATH 1 (Aerobic - with O₂, in Mitochondria): Pyruvate → Krebs Cycle → 3CO₂ + 3H₂O + 38 ATP. PATH 2 (Anaerobic - without O₂, in Cytoplasm): In Yeast: Pyruvate → Ethanol + CO₂ + 2 ATP. In Muscles: Pyruvate → Lactic Acid + 2 ATP. Key point: Glycolysis is common to both and occurs in the cytoplasm." },
  { q: "How does the structure of the small intestine help in efficient absorption of food?", ans: "The small intestine is specially designed for maximum absorption: (1) It is very long (~6.5m) providing large surface area. (2) Inner lining has finger-like projections called villi — greatly increase surface area. (3) Each villus has a network of blood capillaries for absorbing nutrients into blood. (4) Villi also have lacteals (lymph vessels) for absorbing fats. (5) The wall of the villus is very thin (one cell thick) for easy and quick absorption. (6) Rich blood supply quickly carries absorbed nutrients away, maintaining concentration gradient." },
  { q: "What happens to plants at night when photosynthesis cannot occur? How do they get energy?", ans: "At night, since sunlight is absent, photosynthesis stops. However, plants still need energy for their cellular activities. They obtain energy through cellular respiration — the same process used by animals. Plants break down stored glucose (starch) through respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP. At night, plants only take in O₂ and release CO₂ (no photosynthesis to mask it). During the day, photosynthesis rate exceeds respiration rate, so net exchange is CO₂ in and O₂ out." },
  { q: "Why is dialysis needed? Explain how an artificial kidney works.", ans: "Dialysis is needed when kidneys fail (renal failure) and cannot filter blood. Without filtration, toxic wastes like urea accumulate in blood, which can be fatal. Artificial kidney (dialyzer) works on the principle of diffusion/osmosis: (1) Patient's blood is pumped through tubes made of semi-permeable membrane (cellulose). (2) These tubes are immersed in dialysing fluid that has the same composition as normal plasma but no nitrogenous wastes. (3) Waste products from blood diffuse through the membrane into the dialysing fluid. (4) Useful substances do not diffuse out as their concentration is same on both sides. (5) Clean blood is returned to the patient." },
  { q: "A student noticed that a potted plant wilted in the afternoon sun but recovered in the evening. Explain this observation using your knowledge of transpiration.", ans: "This is a competency-based application question. In the afternoon, temperature is high and sunlight is intense. This causes stomata to open wide and transpiration rate increases significantly. Water loss exceeds water absorption by roots, creating a water deficit in cells. Cells lose turgidity (turgor pressure drops), causing the plant to wilt. In the evening, temperature drops, stomata partially close, transpiration decreases. Roots catch up with water absorption, restoring turgor pressure in cells, and the plant recovers. This phenomenon is called temporary wilting." }
];

// ===== RENDER MCQs =====
function renderMCQs() {
  const container = document.getElementById('mcqContainer');
  const colors = ['q-green', 'q-blue', 'q-purple', 'q-amber'];
  container.innerHTML = mcqQuestions.map((q, i) => `
    <div class="question-card" id="mcq-${i}">
      <div class="question-number ${colors[i % 4]}">${i + 1}</div>
      <div class="question-text">${q.q}</div>
      <div class="options">
        ${q.opts.map((opt, j) => `
          <div class="option" data-q="${i}" data-opt="${j}" onclick="selectOption(this)">
            <div class="option-label">${String.fromCharCode(65 + j)}</div>
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
      <div class="explanation" id="exp-${i}"><strong>✅ Explanation:</strong> ${q.exp}</div>
    </div>
  `).join('');
}

// ===== RENDER SUBJECTIVE =====
function renderSubjective() {
  const container = document.getElementById('subjectiveContainer');
  const colors = ['q-green', 'q-blue', 'q-purple', 'q-amber'];
  container.innerHTML = subjectiveQuestions.map((q, i) => `
    <div class="question-card" id="subj-${i}">
      <div class="question-number ${colors[i % 4]}">${i + 1}</div>
      <div class="question-text">${q.q}</div>
      <textarea class="subjective-area" placeholder="Write your answer here..."></textarea>
      <button class="reveal-btn" onclick="toggleAnswer(${i})">🔍 Reveal Model Answer</button>
      <div class="answer-reveal" id="ans-${i}"><strong>📝 Model Answer:</strong><br><br>${q.ans}</div>
    </div>
  `).join('');
}

// ===== SELECT OPTION =====
function selectOption(el) {
  const qIndex = el.dataset.q;
  const card = document.getElementById(`mcq-${qIndex}`);
  // Don't allow re-selection if already checked
  if (card.dataset.checked === 'true') return;
  card.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

// ===== CHECK ALL MCQs =====
function checkAllMCQs() {
  let correct = 0, attempted = 0;
  mcqQuestions.forEach((q, i) => {
    const card = document.getElementById(`mcq-${i}`);
    const selected = card.querySelector('.option.selected');
    if (selected) {
      attempted++;
      card.dataset.checked = 'true';
      const selIdx = parseInt(selected.dataset.opt);
      if (selIdx === q.ans) {
        selected.classList.add('correct');
        correct++;
      } else {
        selected.classList.add('wrong');
        const correctOpt = card.querySelector(`.option[data-opt="${q.ans}"]`);
        correctOpt.classList.add('correct');
      }
      document.getElementById(`exp-${i}`).classList.add('show');
    }
  });
  const scoreCard = document.getElementById('scoreCard');
  scoreCard.style.display = 'block';
  document.getElementById('scoreValue').textContent = `${correct}/${attempted}`;
  scoreCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== TOGGLE SUBJECTIVE ANSWER =====
function toggleAnswer(i) {
  const ans = document.getElementById(`ans-${i}`);
  ans.classList.toggle('show');
}

// ===== TABS =====
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('tab-btn')) {
    const tabGroup = e.target.closest('.tabs-container');
    tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    tabGroup.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    const tabId = e.target.dataset.tab;
    document.getElementById(tabId).classList.add('active');
  }
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 50);
  backToTop.classList.toggle('show', scrollY > 500);

  // Progress bar
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollY / docHeight * 100) + '%';

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    const bottom = top + sec.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
});

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
// Close nav on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ===== FLOATING CELLS =====
function createFloatingCells() {
  const container = document.getElementById('floatingCells');
  const colors = ['#22c55e', '#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b'];
  for (let i = 0; i < 15; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    const size = Math.random() * 40 + 15;
    cell.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      border-color:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(cell);
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderMCQs();
  renderSubjective();
  createFloatingCells();
});
