function renderDrills() {
  const c = document.getElementById('drills-container');
  c.innerHTML = '';

  DRILLS.forEach(drill => {
    const state      = getDrillState(drill.id);
    const doneCount  = drill.subLevels.filter(sl => isSubLevelDone(drill.id, sl.id)).length;
    const allDone    = doneCount === drill.subLevels.length;

    const card = document.createElement('div');
    card.className = 'drill-card';
    card.onclick   = () => toggleDrillDetails(drill.id);

    // Sub-levels HTML
    const subLevelsHtml = drill.subLevels.map(sl => {
      const done = isSubLevelDone(drill.id, sl.id);
      return `
        <div class="drill-sublvl${done ? ' done' : ''}" onclick="event.stopPropagation();markSubLevel('${drill.id}','${sl.id}')">
          <div class="drill-sublvl-icon">${sl.icon}</div>
          <div class="drill-sublvl-text">${sl.label}</div>
          <div class="drill-sublvl-check">${done ? '✅' : '⬜'}</div>
        </div>
      `;
    }).join('');

    // Log history
    const logHtml = (state.log || []).slice(0, 5).map(e => {
      const {day, mon} = formatDate(e.date);
      return `<div class="drill-hist-item"><span>${day} ${mon}</span><span>${e.value} ${e.unit}</span></div>`;
    }).join('') || '<div class="drill-hist-item"><span style="color:var(--muted)">Ещё нет записей</span></div>';

    card.innerHTML = `
      <div class="drill-header">
        <div class="drill-icon">${drill.icon}</div>
        <div class="drill-info">
          <div class="drill-title">${drill.title}</div>
          <div class="drill-sub">${drill.sub} · ${doneCount}/${drill.subLevels.length} ступеней</div>
        </div>
        <div class="drill-done">${allDone ? '🏆' : doneCount > 0 ? '🔄' : '⚪'}</div>
      </div>
      <div class="drill-details" id="ddet-${drill.id}">
        <div class="drill-desc">${drill.desc}</div>
        <div class="drill-sub-levels">
          <div class="drill-sub-label">Ступени</div>
          ${subLevelsHtml}
        </div>
        <div class="drill-sub-label">Записать подход</div>
        <div class="drill-log-row">
          <input class="drill-log-input" type="number" id="dlog-${drill.id}" placeholder="${drill.logLabel}" min="0">
          <button class="drill-log-btn" onclick="event.stopPropagation();logDrill('${drill.id}','${drill.logUnit}')">+ ЗАПИСАТЬ</button>
        </div>
        <div class="drill-history" id="dhist-${drill.id}">${logHtml}</div>
      </div>
    `;
    c.appendChild(card);
  });
}

function toggleDrillDetails(id) {
  document.getElementById('ddet-' + id)?.classList.toggle('open');
}

function markSubLevel(drillId, subId) {
  toggleSubLevel(drillId, subId);
  renderDrills();
}

function logDrill(drillId, unit) {
  const inp = document.getElementById('dlog-' + drillId);
  const val = parseInt(inp?.value);
  if (!val || val <= 0) return;
  logDrillSet(drillId, val, unit);
  inp.value = '';
  // Re-render just the history portion
  const state = getDrillState(drillId);
  const histEl = document.getElementById('dhist-' + drillId);
  if (histEl) {
    histEl.innerHTML = (state.log || []).slice(0, 5).map(e => {
      const {day, mon} = formatDate(e.date);
      return `<div class="drill-hist-item"><span>${day} ${mon}</span><span>${e.value} ${e.unit}</span></div>`;
    }).join('') || '<div class="drill-hist-item"><span style="color:var(--muted)">Ещё нет записей</span></div>';
  }
}
