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
};
