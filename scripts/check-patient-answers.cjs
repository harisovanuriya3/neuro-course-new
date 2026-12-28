const assert = require('node:assert/strict');
const { load } = require('./check-tests.cjs');
const { patientAnswerTextStatus: status } = load('lib/patientAnswerText.ts');
const { emptyUnifiedPatient, commitUnifiedStage, advanceUnifiedStage, restoreUnifiedPatient, retryUnifiedStage } = load('lib/unifiedPatientState.ts');
const { listVirtualPatientCases, getVirtualPatientScenario } = load('content/virtual-patients.ts');

for (const input of ['', '   ', '   \u200B\u200D', '12 345', '!!! ???', '🤷🤷🤷', 'аааааааааааа', 'абабабаб абабабаб', 'йцукен фывапр', 'qwerty asdfgh', 'asdfghjklasdfghjkl', 'әәәәә әәәәә', 'қққққ өөөөө', 'test test', 'да нет', 'жоқ жоқ', 'привет ответ', 'lorem ipsum', 'K⁺ Na⁺', 'Na⁺ qwerty', 'ЭЭГ фффффффф']) {
  assert.notEqual(status(input), 'ready', input);
}
for (const input of ['Артефакт', 'Artifact', 'Артефакт?']) assert.equal(status(input), 'too-short', input);
for (const input of ['Сила есть', 'Нет ОАЭ', 'ОАЭ нет', 'МРТ без очага', 'Қол ұйиды', 'Күш сақталды', 'Sensor fault', 'No EMG', 'MRI showed no lesion', 'Vitamin B12 deficiency', 'K⁺ rises', 'K⁺ выше', 'K⁺ артты', 'Нет ЭЭГ', 'Ca²⁺ enters', 'Cl⁻ өтеді']) {
  assert.equal(status(input), 'ready', input);
}
for (const input of ['Пальцы?', 'Түнде?', 'Fingers?', 'Қай саусақ?', 'When at night?']) assert.equal(status(input, 'question'), 'ready', input);
assert.notEqual(status('asdfghjkl', 'question'), 'ready');
assert.notEqual(status('фффффф', 'question'), 'ready');
assert.notEqual(status('!', 'question'), 'ready');

const valid = {RU:'Сила есть', EN:'Sensor fault', KZ:'Қол ұйиды'};
const junk = {RU:'фффффффффффф фывапр', EN:'qwerty asdfgh', KZ:'қққққққққққққ өөөөө'};
let passages=0, tested=0, rejected=0, acceptedWrong=0;
for(const language of Object.keys(valid)) for(let moduleId=1;moduleId<=25;moduleId++)
  for(const {id} of listVirtualPatientCases(moduleId,language)) {
    const scenario=getVirtualPatientScenario(moduleId,language,id);
    assert.equal(scenario.stages.length,6);
    for(let pick=0;pick<3;pick++){
      let state=emptyUnifiedPatient();
      for(let i=0;i<6;i++){
        assert.equal(state.current,i);assert.equal(state.committed[i],false);
        assert.equal(advanceUnifiedStage(state),state);
        const notes=[...state.notes],selected=[...state.selected]; selected[i]=pick;notes[i]=junk[language];
        const unusable={...state,notes,selected};
        assert.equal(commitUnifiedStage(unusable),unusable); rejected++;
        const textOnly={...state,notes:notes.map((x,j)=>j===i?valid[language]:x)};
        assert.equal(commitUnifiedStage(textOnly),textOnly);
        state=commitUnifiedStage({...unusable,notes:textOnly.notes}); tested++;
        if(pick!==scenario.stages[i].correctOption)acceptedWrong++;
        assert.equal(state.committed[i],true);
        // Short phrases accepted by the new form survive a refresh.
        assert.deepEqual(restoreUnifiedPatient(JSON.stringify(state)),state);
        const retried=retryUnifiedStage(state);
        assert.equal(retried.current,i);assert.equal(retried.committed[i],false);
        assert.equal(advanceUnifiedStage(retried),retried);
        state=advanceUnifiedStage(state);
      }
      assert.equal(state.current,5);
      assert.ok(state.committed.every(Boolean));
      passages++;
    }
  }
assert.equal(tested,rejected);
assert.equal(acceptedWrong,tested*2/3);
assert.equal(tested,passages*6);
// A submitted legacy attempt is preserved instead of resetting the learner's history.
const previous={...emptyUnifiedPatient(),current:1,unlocked:1,selected:[1,null,null,null,null,null],notes:["фффффффффффффф","","","","",""],committed:[true,false,false,false,false,false]};
assert.deepEqual(restoreUnifiedPatient(JSON.stringify(previous)),previous);
console.log(`Virtual patient input: ${passages} localized paths, ${rejected} malformed answers rejected, ${acceptedWrong} wrong choices with written reasons still advance. Previous submissions preserved.`);
