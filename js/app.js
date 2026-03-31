// ── NAVIGATION ───────────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.page === pageId);
  });
  document.getElementById('page-' + pageId).classList.add('active');

  // Render page content
  switch (pageId) {
    case 'levels':   renderLevels();   break;
    case 'drills':   renderDrills();   break;
    case 'counter':  renderCounter();  break;
    case 'training': renderTraining(); break;
    case 'match':    renderMatch();    break;
    case 'stats':    renderStats();    break;
  }
}

// ── TAB CLICK HANDLERS ────────────────────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.onclick = () => showPage(tab.dataset.page);
});

// ── STREAK (days with any activity) ──────────────────────────
function updateStreak() {
  const allDates = [
    ...trainingLog.map(t => t.date),
    ...matchLog.map(m => m.date),
  ].sort().reverse();

  if (!allDates.length) {
    document.getElementById('headerStreak').textContent = '';
    return;
  }

  let streak = 0;
  let check  = new Date();
  check.setHours(0,0,0,0);
  const dateSet = new Set(allDates);

  for (let i = 0; i < 365; i++) {
    const ds = check.toISOString().split('T')[0];
    if (dateSet.has(ds)) {
      streak++;
      check.setDate(check.getDate() - 1);
    } else {
      break;
    }
  }

  const el = document.getElementById('headerStreak');
  el.textContent = streak > 0 ? `🔥 ${streak} день` : '';
}

// ── INIT ─────────────────────────────────────────────────────
updateStreak();
showPage('levels');
