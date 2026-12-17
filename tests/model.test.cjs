const {test} = require('node:test');
const assert = require('node:assert/strict');
const {shadow,schedule,dialogue} = require('../src/model.js');

test('Shadow: examples and slider bounds',()=>{
  for (const [angle,meters] of [[20,'2.75'],[30,'1.73'],[45,'1.00'],[60,'0.58'],[80,'0.18']])
    assert.equal(shadow(angle,1).toFixed(2),meters);
  for(const a of [-1,0,19,81,90,20.5,NaN,Infinity])assert.throws(()=>shadow(a,1),RangeError);
  for(const h of [-1,0,1.5,3,NaN])assert.throws(()=>shadow(45,h),RangeError);
});
test('Shadow: every step decreases the length; doubling the height doubles it',()=>{
  for (let i=20;i<=80;i++) {
    assert.equal(shadow(i,2),2*shadow(i,1));
    if(i<80)assert.ok(shadow(i,1)>shadow(i+1,1));
  }
});
test('Schedule: baseline, delay alone, equal paths, and swapped lengths',()=>{
  assert.equal(schedule(0,0,false).delivery,5);
  assert.equal(schedule(1,0,false).delivery,5);
  assert.equal(schedule(0,1,false).delivery,6);
  assert.equal(schedule(2,0,false).critical,'AB');
  assert.equal(schedule(3,0,false).critical,'A');
  assert.equal(schedule(0,0,true).critical,'A');
  assert.equal(schedule(4,4,true).delivery,9);
});
test('Schedule: every allowed combination has a valid dependency join',()=>{
  for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(const swapped of [false,true]){
    const s=schedule(a,b,swapped);
    assert.equal(s.endA,s.durationA+a);assert.equal(s.endB,s.durationB+b);
    assert.equal(Math.min(s.slackA,s.slackB),0);assert.ok(s.slackA>=0&&s.slackB>=0);
    assert.equal(s.delivery,s.join+1);
    assert.equal(s.critical,s.slackA===s.slackB?'AB':s.slackA<s.slackB?'A':'B');
  }
  for(const delay of [-1,5,0.5,NaN,Infinity]) {
    assert.throws(()=>schedule(delay,0,false),RangeError);
    assert.throws(()=>schedule(0,delay,true),RangeError);
  }
});
test('Dialogue: distinct contexts, complete prompts, bilingual text and response tracks',()=>{
  assert.deepEqual(dialogue.map(c=>c.track),['hotel','station']);
  for(const c of dialogue)for(const k of ['intro','introZh','answer','answerZh','role','label'])
    assert.ok(typeof c[k]==='string' && c[k].length>=2);
});
