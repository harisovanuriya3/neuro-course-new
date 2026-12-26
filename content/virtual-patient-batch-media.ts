import type { Language } from "./course";

type Kind="comparison"|"sequence";
type Local={label:string;note:string;rows:readonly string[]};
type Media={moduleId:number;stageId:string;file:string;kind:Kind;values?:readonly number[];max?:number;unit?:string;copy:Record<Language,Local>};
export const batchPatientMedia: Record<string,Media> = {
 "reaching-without-hand-vision": {moduleId:11,stageId:"vp-11-reaching-without-hand-vision-online",file:"m11-reaching-review",kind:"comparison",values:[6,4,2],max:6,unit:"cm",copy:{
  RU:{label:"Как зрительная обратная связь меняет точность",note:"Учебные данные: ошибка конечного положения, см. Меньшее значение означает более точное движение.",rows:["Без курсора","Предварительный показ","Курсор виден в движении"]},
  EN:{label:"How visual feedback affects accuracy",note:"Simulated endpoint errors, in centimeters. Lower values indicate more accurate reaching.",rows:["No cursor","Preview only","Cursor visible during movement"]},
  KZ:{label:"Көру кері байланысы дәлдікке қалай әсер етеді?",note:"Оқу деректері: соңғы қалыптың қатесі, сантиметрмен. Мән аз болған сайын қозғалыс дәлірек.",rows:["Меңзерсіз","Алдын ала көрсету","Қозғалыс кезінде меңзер көрінеді"]},
 }},
 "evaporation-bottleneck-batch":{moduleId:15,stageId:"vp-15-evaporation-bottleneck-batch-evaporation",file:"m15-evaporation-review",kind:"comparison",values:[8,3],max:10,unit:"g/min",copy:{
  RU:{label:"Выделение пота одинаково, испарение различается",note:"Учебные числа. Шкала до 10 г/мин отражает общее потоотделение; столбцы показывают только испарившуюся часть.",rows:["Сухой воздух","Влажный воздух"]},
  EN:{label:"Same sweat production, different evaporation",note:"Simulated values. A scale of 10 g/min represents total secretion; the bars show only what evaporated.",rows:["Dry air","Humid air"]},
  KZ:{label:"Тер бірдей бөлінеді, бірақ булану әртүрлі",note:"Оқу мәндері. 10 г/мин шкаласы бөлінген тердің жалпы мөлшерін, жолақтар тек буланған бөлігін көрсетеді.",rows:["Құрғақ ауа","Ылғалды ауа"]},
 }},
 "fear-two-inputs-published-r1":{moduleId:17,stageId:"vp-17-fear-two-inputs-published-r1-dissociation",file:"m17-two-inputs-review",kind:"sequence",copy:{
  RU:{label:"Один участник, два источника сигналов",note:"Схема сопоставляет два наблюдения из разных исследований. Она не показывает анатомический путь.",rows:["Внешние стимулы: слабая реакция страха","Внутренний сигнал: возникла паника"]},
  EN:{label:"One participant, two sources of signals",note:"A comparison of two observations across separate studies, not an anatomical pathway.",rows:["External stimuli: little fear","Internal signal: panic occurred"]},
  KZ:{label:"Бір қатысушы, сигналдың екі көзі",note:"Екі зерттеудегі бақылаулар салыстырылады. Бұл анатомиялық жол картасы емес.",rows:["Сыртқы әсерлер: қорқыныш әлсіз","Ішкі сигнал: үрей пайда болды"]},
 }},
 "blindsight-route-published":{moduleId:20,stageId:"vp-20-blindsight-route-published-corridor",file:"m20-blindsight-review",kind:"sequence",copy:{
  RU:{label:"Два задания дали разные результаты",note:"Условная схема пробы, не исходная траектория эксперимента. Она не определяет путь сигнала.",rows:["В исходных пробах зрительные стимулы надёжно не обнаруживались","В описанном проходе препятствия обойдены без столкновений"]},
  EN:{label:"Two tasks gave different results",note:"Illustrative diagram, not the recorded trajectory. It cannot identify the signal pathway.",rows:["Visual targets were not reliably detected in baseline tests","Obstacles avoided without collision in the reported trial"]},
  KZ:{label:"Екі тапсырманың нәтижесі әртүрлі",note:"Шартты сызба, жазылған траектория емес. Ол сигналдың жолын анықтамайды.",rows:["Бастапқы сынамаларда көру нысандары сенімді анықталмады","Сипатталған сынамада кедергілерге соғылмай өтті"]},
 }},
 "wrist-emg-motion-check":{moduleId:2,stageId:"vp-2-wrist-emg-motion-check-cable",file:"m02-emg-control-review",kind:"sequence",copy:{
  RU:{label:"Контроль движения кабеля",note:"Учебная схема: похожий выброс не доказывает, что весь сигнал является помехой.",rows:["Кисть движется: появляется широкий выброс","Движется только кабель: похожий выброс повторяется"]},
  EN:{label:"Lead-movement control",note:"A simulated comparison. A similar deflection does not prove that the entire signal is artifact.",rows:["Wrist moves: a broad deflection appears","Only the lead moves: a similar deflection recurs"]},
  KZ:{label:"Сым қозғалысын бақылау",note:"Оқу сызбасы. Ұқсас ауытқу бүкіл сигнал артефакт екенін дәлелдемейді.",rows:["Білезік қозғалады: кең ауытқу пайда болады","Тек сым қозғалады: ұқсас ауытқу қайталанады"]},
 }},
 "caudate-hemichorea-published":{moduleId:12,stageId:"vp-12-caudate-hemichorea-published-laterality",file:"m12-caudate-review",kind:"sequence",copy:{
  RU:{label:"Очаг слева, движения справа",note:"Сопоставление двух наблюдений из статьи, а не доказательство конкретного пути сигнала.",rows:["МРТ: острый очаг в левом хвостатом ядре","Осмотр: непроизвольные движения справа"]},
  EN:{label:"Lesion on the left, movements on the right",note:"Two observations from the publication, not proof of a particular signaling pathway.",rows:["MRI: acute lesion in the left caudate","Examination: right-sided involuntary movements"]},
  KZ:{label:"Ошақ сол жақта, қимылдар оң жақта",note:"Мақаладағы екі бақылау салыстырылған. Бұл нақты сигнал жолын дәлелдемейді.",rows:["МРТ: сол жақтағы құйрықты ядрода жедел ошақ","Тексеру: оң жақтағы еріксіз қимылдар"]},
 }},
 "face-identity-published-r1":{moduleId:18,stageId:"vp-18-face-identity-published-r1-dissociation",file:"m18-face-identity-review",kind:"sequence",copy:{
  RU:{label:"Узнавание лиц и отдельных предметов",note:"Результаты относятся только к заданиям, описанным в статье.",rows:["Определение личности по лицу нарушено","Различение отдельных экземпляров предметов в проверенных задачах сохранено"]},
  EN:{label:"Recognition of faces versus individual objects",note:"These observations apply only to the tasks reported in the article.",rows:["Facial identity recognition was impaired","Individual object recognition was preserved in the tasks used"]},
  KZ:{label:"Бет-әлпетті және жеке заттарды тану",note:"Нәтижелер мақалада сипатталған тапсырмаларға ғана қатысты.",rows:["Адамды бет-әлпетінен тану қиындаған","Тексерілген тапсырмаларда жеке заттарды тану сақталған"]},
 }},
 "cursor-aftereffect-batch":{moduleId:25,stageId:"vp-25-cursor-aftereffect-batch-aftereffect",file:"m25-cursor-adaptation-review",kind:"sequence",copy:{
  RU:{label:"Поворот убран, отклонение осталось",note:"Условные углы. Плюс означает поворот по часовой стрелке, минус — против.",rows:["Поворот курсора +30°, рука −30°, курсор попадает в цель","Без поворота и без видимого курсора: рука −12° при намерении двигаться прямо"]},
  EN:{label:"Rotation removed, deviation remains",note:"Simulated angles. Positive means clockwise and negative means counterclockwise.",rows:["Cursor rotation +30°, hand direction −30°, cursor hits the target","Rotation removed and cursor hidden: hand direction −12° despite aiming straight"]},
  KZ:{label:"Бұрылу өшірілді, ауытқу сақталды",note:"Оқу бұрыштары. Оң мән сағат тілімен, теріс мән сағат тіліне қарсы бұрылуды білдіреді.",rows:["Меңзер +30°, қол −30°, меңзер нысанаға жетеді","Бұрылу өшіріліп, меңзер жасырылғанда: тура көздесе де, қол −12° ауытқиды"]},
 }},
};
