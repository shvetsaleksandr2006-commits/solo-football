function saveMatch() {
  const date      = document.getElementById('m-date').value;
  const opponent  = document.getElementById('m-opponent').value.trim();
  const type      = document.getElementById('m-type').value;
  const result    = document.getElementById('m-result').value;
  const goals     = parseInt(document.getElementById('m-goals').value)     || 0;
  const assists   = parseInt(document.getElementById('m-assists').value)   || 0;
  const passes    = parseInt(document.getElementById('m-passes').value)    || 0;
  const accPasses = parseInt(document.getElementById('m-acc-passes').value)|| 0;
  const touches   = parseInt(document.getElementById('m-touches').value)   || 0;
  const errors    = parseInt(document.getElementById('m-errors').value)    || 0;
  const yellow    = parseInt(document.getElementById('m-yellow').value)    || 0;
  const red       = parseInt(document.getElementById('m-red').value)       || 0;
  const rating    = parseFloat(document.getElementById('m-rating').value)  || 0;
  const notes     = document.getElementById('m-notes').value.trim();

  if (!date) { alert('Укажи дату'); return; }

  matchLog.unshift({ id:Date.now(), date, opponent, type, result, goals, assists, passes, accPasses, touches, errors, yellow, red, rating, notes });
  saveState();

  ['m-opponent','m-goals','m-assists','m-passes','m-acc-passes','m-touches','m-errors','m-yellow','m-red','m-rating','m-notes']
    .forEach(id => document.getElementById(id).value = '');

  renderMatchList();
}

function renderMatch() {
  document.getElementById('m-date').value = todayStr();
  renderMatchList();
}

function renderMatchList() {
  const list = document.getElementById('match-list');
  if (!matchLog.length) {
    list.innerHTML = '<div class="no-data">Матчей ещё нет</div>';
    return;
  }

  const resultClass = { 'Победа':'win', 'Ничья':'draw', 'Поражение':'loss' };
  const resultEmoji = { 'Победа':'🏆', 'Ничья':'🤝', 'Поражение':'💔' };

  list.innerHTML = matchLog.map(e => {
    const {day, mon} = formatDate(e.date);
    const passAcc = e.passes > 0 ? Math.round(e.accPasses / e.passes * 100) : 0;
    return `
      <div class="log-item">
        <div class="log-item-header">
          <div class="log-item-date">${day}<span>${mon}</span></div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <div class="match-result-badge ${resultClass[e.result]}">${resultEmoji[e.result]} ${e.result}</div>
            <div class="log-item-type">${e.type}</div>
          </div>
          <div class="log-item-rating">${e.rating > 0 ? e.rating.toFixed(1) : '—'}</div>
        </div>
        ${e.opponent ? `<div style="font-size:12px;color:var(--muted);margin-bottom:8px">vs ${e.opponent}</div>` : ''}
        <div class="log-stats-row">
          ${e.goals   ? `<div class="log-stat"><div class="log-stat-val">${e.goals}</div><div class="log-stat-lbl">Голы</div></div>` : ''}
          ${e.assists ? `<div class="log-stat"><div class="log-stat-val">${e.assists}</div><div class="log-stat-lbl">Асс</div></div>` : ''}
          ${e.passes  ? `<div class="log-stat"><div class="log-stat-val">${e.passes}</div><div class="log-stat-lbl">Пасы</div></div>` : ''}
          ${e.passes  ? `<div class="log-stat"><div class="log-stat-val">${passAcc}%</div><div class="log-stat-lbl">Точн.</div></div>` : ''}
          ${e.touches ? `<div class="log-stat"><div class="log-stat-val">${e.touches}</div><div class="log-stat-lbl">Кас.</div></div>` : ''}
          ${e.errors  ? `<div class="log-stat"><div class="log-stat-val" style="color:var(--red)">${e.errors}</div><div class="log-stat-lbl">Ошибки</div></div>` : ''}
          ${e.yellow  ? `<div class="log-stat"><div class="log-stat-val" style="color:var(--warn)">${e.yellow}🟨</div><div class="log-stat-lbl">Жёлтые</div></div>` : ''}
          ${e.red     ? `<div class="log-stat"><div class="log-stat-val" style="color:var(--red)">${e.red}🟥</div><div class="log-stat-lbl">Красные</div></div>` : ''}
        </div>
        ${e.notes ? `<div class="log-notes">${e.notes}</div>` : ''}
      </div>
    `;
  }).join('');
}
