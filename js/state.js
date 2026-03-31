// ── STATE ────────────────────────────────────────────────────
let currentRound  = 1;
let counterLevel  = 1;
let counter       = { shots:0, hits:0, history:[] };
let levelProgress = {};
let drillProgress = {};   // { drillId: { subLevels:{id:bool}, log:[{date,val,unit}] } }
let trainingLog   = [];
let matchLog      = [];

// ── LOAD / SAVE ───────────────────────────────────────────────
function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem('sfv2') || '{}');
    currentRound  = s.currentRound  || 1;
    counterLevel  = s.counterLevel  || 1;
    counter       = s.counter       || { shots:0, hits:0, history:[] };
    levelProgress = s.levelProgress || {};
    drillProgress = s.drillProgress || {};
    trainingLog   = s.trainingLog   || [];
    matchLog      = s.matchLog      || [];
  } catch(e) { console.warn('loadState error', e); }
}

function saveState() {
  localStorage.setItem('sfv2', JSON.stringify({
    currentRound, counterLevel, counter,
    levelProgress, drillProgress, trainingLog, matchLog
  }));
}

// ── HELPERS ───────────────────────────────────────────────────
function levelKey(lvlId, roundId) { return `r${roundId}_l${lvlId}`; }

function getLevelProgress(lvlId, roundId) {
  return levelProgress[levelKey(lvlId, roundId)] || 0;
}

function isLevelCompleted(lvlId, roundId) {
  const lvl = [...LEVELS, ...BONUS].find(l => l.id === lvlId);
  if (!lvl || lvl.goal === 0) return getLevelProgress(lvlId, roundId) > 0;
  return getLevelProgress(lvlId, roundId) >= lvl.goal;
}

function isLevelUnlocked(lvlId, roundId) {
  const ids = LEVELS.map(l => l.id);
  const idx = ids.indexOf(lvlId);
  if (idx <= 0) return true;
  return isLevelCompleted(ids[idx - 1], roundId);
}

function getDrillState(drillId) {
  if (!drillProgress[drillId]) drillProgress[drillId] = { subLevels:{}, log:[] };
  return drillProgress[drillId];
}

function isSubLevelDone(drillId, subId) {
  return !!(drillProgress[drillId]?.subLevels?.[subId]);
}

function toggleSubLevel(drillId, subId) {
  const d = getDrillState(drillId);
  d.subLevels[subId] = !d.subLevels[subId];
  saveState();
}

function logDrillSet(drillId, value, unit) {
  const d = getDrillState(drillId);
  d.log.unshift({ date: todayStr(), value, unit });
  if (d.log.length > 20) d.log = d.log.slice(0, 20);
  saveState();
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return {
    day: d.getDate(),
    mon: d.toLocaleString('ru', { month:'short' }).toUpperCase()
  };
}

loadState();
