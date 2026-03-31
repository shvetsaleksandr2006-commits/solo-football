function renderStats() {
  const el = document.getElementById('stats-content');

  // ── Totals ──
  const totalMatches   = matchLog.length;
  const totalTrainings = trainingLog.length;
  const wins  = matchLog.filter(m => m.result === 'Победа').length;
  const draws = matchLog.filter(m => m.result === 'Ничья').length;
  const losses= matchLog.filter(m => m.result === 'Поражение').length;

  const mGoals   = matchLog.reduce((s,m) => s + m.goals,   0);
  const mAssists = matchLog.reduce((s,m) => s + m.assists, 0);
  const mPasses  = matchLog.reduce((s,m) => s + m.passes,  0);
  const mAccP    = matchLog.reduce((s,m) => s + m.accPasses,0);
  const mErrors  = matchLog.reduce((s,m) => s + m.errors,  0);
  const mYellow  = matchLog.reduce((s,m) => s + m.yellow,  0);
  const mRed     = matchLog.reduce((s,m) => s + m.red,     0);
  const mPassAcc = mPasses > 0 ? Math.round(mAccP / mPasses * 100) : 0;
  const mRatings = matchLog.filter(m => m.rating > 0);
  const mAvgRating = mRatings.length ? (mRatings.reduce((s,m)=>s+m.rating,0)/mRatings.length).toFixed(1) : '—';

  const tGoals   = trainingLog.reduce((s,t) => s + t.goals,   0);
  const tAssists = trainingLog.reduce((s,t) => s + t.assists, 0);
  const tPasses  = trainingLog.reduce((s,t) => s + t.passes,  0);
  const tAccP    = trainingLog.reduce((s,t) => s + t.accPasses,0);
  const tErrors  = trainingLog.reduce((s,t) => s + t.errors,  0);
  const tPassAcc = tPasses > 0 ? Math.round(tAccP / tPasses * 100) : 0;
  const tRatings = trainingLog.filter(t => t.rating > 0);
  const tAvgRating = tRatings.length ? (tRatings.reduce((s,t)=>s+t.rating,0)/tRatings.length).toFixed(1) : '—';

  // Total shots from counter (accumulated via levelProgress)
  const totalHits = Object.values(levelProgress).reduce((s,v) => s+v, 0);

  // Win rate
  const winRate = totalMatches > 0 ? Math.round(wins / totalMatches * 100) : 0;

  // Bar helper
  const maxV = (a, b) => Math.max(a, b, 1);
  function compareBars(label, trVal, mVal) {
    const mx = maxV(trVal, mVal);
    return `
      <div class="compare-row">
        <div class="compare-label">${label}</div>
        <div class="compare-bars">
          <div class="cbar-wrap"><div class="cbar green" style="width:${Math.round(trVal/mx*100)}%"></div></div>
          <div class="cbar-wrap"><div class="cbar blue"  style="width:${Math.round(mVal/mx*100)}%"></div></div>
        </div>
        <div class="compare-vals" style="font-size:11px;color:var(--muted)">${trVal} / ${mVal}</div>
      </div>
    `;
  }

  el.innerHTML = `

    <!-- БЛОК 1: Общее -->
    <div class="section-label">Обзор</div>
    <div class="stats-block">
      <div class="stats-block-title">📊 ОБЩЕЕ</div>
      <div class="stats-grid three">
        <div class="stat-tile"><div class="stat-tile-val">${totalTrainings}</div><div class="stat-tile-lbl">Тренировок</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${totalMatches}</div><div class="stat-tile-lbl">Матчей</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${totalHits}</div><div class="stat-tile-lbl">Попаданий</div></div>
      </div>
    </div>

    <!-- БЛОК 2: Матчи -->
    <div class="stats-block">
      <div class="stats-block-title">⚽ МАТЧИ</div>
      ${totalMatches === 0 ? '<div class="no-data">Матчей ещё нет</div>' : `
      <div class="stats-grid" style="margin-bottom:14px">
        <div class="stat-tile"><div class="stat-tile-val">${mGoals}</div><div class="stat-tile-lbl">Голов</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${mAssists}</div><div class="stat-tile-lbl">Ассистов</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${mPassAcc}%</div><div class="stat-tile-lbl">Точн. пасов</div></div>
        <div class="stat-tile"><div class="stat-tile-val yellow">${mAvgRating}</div><div class="stat-tile-lbl">Ср. оценка</div></div>
      </div>
      <div class="stats-grid three" style="margin-bottom:14px">
        <div class="stat-tile"><div class="stat-tile-val">${wins}</div><div class="stat-tile-lbl">Победы</div></div>
        <div class="stat-tile"><div class="stat-tile-val yellow">${draws}</div><div class="stat-tile-lbl">Ничьи</div></div>
        <div class="stat-tile"><div class="stat-tile-val red">${losses}</div><div class="stat-tile-lbl">Поражения</div></div>
      </div>
      <div class="stat-tile" style="margin-bottom:10px">
        <div class="stat-tile-val">${winRate}%</div>
        <div class="stat-tile-lbl">Процент побед</div>
      </div>
      ${mErrors ? `<div class="stat-tile"><div class="stat-tile-val red">${mErrors}</div><div class="stat-tile-lbl">Ошибок суммарно</div></div>` : ''}
      ${mYellow || mRed ? `
      <div class="stats-grid" style="margin-top:10px">
        ${mYellow ? `<div class="stat-tile"><div class="stat-tile-val yellow">${mYellow} 🟨</div><div class="stat-tile-lbl">Жёлтые</div></div>` : ''}
        ${mRed    ? `<div class="stat-tile"><div class="stat-tile-val red">${mRed} 🟥</div><div class="stat-tile-lbl">Красные</div></div>` : ''}
      </div>` : ''}
      `}
    </div>

    <!-- БЛОК 3: Тренировки -->
    <div class="stats-block">
      <div class="stats-block-title">🏋️ ТРЕНИРОВКИ</div>
      ${totalTrainings === 0 ? '<div class="no-data">Тренировок ещё нет</div>' : `
      <div class="stats-grid">
        <div class="stat-tile"><div class="stat-tile-val">${tGoals}</div><div class="stat-tile-lbl">Голов</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${tAssists}</div><div class="stat-tile-lbl">Ассистов</div></div>
        <div class="stat-tile"><div class="stat-tile-val">${tPassAcc}%</div><div class="stat-tile-lbl">Точн. пасов</div></div>
        <div class="stat-tile"><div class="stat-tile-val yellow">${tAvgRating}</div><div class="stat-tile-lbl">Ср. оценка</div></div>
      </div>
      `}
    </div>

    <!-- БЛОК 4: Сравнение тренировки vs матчи -->
    <div class="stats-block">
      <div class="stats-block-title">📈 ТРЕНИРОВКИ vs МАТЧИ</div>
      ${(totalTrainings === 0 && totalMatches === 0) ? '<div class="no-data">Пока нет данных для сравнения</div>' : `
      <div style="display:flex;gap:16px;font-size:10px;font-weight:800;margin-bottom:12px">
        <span style="color:var(--g)">■ Тренировки</span>
        <span style="color:var(--blue)">■ Матчи</span>
      </div>
      ${compareBars('Голы',      tGoals,   mGoals)}
      ${compareBars('Ассисты',   tAssists, mAssists)}
      ${compareBars('Пасы',      tPasses,  mPasses)}
      ${compareBars('Точн.%',    tPassAcc, mPassAcc)}
      ${compareBars('Ошибки',    tErrors,  mErrors)}
      `}
    </div>

    <!-- БЛОК 5: Прогресс уровней -->
    <div class="stats-block">
      <div class="stats-block-title">🎯 ПРОГРЕСС УРОВНЕЙ</div>
      ${ROUNDS.map(round => {
        const bars = LEVELS.map(lvl => {
          const prog = getLevelProgress(lvl.id, round.id);
          const done = isLevelCompleted(lvl.id, round.id);
          const pct  = lvl.goal > 0 ? Math.min(100, Math.round(prog/lvl.goal*100)) : (done?100:0);
          return `
            <div class="compare-row">
              <div class="compare-label" style="font-size:10px">УР${lvl.id}</div>
              <div class="compare-bars">
                <div class="cbar-wrap"><div class="cbar ${done?'green':'green'}" style="width:${pct}%"></div></div>
              </div>
              <div class="compare-vals">${pct}%</div>
            </div>
          `;
        }).join('');
        return `
          <div style="margin-bottom:14px">
            <div style="font-size:10px;font-weight:800;color:var(--muted);letter-spacing:1px;margin-bottom:8px">${round.label} · ${round.dist}</div>
            ${bars}
          </div>
        `;
      }).join('')}
    </div>

  `;
}
