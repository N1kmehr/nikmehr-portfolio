import test from 'node:test';
import assert from 'node:assert/strict';
import { MemoryGame } from '../engine.js';
test('sequence grows by one and preserves earlier steps',()=>{
  const values=[.1,.9,.3]; const game=new MemoryGame(()=>values.shift());
  assert.deepEqual(game.start(),[0]); assert.equal(game.submit(0).status,'complete');
  assert.deepEqual(game.addRound(),[0,3]); assert.equal(game.submit(0).status,'correct');
  assert.equal(game.submit(3).status,'complete'); assert.equal(game.completed,2);
  assert.deepEqual(game.addRound(),[0,3,1]);
});
test('wrong input ends round without counting it, and later inputs are ignored',()=>{
  const game=new MemoryGame(()=>.5);game.start();
  assert.deepEqual(game.submit(0),{status:'wrong',expected:2,completed:0});
  assert.equal(game.submit(2).status,'ignored');assert.equal(game.completed,0);
  assert.throws(()=>game.addRound(),Error);
});
test('replay rewinds input without adding a pad; restarting resets progress',()=>{
  const game=new MemoryGame(()=>0);game.start();game.submit(0);game.addRound();game.submit(0);
  game.rewind();assert.equal(game.position,0);assert.equal(game.sequence.length,2);
  assert.equal(game.submit(0).status,'correct');assert.equal(game.submit(0).status,'complete');
  game.start();assert.equal(game.completed,0);assert.equal(game.position,0);assert.equal(game.sequence.length,1);
});
test('invalid inputs do not change game state and active rounds cannot be skipped',()=>{
  const game=new MemoryGame(()=>.99);game.start();
  assert.throws(()=>game.submit(4),RangeError);assert.throws(()=>game.submit(-1),RangeError);
  assert.equal(game.position,0);assert.throws(()=>game.addRound(),Error);
});
