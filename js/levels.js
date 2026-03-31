function renderLevels() {
  // Round strip
  const strip = document.getElementById('roundStrip');
  strip.innerHTML = '';
  ROUNDS.forEach((r, i) => {
    const btn = document.createElement('div');
    btn.className = 'round-btn' + (currentRound === r.id ? ' active' : '');
    btn.innerHTML = `<span class="dist">${r.dist}</span>${r.label}`;
    btn.onclick = () => {
      currentRound = r.id;
      saveState();
      renderLevels();
    };
    strip.appendChild(btn);
  });

  renderLevelList('levels-container', LEVELS, false);
  renderLevelList('bonus-container', BONUS, true);
}

function renderLevelList(containerId, levels, alwaysUnlocked) {
  const c = document.getElementById(containerId);
  c.innerHTML = '';
  levels.forEach(lvl => {
    const prog      = getLevelProgress(lvl.id, currentRound);
    const completed = isLevelCompleted(lvl.id, currentRound);
    const unlocked  = alwaysUnlocked || isLevelUnlocked(lvl.id, currentRound);
    const pct       = lvl.goal > 0 ? Math.min(100, Math.round(prog / lvl.goal * 100)) : (completed ? 100 : 0);

    const card = document.createElement('div');
    card.className = 'level-card' + (completed ? ' completed' : '') + (!unlocked ? ' locked' : '');
    card.onclick = () => unlocked && toggleLevelDetails(lvl.id);
    card.innerHTML = `
      <div class="level-header">
        <div class="level-badge">${unlocked ? (completed ? '✓' : lvl.id) : '🔒'}</div>
        <div class="level-info">
          <div class="level-title">${lvl.icon} ${lvl.title}</div>
          <div class="level-target">${lvl.target}${lvl.goal > 0 ? ` · ${prog}/${lvl.goal}` : ''}</div>
        </div>
        <div class="level-status">${completed ? '🟢' : unlocked ? '⚪' : '⛔'}</div>
      </div>
      <div class="level-prog-bar"><div class="level-prog-fill" style="width:${pct}%"></div></div>
      <div class="level-details" id="ldet-${lvl.id}">
        <div class="level-desc">${lvl.desc}</div>
        ${lvl.details.map(d => `<div class="detail-point">${d}</div>`).join('')}
        ${unlocked ? `<button class="btn-goto-counter" onclick="event.stopPropagation();gotoCounter(${lvl.id})">⚡ ОТКРЫТЬ СЧЁТЧИК</button>` : ''}
      </div>
    `;
    c.appendChild(card);
  });
}

function toggleLevelDetails(id) {
  document.getElementById('ldet-' + id)?.classList.toggle('open');
}

function gotoCounter(lvlId) {
  counterLevel = lvlId;
  counter = { shots:0, hits:0, history:[] };
  saveState();
  showPage('counter');
}
