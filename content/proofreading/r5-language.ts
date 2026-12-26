import type { Language, Section, SectionLesson } from "../types";
import type { BranchingTest, QuestionNode } from "../tests";

const oldAlphaHead="Көзді ашқанда шүйде альфа белсенділігі жиі төмендейді, ал көз жыпылықтауы маңдай арналарында айқын баяу артефакт тудыруы мүмкін.";
const newAlphaHead="При открывании глаз затылочная альфа-активность часто ослабевает, а моргание может вызывать заметный медленный артефакт в лобных отведениях.";
const oldAlphaTail=" Монтаж, референс, сергектік, электрод контактісі және ЭОГ салыстыруы маңызды. Бір ғана толқын немесе ритм диагноз қоймайды; стимулмен синхронды артефакт орташалағанда да сақталады.";
const newAlphaTail=" При оценке важны монтаж, референтный электрод, состояние бодрствования, контакт электродов и сравнение с электроокулограммой. Отдельная волна или ритм не устанавливает диагноз; артефакт, синхронный со стимулом, может сохраниться и после усреднения.";

const alphaFeedback:Record<Language,string>={
 RU:"Сравните ритмичную затылочную активность до и после открывания глаз с краткими медленными отклонениями в лобных отведениях во время моргания. Для проверки времени моргания сопоставьте ЭЭГ с электроокулограммой (ЭОГ). Одной амплитуды недостаточно.",
 EN:"Compare rhythmic posterior activity before and after eye opening with brief slow frontal deflections during blinks. Use electrooculography (EOG) to corroborate blink timing. Amplitude alone is not enough.",
 KZ:"Көзді ашқанға дейінгі және кейінгі шүйделік ырғақты белсенділікті жыпылықтаған кездегі маңдай арналарында байқалатын қысқа, баяу ауытқулармен салыстырыңыз. Жыпылықтау уақытын тексеру үшін ЭЭГ-ні электроокулограммамен (ЭОГ) салыстырыңыз. Амплитуданың өзі жеткіліксіз.",
};

const kzMembranePrompts = [
 "Жасушадан тыс K⁺ концентрациясы артқанда, ішкі концентрация өзгермесе, E_K қалай өзгереді?",
 "Әдеттегі аксондық әрекет потенциалының жылдам көтерілу фазасын қандай ток туғызады?",
 "Мембрана ұзақ уақыт −45 мВ мәнінде деполяризацияланғаннан кейін келесі импульстің амплитудасы неге төмендеуі мүмкін?",
 "Пассивті мембрананың уақыт тұрақтысы τ нені сипаттайды?",
 "Мембрананың кедергісі R өзгермей, сыйымдылығы C екі есе артса, τ қалай өзгереді?",
 "Идеал кабельде жергілікті потенциалдың амплитудасы бастапқы мәннің шамамен 37%-ына дейін азаятын қашықтық қалай аталады?",
 "Абсолютті рефрактерлік кезеңде екінші импульс неге пайда болмайды?",
 "Салыстырмалы рефрактерлік кезеңде қозу табалдырығын не жоғарылатуы мүмкін?",
 "Мембрана кернеуін берілген деңгейде ұстап, иондық токты өлшеуге қай әдіс мүмкіндік береді?",
 "Берілген токты енгізгенде токты бекіту әдісі (current clamp) нені тіркейді?",
 "Бірінен кейін бірі аз уақыт аралығында пайда болған қоздырушы постсинапстық потенциалдар неге қосылады?",
 "Фондық K⁺ өткізгіштігі азайғанда әдетте не өзгереді?",
 "Миелинінен айырылған аксон бөлігінің сыйымдылығы артса, импульстің өтуі неге нашарлауы мүмкін?",
 "Басқа жағдайлар бірдей болса, аксон диаметрінің ұлғаюы импульстің өтуін неге жылдамдатады?",
 "Аксондағы Na⁺ арналарын бөгейтін жергілікті анестетик ең алдымен неге әсер етеді?",
 "Импульстер қайталанғанда Na⁺/K⁺-АТФаза не үшін қажет?",
 "Cl⁻ өткізгіштігінің артуы қоздырушы постсинапстық потенциалды неге әлсіретуі мүмкін?",
 "Өлшенген иондық токтың реверсия потенциалы нені білдіреді?",
 "Импульстің 25 және 35 °C-та өтуін салыстырғанда нені тұрақты ұстау керек?",
 "Мембраналық потенциалды бір рет өлшеу ион арнасының түрін анықтауға неге жеткіліксіз?",
] as const;

const practiceHints:readonly (readonly [string,string,string])[]=[
 ["Оцените контекст, внимание и учитывайте, что физиологические показатели неспецифичны.","Consider context and attention, and remember that the physiological measures are not specific to one emotion.","Контекст пен зейінді ескеріңіз: физиологиялық көрсеткіштер бір ғана эмоцияға тән емес."],
 ["Эмоциональная значимость может изменить запоминание, но не гарантирует, что материал запомнится лучше.","Emotional salience can affect recall, but it does not guarantee better recall.","Эмоциялық маңыздылық есте сақтауға әсер етуі мүмкін, бірақ оның жақсаруына кепілдік бермейді."],
 ["Ошибка предсказания равна разности между полученным результатом и ожиданием. Это показатель учебной модели, а не запись активности дофаминовых нейронов.","Prediction error is the observed outcome minus the expected outcome. It is a model variable, not a recording of dopamine neuron activity.","Болжам қатесі алынған нәтиже мен күтілген нәтиженің айырмасына тең. Бұл оқу моделінің шамасы, дофаминдік нейрондар белсенділігінің жазбасы емес."],
];
const oldPracticeStarts=["Оцените контекст, внимание и неспецифичность физиологических показателей.","Эмоциональная значимость может менять запоминание, но не гарантирует улучшения.","Ошибка предсказания = исход − ожидание; это учебная модель, а не запись дофамина."];
const replaceKzRussian = (text:string) => text.replace(oldAlphaHead+oldAlphaTail,newAlphaHead+newAlphaTail).replaceAll(oldAlphaHead,newAlphaHead);
const mapTree=(value:unknown, rewrite:(text:string)=>string):unknown=>{
 if(typeof value==="string")return rewrite(value);
 if(Array.isArray(value))return value.map(x=>mapTree(x,rewrite));
 if(value && typeof value==="object")return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,mapTree(v,rewrite)]));
 return value;
};
const ruM4ExplanationFixes:Record<string,string> = {
 "Ашылған қосымша каналдар жалпы өткізгіштікті арттырады, сондықтан кедергі азаяды.":"Открытие дополнительных каналов повышает суммарную проводимость и тем самым уменьшает входное сопротивление.",
 "E_Cl иондық градиенттерге тәуелді, тұрақты +100 мВ емес.":"E_Cl зависит от градиента концентрации Cl⁻ и не имеет фиксированного значения +100 мВ.",
 "Вольтметр мембраналық кернеуді өлшейді, нейрондар санын емес.":"Вольтметр измеряет мембранное напряжение, а не число нейронов.",
 "Мембранада және оның екі жағында иондар бар; олар электрлік потенциалға әсер етеді.":"Ионы по обе стороны мембраны создают градиенты, влияющие на мембранный потенциал.",
 "Каналдардың ашылуы өткізгіштікті, демек мембрана потенциалын өзгерте алады.":"Открытие каналов меняет проводимость мембраны и может изменить её потенциал.",
};
const ruCaseTitles:Record<string,string> = {
 "m19-joint-position":"Чувство положения сустава",
 "m21-hearing-nerve":"Нарушение передачи слухового сигнала",
 "m22-stress-mouth":"Сухость во рту перед экзаменом",
 "m22-dark-pupil":"Расширение зрачка в темноте",
 "m23-learning-plasticity":"Обучение и память",
};

export function applyR5Language(moduleId:number, section:Section, language:Language, lesson:SectionLesson|undefined, oldKzM4WithRussianPrompts?:BranchingTest):SectionLesson|undefined {
 if(!lesson)return lesson;

 if(moduleId===2 && lesson.kind==="pretest"){
  return {...lesson,questions:lesson.questions.map(q=>{
   const localized=language==="RU"?{...q,prompt:replaceKzRussian(q.prompt),options:q.options.map(o=>({...o,text:replaceKzRussian(o.text)}))}:q;
   // The specific occipital-alpha-versus-blink answer is b in all three versions.
   return q.id==="module-2-pretest"?{...localized,correctAnswer:"b",explanation:alphaFeedback[language],target:{section:"theory",anchor:"eeg-interpretation"}}:localized;
  })};
 }
 if(moduleId===2 && language==="RU" && (lesson.kind==="objectives" || lesson.kind==="theory" || lesson.kind==="tests"))
  return mapTree(lesson,replaceKzRussian) as SectionLesson;

 if(moduleId===4 && lesson.kind==="tests" && language==="EN"){
   const id="module4:main:0";
   const node=lesson.nodes[id] as QuestionNode;
   if(node?.type!=="question")return lesson;
   const prompt="How does E_K change when extracellular K⁺ rises while intracellular K⁺ remains constant?";
   return {...lesson,nodes:{...lesson.nodes,[id]:{...node,prompt}},competencies:{...lesson.competencies,[node.competency]:{...lesson.competencies[node.competency],title:prompt}}};
 }
 if(moduleId===4 && lesson.kind==="tests" && (language==="RU"||language==="KZ") && oldKzM4WithRussianPrompts){
   const localized:BranchingTest={...lesson,nodes:{...lesson.nodes},competencies:{...lesson.competencies}};
   for(let i=0;i<kzMembranePrompts.length;i++){
    const id=`module4:main:${i}`;
    const node=lesson.nodes[id] as QuestionNode|undefined;
    if(node?.type!=="question")continue;
    const prompt=language==="KZ"?kzMembranePrompts[i]:i===0
       ?"Как изменится E_K при повышении внеклеточной концентрации K⁺, если внутриклеточная концентрация не меняется?"
       : (oldKzM4WithRussianPrompts.nodes[id] as QuestionNode).prompt;
    // For Russian prompts 1–19 use the checked Russian wording out of the old KZ slot.
    let explanation=node.explanation;
    if(language==="RU")for(const [oldText,ruText] of Object.entries(ruM4ExplanationFixes))explanation=explanation.replaceAll(oldText,ruText);
    let options=node.options;
    if(language==="KZ" && i===6){
      options=options.map(o=>o.text==="Жасуша K⁺ толық жоғалуы"?{...o,text:"Жасушадағы K⁺ иондарының толық жоғалуы"}:o);
      explanation=explanation.replace("Жасуша K⁺ толық жоғалуы","Жасушадағы K⁺ иондарының толық жоғалуы");
    }
    localized.nodes[id]={...node,prompt,explanation,options};
    localized.competencies[node.competency]={...localized.competencies[node.competency],title:prompt};
   }
   return localized;
 }

 if(moduleId===13 && language==="RU" && lesson.kind==="practice")
  return mapTree(lesson,text=>text==="Пуркинье жасушалары терең ядроларды ГАМҚ арқылы тежейді."?"Клетки Пуркинье тормозят нейроны глубоких ядер мозжечка, выделяя ГАМК.":text) as SectionLesson;

 if(moduleId===16 && lesson.kind==="practice"){
  const index=language==="RU"?0:language==="EN"?1:2;
  return {...lesson,sections:lesson.sections.map(s=>({...s,blocks:s.blocks.map(b=>{
    if(b.type!=="answer")return b;
    const hit=oldPracticeStarts.indexOf(b.items[0]);
    return hit<0?b:{...b,items:[practiceHints[hit][index]]};
  })}))};
 }

 if(language==="RU" && lesson.kind==="cases" && [19,21,22,23].includes(moduleId)){
  return {...lesson,cases:lesson.cases.map(c=>{
   const title=ruCaseTitles[c.id];
   if(!title)return c;
   if(c.id!=="m22-dark-pupil")return {...c,title};
   return {...c,title,situation:"Человек вошёл из ярко освещённой комнаты в тёмную, и его зрачки расширились. Как изменилось соотношение симпатического и парасимпатического влияний?",
     explanation:["При уменьшении освещённости ослабевает парасимпатический тонус сфинктера зрачка. Симпатическое действие на мышцу-расширитель также способствует расширению зрачка. Сводить реакцию только к усилению симпатического влияния неверно."]};
  })};
 }
 return lesson;
}
