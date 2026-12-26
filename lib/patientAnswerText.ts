// This is a form check, not a dictionary, a diagnostic score or AI text grading.
export type PatientTextKind = "explanation" | "question";
export type PatientTextStatus = "empty" | "too-short" | "placeholder" | "ready";
const fillers = new Set(["да","нет","ага","ок","окей","тест","пример","ответ","проба","привет","проверка","yes","no","ok","okay","test","answer","hello","blah","dummy","lorem","ipsum","иә","жоқ","жарайды","сынақ","мысал","жауап"]);
const keys = ["qwertyuiop","asdfghjkl","zxcvbnm","йцукенгшщзхъ","фывапролджэ","ячсмитьбю","әіңғүұқөһ","абвгдежзийклмнопрстуфхцчшщъыьэюя","abcdefghijklmnopqrstuvwxyz"];
const negations = new Set(["нет","без","не","no","not","without","жоқ","емес"]);
const vowel = /[aeiouyäëïöüéèêáóúаәеёиіоөұүуыэюя]/iu;

function obviousFiller(word: string): boolean {
  const glyphs = [...word];
  if (fillers.has(word) || new Set(glyphs).size < 2) return true;
  if (glyphs.length >= 4 && keys.some(k=>k.includes(word)||[...k].reverse().join("").includes(word))) return true;
  for(let size=1;size<=4;size++){
    if(glyphs.length>=3*size && glyphs.length%size===0 &&
        glyphs.every((letter,index)=>letter===glyphs[index%size])) return true;
  }
  return false;
}

export function patientAnswerTextStatus(input: string, kind: PatientTextKind="explanation"): PatientTextStatus {
  const text=input.normalize("NFKC").replace(/[\u200B-\u200D\u2060\uFEFF]/g,"").trim();
  if (!text) return "empty";
  const words=(text.toLowerCase().match(/[\p{L}][\p{L}\p{M}]*(?:[-’'][\p{L}][\p{L}\p{M}]*)*/gu) ?? []);
  const relevant=words.filter(word=>[...word].length>=2&&!obviousFiller(word));
  const plausible=relevant.some(word=>[...word].length>=3 && new Set(word).size>=3 && vowel.test(word));
  if(!plausible) return "placeholder";
  if(kind==="question") return "ready";
  if(words.length<2) return "too-short";
  if(new Set(relevant).size<2 && !words.some(word=>negations.has(word))) return "placeholder";
  return "ready";
}

export const patientAnswerTextCopy = {
  RU:{
    explanation:"Напишите причину выбора несколькими словами. Балл зависит от выбранного варианта, не от текста.",
    empty:"Сначала объясните свой выбор.",
    short:"Одного слова мало. Добавьте причину выбора.",
    placeholder:"Замените набор символов или короткую отписку объяснением.",
    question:"Введите вопрос словами или выберите готовый вопрос ниже.",
    next:"Разбор открыт. Нажмите «Дальше», чтобы перейти к следующему этапу.",
  },
  EN:{
    explanation:"Explain why you chose it in a few words. The score is based on the selected option, not on the text.",
    empty:"Explain your choice first.",
    short:"One word is not enough. Add the reason for your choice.",
    placeholder:"Replace the symbols or filler with an explanation.",
    question:"Write a question using words, or choose one below.",
    next:"Feedback is open. Select Continue for the next stage.",
  },
  KZ:{
    explanation:"Нұсқаны неліктен таңдағаныңызды бірнеше сөзбен жазыңыз. Балл мәтінге емес, таңдалған нұсқаға байланысты.",
    empty:"Алдымен таңдауыңызды түсіндіріңіз.",
    short:"Бір сөз жеткіліксіз. Таңдау себебін қосыңыз.",
    placeholder:"Кездейсоқ таңбалардың орнына таңдауыңызды түсіндіріңіз.",
    question:"Сұрақты сөзбен жазыңыз немесе төмендегі дайын сұрақты таңдаңыз.",
    next:"Талдау ашылды. Келесі кезеңге өту үшін «Әрі қарай» түймесін басыңыз.",
  },
} as const;
