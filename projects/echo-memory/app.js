import { MemoryGame } from './engine.js';
const $ = id => document.getElementById(id), pads = [...document.querySelectorAll('[data-pad]')];
const game = new MemoryGame();
let phase = 'idle', token = 0, sound = false, audio, best = 0;
try { const stored = Number(localStorage.getItem('echo-best-v1')); best = Number.isFinite(stored) ? Math.max(0, Math.floor(stored)) : 0; } catch {}
$('best').textContent = best;
const names = ['circle','triangle','diamond','square'];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function controls() { pads.forEach(pad => pad.disabled = phase !== 'input'); $('replay').disabled = phase !== 'input'; }
function progress() {
  $('sequence-progress').replaceChildren();
  for (let i = 0; i < game.sequence.length; i++) { const dot = document.createElement('span'); dot.className = i < game.position ? 'done' : ''; $('sequence-progress').append(dot); }
}
function tone(pad) {
  if (!sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    osc.type = 'sine'; osc.frequency.value = [261.63,329.63,392,523.25][pad];
    gain.gain.setValueAtTime(0,now); gain.gain.linearRampToValueAtTime(.12,now+.02); gain.gain.exponentialRampToValueAtTime(.001,now+.29);
    osc.connect(gain); gain.connect(audio.destination); osc.start(now); osc.stop(now+.3);
  } catch { sound = false; $('sound').textContent = 'Sound unavailable'; $('sound').setAttribute('aria-pressed','false'); }
}
function light(pad, duration = 260) {
  pads[pad].classList.add('lit'); tone(pad);
  setTimeout(() => pads[pad].classList.remove('lit'), duration);
}
async function playSequence() {
  const thisToken = ++token;
  phase = 'playback'; controls(); pads.forEach(p=>p.classList.remove('lit'));
  game.rewind(); progress();
  $('round').textContent = game.sequence.length;
  $('status').textContent = 'Watch the pattern.'; $('progress').textContent = `${game.sequence.length} ${game.sequence.length === 1 ? 'pad' : 'pads'} to remember`;
  await sleep(550);
  for (const pad of game.sequence) {
    if (thisToken !== token) return;
    light(pad,350); await sleep(600);
  }
  if (thisToken !== token) return;
  phase = 'input'; controls();
  $('status').textContent = 'Your turn.'; $('progress').textContent = `0 of ${game.sequence.length} played`;
}
function updateBest() {
  if (game.completed > best) { best = game.completed; $('best').textContent = best; try { localStorage.setItem('echo-best-v1',String(best)); } catch {} }
}
async function playPad(pad) {
  if (phase !== 'input') return;
  light(pad); const result = game.submit(pad); progress();
  $('progress').textContent = `${game.position} of ${game.sequence.length} played`;
  if (result.status === 'wrong') {
    phase = 'gameover'; controls(); updateBest(); document.querySelector('.game-card').classList.add('mistake');
    $('status').textContent = 'That one got away.';
    $('progress').textContent = `Expected the ${names[result.expected]}. ${game.completed} ${game.completed === 1 ? 'round' : 'rounds'} completed.`;
    $('start').textContent = 'Try again';
  } else if (result.status === 'complete') {
    phase = 'between'; controls(); updateBest(); $('completed').textContent = game.completed;
    $('status').textContent = 'You got it. Add one more.'; $('progress').textContent = `Round ${game.completed} complete`;
    const thisToken = token; await sleep(850);
    if (thisToken !== token) return;
    game.addRound(); playSequence();
  }
}
$('start').addEventListener('click', () => {
  token++; game.start(); $('completed').textContent = '0'; $('start').textContent = 'New game';
  document.querySelector('.game-card').classList.remove('mistake'); playSequence();
});
$('replay').addEventListener('click', () => { if (phase === 'input') playSequence(); });
pads.forEach(pad => pad.addEventListener('click', () => playPad(Number(pad.dataset.pad))));
document.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || ['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)) return;
  const pad = { a: 0, s: 1, d: 2, f: 3 }[e.key.toLowerCase()];
  if (pad !== undefined) { e.preventDefault(); playPad(pad); }
});
$('sound').addEventListener('click', () => {
  sound = !sound; $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed',String(sound));
  if (sound) tone(0);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (phase === 'playback' || phase === 'between')) {
    token++; pads.forEach(p=>p.classList.remove('lit')); phase = 'paused'; controls();
  } else if (!document.hidden && phase === 'paused') {
    if (!game.active) game.addRound();
    playSequence();
  }
});
