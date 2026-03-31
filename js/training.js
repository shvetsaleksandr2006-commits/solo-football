function saveTraining() {
  const date      = document.getElementById('tr-date').value;
  const type      = document.getElementById('tr-type').value;
  const goals     = parseInt(document.getElementById('tr-goals').value)     || 0;
  const assists   = parseInt(document.getElementById('tr-assists').value)   || 0;
  const passes    = parseInt(document.getElementById('tr-passes').value)    || 0;
  const accPasses = parseInt(document.getElementById('tr-acc-passes').value)|| 0;
  const touches   = parseInt(document.getElementById('tr-touches').value)   || 0;
  const errors    = parseInt(document.getElementById('tr-errors').value)    || 0;
  const rating    = parseFloat(document.getElementById('tr-rating').value)  || 0;
  const notes     = document.getElementById('tr-notes').value.trim();

  if (!date) { alert('Укажи дату'); return; }

  trainingLog.unshift({ id:Date.now(), date, type, goals, assists, passes, accPasses, touches, errors, rating, notes });
  saveState();

  ['tr-goals','tr-assists','tr-passes','tr-acc-passes','tr-touches','tr-errors','tr-rating','tr-notes']
    .forEach(id => document.getElementById(id).value = '');

  renderTrainingList();
}

function renderTraining() {
  document.getElementById('tr-date').value = todayStr();
  renderTrainingList();
}

function renderTrainingList() {
  const list = document.getElementById('training-list');
  if (!trainingLog.length) {
    list.innerHTML = '<div class="no-data">Тренировок ещё нет</div>';
    return;
  }
  list.innerHTML = trainingLog.map(e => {
    const {day, mon} = formatDate(e.date);
    const passAcc = e.passes > 0 ? Math.round(e.accPasses / e.passes * 100) : 0;
    return `
      <div class="log-item">
        <div class="log-item-header">
          <div class="log-item-date">${day}<span>${mon}</span></div>
          <div class="log-item-type">${e.type}</div>
          <div class="log-item-rating">${e.rating > 0 ? e.rating.toFixed(1) : '—'}</div>
        </div>
        <div class="log-stats-row">
          ${e.goals   ? `<div class="log-stat"><div class="log-stat-val">${e.goals}</div><div class="log-stat-lbl">Голы</div></div>` : ''}
          ${e.assists ? `<div class="log-stat"><div class="log-stat-val">${e.assists}</div><div class="log-stat-lbl">Асс</div></div>` : ''}
          ${e.passes  ? `<div class="log-stat"><div class="log-stat-val">${e.passes}</div><div class="log-stat-lbl">Пасы</div></div>` : ''}
          ${e.passes  ? `<div class="log-stat"><div class="log-stat-val">${passAcc}%</div><div class="log-stat-lbl">Точн.</div></div>` : ''}
          ${e.touches ? `<div class="log-stat"><div class="log-stat-val">${e.touches}</div><div class="log-stat-lbl">Кас.</div></div>` : ''}
          ${e.errors  ? `<div class="log-stat"><div class="log-stat-val" style="color:var(--red)">${e.errors}</div><div class="log-stat-lbl">Ошибки</div></div>` : ''}
        </div>
        ${e.notes ? `<div class="log-notes">${e.notes}</div>` : ''}
      </div>
    `;
  }).join('');
}
