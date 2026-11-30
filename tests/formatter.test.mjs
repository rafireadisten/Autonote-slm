import test from 'node:test';import assert from 'node:assert/strict';import {formatNote,formatDate} from '../engine/formatter.mjs';
test('date conversion',()=>assert.equal(formatDate('2026-11-30'),'11/30/26'));
test('invalid date',()=>assert.throws(()=>formatDate('2026-02-30')));
test('missing findings not fabricated',()=>assert.match(formatNote({synthetic:true}),/Physical exam\nNot documented/));
test('requires synthetic flag',()=>assert.throws(()=>formatNote({})));
test('plain text and assessment',()=>{const s=formatNote({synthetic:true,assessment:['- Hypertension I10'],pe:'NAD'});assert.match(s,/Hypertension I10/);assert.match(s,/Physical exam\nnad/);assert.doesNotMatch(s,/\n- /);});
