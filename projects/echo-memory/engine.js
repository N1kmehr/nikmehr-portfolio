/** Deterministic when supplied a seeded random function; independent of the UI. */
export class MemoryGame {
  constructor(random = Math.random) { this.random = random; this.sequence = []; this.position = 0; this.completed = 0; this.active = false; }
  start() { this.sequence = []; this.completed = 0; return this.addRound(); }
  addRound() {
    if (this.sequence.length && (this.active || this.completed !== this.sequence.length)) throw new Error('Finish the current round before advancing.');
    this.sequence.push(Math.min(3, Math.floor(this.random() * 4)));
    this.position = 0; this.active = true;
    return [...this.sequence];
  }
  submit(pad) {
    if (!Number.isInteger(pad) || pad < 0 || pad > 3) throw new RangeError('Pad must be 0, 1, 2 or 3.');
    if (!this.active) return { status: 'ignored' };
    if (pad !== this.sequence[this.position]) { this.active = false; return { status: 'wrong', expected: this.sequence[this.position], completed: this.completed }; }
    this.position++;
    if (this.position === this.sequence.length) { this.active = false; this.completed++; return { status: 'complete', completed: this.completed }; }
    return { status: 'correct', position: this.position };
  }
  rewind() { if (this.active) this.position = 0; }
}
