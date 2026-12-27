import assert from 'node:assert';
process.env.SITE_CODE = 'test';
const { medaille, gemiddelde, countGold, checkQuizAnswer } = await import('../app.js');

let failed = 0;
function check(name, actual, expected) {
  if (String(actual) === String(expected)) console.log('OK   ' + name);
  else { console.log('FOUT ' + name + ' (verwacht ' + expected + ', kreeg ' + actual + ')'); failed++; }
}

check('medaille 35 goud', medaille(35), 'goud');
check('medaille 30 zilver', medaille(30), 'zilver');
check('medaille 25 brons', medaille(25), 'brons');
check('gemiddelde /10', gemiddelde([
  {r1:14,r2:17},{r1:7,r2:12},{r1:18,r2:16},{r1:10,r2:10},{r1:12,r2:13},
  {r1:6,r2:3},{r1:16,r2:18},{r1:9,r2:15},{r1:17,r2:18},{r1:18,r2:0}
]), 24.9);
check('countGold telt goud', countGold([
  {r1:20,r2:15}, {r1:10,r2:10}, {r1:20,r2:15}
]), 2);

if (failed === 0) console.log('Alle tests zijn geslaagd.');
else process.exit(1);

check('quiz antwoord correct', checkQuizAnswer(4, 4), true);



