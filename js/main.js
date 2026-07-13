// PIMBY Oak Park — The Deliberator™ and ambient process instrumentation

(function () {
  const btn = document.getElementById('deliberate-btn');
  if (!btn) return;

  const select = document.getElementById('proposal');
  const verdict = document.getElementById('verdict');
  const verdictWord = document.getElementById('verdict-word');
  const verdictDetail = document.getElementById('verdict-detail');
  const pendingList = document.getElementById('pending-list');

  const PENDING = [
    'pending a traffic study',
    'pending a study of the traffic study’s methodology',
    'pending a shadow study (winter solstice conditions)',
    'pending input from residents within 500 feet',
    'pending input from residents within 750 feet, to be safe',
    'pending a parking analysis (weekday)',
    'pending a parking analysis (farmers market day)',
    'pending review of the review timeline',
    'pending a listening session (fall)',
    'pending a follow-up listening session (spring, weather permitting)',
    'pending clarification of the word “density”',
    'pending a rendering from a less flattering angle',
    'pending consideration of the precedent this may set',
    'pending consideration of the precedent set by considering it',
    'pending the comprehensive plan update',
    'pending an update to the comprehensive plan update',
    'pending a character compatibility assessment',
    'pending confirmation that the bricks will be brick-colored',
    'pending one more meeting'
  ];

  const SPECIAL = {
    'Single-family home (modest)':
      'This shows real promise. Pending confirmation that it will remain modest.',
    'A gazebo':
      'We want to be supportive. But a gazebo sets a precedent, and precedents are load-bearing.',
    'Accessory dwelling unit':
      'Accessory to what, exactly? The question has been referred to committee.'
  };

  const remaining = PENDING.slice();
  let deliberations = 0;

  function drawPending() {
    if (remaining.length === 0) return null;
    const i = Math.floor(Math.random() * remaining.length);
    return remaining.splice(i, 1)[0];
  }

  btn.addEventListener('click', function () {
    deliberations += 1;
    btn.disabled = true;
    btn.textContent = 'Deliberating…';

    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = deliberations === 1 ? 'Deliberate Further' : 'Continue Deliberating';
      verdict.hidden = false;
      verdictWord.textContent = 'Perhaps.';

      const choice = select.value;
      verdictDetail.textContent = SPECIAL[choice] ||
        'The ' + choice.toLowerCase() + ' raises important questions, each of which raises further questions. The Deliberator™ thanks you for your continued engagement.';

      const item = drawPending();
      if (item) {
        const li = document.createElement('li');
        li.textContent = item;
        pendingList.appendChild(li);
      } else if (!document.getElementById('pending-exhausted')) {
        const li = document.createElement('li');
        li.id = 'pending-exhausted';
        li.textContent = 'pending the identification of additional pending items';
        pendingList.appendChild(li);
      }

      verdict.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 900 + Math.random() * 700);
  });

  // The process holds steady at 61%, mostly.
  const fill = document.getElementById('progress-fill');
  const pct = document.getElementById('progress-pct');
  if (fill && pct) {
    setInterval(function () {
      const value = 61 + (Math.random() < 0.35 ? -1 : 0);
      fill.style.width = value + '%';
      pct.textContent = value + '%';
    }, 4000);
  }
})();
