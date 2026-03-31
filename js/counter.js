function renderCounter() {
  const c = document.getElementById('counter-selector');
  c.innerHTML = '';
  [...LEVELS, ...BONUS].forEach(lvl => {
    const btn = document.createElement('div');
    btn.className = 'sel-btn' + (counterLevel === lvl.id ? ' active' : '');
    btn.textContent = `УР${lvl.id} ${lvl.icon}`;
    btn.onclick = () => {
      counterLevel = lvl.id;
      counter = { shots:0, hits:0, history:[] };
      saveState();
      renderCounter();
    };
    c.appendChild(btn);
  });
  updateCounterUI();

  const lvl  = [...LEVELS, ...BONUS].find(l => l.id === counterLevel);
  const prog = getLevelProgress(lvl.id, currentRound);
  document.getElementById('target-info').innerHTML = lvl.goal > 0
    ? `${lvl.title}<br>Цель: ${lvl.goal} · Накоплено: <b style="color:var(--g)">${prog}</b>/${lvl.goal} · ${ROUNDS[currentRound-1].dist}`
    : `${lvl.title}`;
}

function updateCounterUI() {
  document.getElementById('cnt-shots').textContent = counter.shots;
  document.getElementById('cnt-hits').textContent  = counter.hits;
  const pct = counter.shots > 0 ? Math.round(counter.hits / counter.shots * 100) : 0;
  document.getElementById('cnt-pct').textContent  = pct + '%';
  document.getElementById('acc-bar').style.width  = pct + '%';
}

function registerHit() {
  counter.shots++;
  counter.hits++;
  counter.history.push('h');
  const key = levelKey(counterLevel, currentRound);
  levelProgress[key] = (levelProgress[key] || 0) + 1;
  saveState();
  updateCounterUI();
  const el = document.getElementById('cnt-hits');
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  const fl = document.getElementById('hitFlash');
  fl.classList.add('flash'); setTimeout(() => fl.classList.remove('flash'), 280);
}

function registerMiss() {
  counter.shots++;
  counter.history.push('m');
  saveState();
  updateCounterUI();
}

function undoCounter() {
  if (!counter.history.length) return;
  const last = counter.history.pop();
  counter.shots--;
  if (last === 'h') {
    counter.hits--;
    const key = levelKey(counterLevel, currentRound);
    levelProgress[key] = Math.max(0, (levelProgress[key] || 0) - 1);
  }
  saveState();
  updateCounterUI();
}

function resetCounter() {
  if (!confirm('Сбросить счётчик сессии?')) return;
  counter = { shots:0, hits:0, history:[] };
  saveState();
  updateCounterUI();
}
