// =========================================================
// Quadrant grid — click to explore each position
// =========================================================
const quadData = {
  'gnostic-theist': {
    title: 'Gnostic Theist',
    body: 'Believes a god exists, and claims to know it for certain — often through revelation, scripture, or personal experience treated as proof rather than testimony.'
  },
  'agnostic-theist': {
    title: 'Agnostic Theist',
    body: 'Believes a god exists, but doesn\'t claim certainty. Faith is held as a conviction, not as a verified fact — "I believe, though I can\'t prove it."'
  },
  'gnostic-atheist': {
    title: 'Gnostic Atheist',
    body: 'Doesn\'t believe a god exists, and claims certainty that none does. A stronger claim than most atheists make — it asserts a settled fact, not just an unmet burden of proof.'
  },
  'agnostic-atheist': {
    title: 'Agnostic Atheist',
    body: '<strong>This page\'s position.</strong> No belief in a god, and no claim to know for certain that none exists. It\'s the smallest claim available: the evidence hasn\'t earned belief, and no one — on either side — has actually settled the question.'
  }
};

const quads = document.querySelectorAll('.quad');
const detail = document.getElementById('quad-detail');

function renderDetail(key) {
  const d = quadData[key];
  if (!d || !detail) return;
  detail.innerHTML = `<p><strong>${d.title}.</strong> ${d.body}</p>`;
}

quads.forEach(btn => {
  btn.addEventListener('click', () => {
    quads.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    renderDetail(btn.dataset.quad);
  });
});

// initial state
renderDetail('agnostic-atheist');


// =========================================================
// Certainty dial
// =========================================================
const dial = document.getElementById('dial');
const dialNumber = document.querySelector('.dial-number');
const dialLabel = document.querySelector('.dial-label');

const dialCopy = {
  1: 'Fully convinced a god exists, no room left for doubt.',
  2: 'Very high confidence a god exists — but stops short of total certainty.',
  3: 'Leans toward belief, though the doubt is real and acknowledged.',
  4: 'Genuinely undecided. The evidence doesn\'t tip clearly either way.',
  5: 'Leans toward disbelief, while still holding the question open.',
  6: 'Very low confidence a god exists — but stops short of certainty it doesn\'t.',
  7: 'Fully convinced no god exists, no room left for doubt.'
};

function updateDial() {
  const v = dial.value;
  dialNumber.textContent = v;
  dialLabel.textContent = dialCopy[v];
}

if (dial) {
  dial.addEventListener('input', updateDial);
  updateDial();
}



document.querySelectorAll('.acc-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!expanded));
  });
});
