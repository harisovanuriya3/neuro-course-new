import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m24R37Id = "awake-before-moving";
const meta = {
  "title": [
    "Первые секунды утра",
    "The First Seconds of Morning",
    "Таңның алғашқы секундтары"
  ],
  "opening": [
    "Вымышленная пациентка, 26 лет, несколько раз за два месяца просыпалась, узнавала спальню, но ненадолго не могла пошевелиться. Между эпизодами движения обычные.",
    "A fictional 26-year-old patient has woken several times over two months, recognized her bedroom, and briefly been unable to move. Movement is normal between episodes.",
    "Ойдан шығарылған 26 жастағы пациент екі айда бірнеше рет оянып, жатын бөлмесін таныған, бірақ қысқа уақыт қимылдай алмаған. Эпизодтар арасында қимылы әдеттегідей."
  ],
  "summary": [
    "При переходе из REM к бодрствованию осознание обстановки и восстановление мышечного тонуса могут не совпасть во времени. Один эпизод не определяет причину или более широкий диагноз.",
    "During the REM-to-wake transition, awareness of surroundings and recovery of muscle tone can be out of sync. One captured episode does not establish a cause or a broader diagnosis.",
    "REM ұйқысынан сергектікке өткенде айналаны аңғару мен бұлшықет тонусының қалпына келуі бір мезгілде болмауы мүмкін. Бір жазылған эпизод себепті не кеңірек диагнозды анықтамайды."
  ],
  "profile": [
    "Карточка вымышленного пациента",
    "Fictional patient chart",
    "Ойдан шығарылған пациент картасы"
  ],
  "adaptation": [
    "Статья обосновывает принцип; её записи, числа и процедуры не воспроизведены.",
    "The study supports the principle; its recordings, numbers and procedures are not reproduced.",
    "Мақала принципті негіздейді; оның жазбалары, сандары және әдісі қайталанбайды."
  ],
  "hint": [
    "Сопоставьте численные результаты и контроль.",
    "Compare the numbers and their control.",
    "Сандар мен бақылауды салыстырыңыз."
  ],
  "citation": "Takeuchi et al. (1992), Isolated sleep paralysis elicited by sleep interruption",
  "href": "https://pubmed.ncbi.nlm.nih.gov/1621022/"
} as const;
const rows = [
  {
    "key": "report",
    "correct": 1,
    "title": [
      "Рассказ после сна",
      "The account after sleep",
      "Ұйқыдан кейінгі әңгіме"
    ],
    "situation": [
      "Пациентка слышала будильник и узнала окно.",
      "She heard the alarm and recognized the window.",
      "Пациент оятқышты естіп, терезені таныған."
    ],
    "newData": [
      "Её первой трудностью была невозможность пошевелить руками и ногами; затем движение вернулось.",
      "Her immediate difficulty was moving her arms and legs; movement then returned.",
      "Алдымен қол-аяғын қимылдата алмаған; кейін қозғалыс қайтқан."
    ],
    "task": [
      "Как разделить два наблюдения?",
      "How should the two observations be separated?",
      "Екі бақылауды қалай ажыратамыз?"
    ],
    "mechanism": [
      "Отчёт об осознании обстановки и способность к произвольному движению относятся к разным функциям.",
      "Reported awareness of surroundings and voluntary movement are separate functions.",
      "Айналаны аңғару туралы хабар мен ерікті қозғалыс — бөлек қызметтер."
    ],
    "options": [
      [
        "1",
        [
          "Всё время не было осознания",
          "Awareness was absent throughout",
          "Аңғару бүкіл уақытта болмаған"
        ],
        [
          "Пациентка помнит детали спальни.",
          "She recalls details of the bedroom.",
          "Пациент бөлме бөлшектерін есіне түсіреді."
        ],
        [
          "Рассказ не согласуется с полным отсутствием осознания.",
          "The account does not fit complete unawareness.",
          "Әңгіме толық аңғармауға сай емес."
        ]
      ],
      [
        "2",
        [
          "Осознание вернулось до движений",
          "Awareness returned before movement",
          "Аңғару қимылдан бұрын қайтқан"
        ],
        [
          "В рассказе сохранена последовательность событий.",
          "The account preserves the order of events.",
          "Әңгімеде оқиғалардың реті сақталған."
        ],
        [
          "Именно временной разрыв требует физиологического объяснения.",
          "The timing gap is what needs explaining.",
          "Физиологиялық түсінік қажет ететіні — уақыт айырмасы."
        ]
      ],
      [
        "3",
        [
          "Позднее осталась слабость одной стороны",
          "One-sided weakness persisted later",
          "Кейін бір жақ әлсіздігі сақталған"
        ],
        [
          "Между эпизодами обычные движения восстановились.",
          "Normal movement returned between spells.",
          "Эпизодтар арасында әдеттегі қозғалыс қайтты."
        ],
        [
          "Стойкий односторонний дефицит в карте не описан.",
          "No persistent unilateral deficit is described.",
          "Тұрақты біржақты бұзылыс картада жоқ."
        ]
      ]
    ]
  },
  {
    "key": "timing",
    "correct": 2,
    "title": [
      "Обстоятельства",
      "Circumstances",
      "Жағдайлар"
    ],
    "situation": [
      "Эпизоды отделены в дневнике от обычных дневных занятий.",
      "The diary distinguishes the spells from routine daytime activity.",
      "Күнделік эпизодтарды әдеттегі күндізгі әрекеттен бөледі."
    ],
    "newData": [
      "Все описаны при пробуждении; при смехе или внезапной эмоции днём слабости не было.",
      "All were reported at awakening; no daytime weakness with laughter or sudden emotion was reported.",
      "Барлығы оянғанда болған; күндіз күлгенде не кенет эмоцияда әлсіздік айтылмаған."
    ],
    "task": [
      "Что меньше соответствует известным эпизодам?",
      "What fits the documented episodes less well?",
      "Белгілі эпизодтарға не нашар сәйкес?"
    ],
    "mechanism": [
      "При катаплексии мышечный тонус может падать во время бодрствования, часто при эмоции; здесь описана граница сна.",
      "In cataplexy, tone can fall during wakefulness, often with emotion; these spells occur at a sleep boundary.",
      "Катаплексияда тонус сергектік кезінде, жиі эмоциямен төмендейді; мұнда ұйқы шекарасы сипатталған."
    ],
    "options": [
      [
        "1",
        [
          "Событие на границе сна",
          "A sleep-boundary event",
          "Ұйқы шекарасындағы оқиға"
        ],
        [
          "Отметки пробуждения повторяются.",
          "Awakening is noted repeatedly.",
          "Ояну белгісі қайталанады."
        ],
        [
          "Это согласуется с данными.",
          "That matches the record.",
          "Бұл дерекке сай."
        ]
      ],
      [
        "2",
        [
          "Короткая невозможность двигаться",
          "Brief inability to move",
          "Қысқа қимылдай алмау"
        ],
        [
          "В дневнике длительных нарушений нет.",
          "The diary shows no prolonged deficits.",
          "Күнделікте ұзақ бұзылыс жоқ."
        ],
        [
          "Жалоба именно временная.",
          "The complaint is transient.",
          "Шағым өткінші."
        ]
      ],
      [
        "3",
        [
          "Дневная эмоционально вызванная слабость",
          "Daytime emotion-triggered weakness",
          "Эмоциядан болатын күндізгі әлсіздік"
        ],
        [
          "Такого события в дневнике нет.",
          "No such event appears in the diary.",
          "Күнделікте ондай оқиға жоқ."
        ],
        [
          "Это ослабляет один вариант, но не исключает всякое расстройство сна.",
          "That weakens one account without ruling out all sleep disorders.",
          "Бұл бір нұсқаны әлсіретеді, бірақ барлық ұйқы бұзылысын жоққа шығармайды."
        ]
      ]
    ]
  },
  {
    "key": "window",
    "correct": 0,
    "title": [
      "Две дорожки сна",
      "Two sleep traces",
      "Ұйқының екі ізі"
    ],
    "situation": [
      "Из архива доступен один эпизод с записью сна и свидетельством пациентки после него.",
      "The archive contains one episode with a sleep tracing and the patient's report afterward.",
      "Архивте ұйқы ізі мен одан кейінгі пациент әңгімесі бар бір эпизод тұр."
    ],
    "newData": [
      "После REM рисунок ЭЭГ стал похож на бодрствование. Низкий тонус подбородка сохранялся ещё 18 с; пациентка узнала этот эпизод.",
      "After REM, EEG became wake-like. Low chin tone persisted another 18 s; the patient recognized the episode.",
      "REM-нен кейін ЭЭГ сергектікке ұқсады. Иек тонусы тағы 18 с төмен болды; пациент осы эпизодты таныған."
    ],
    "task": [
      "Как истолковать разницу во времени?",
      "How should the timing difference be interpreted?",
      "Уақыт айырмасы қалай түсіндіріледі?"
    ],
    "mechanism": [
      "Тоническое торможение мышц, характерное для REM, может пережить появление признаков бодрствования.",
      "Tonic muscle inhibition characteristic of REM can outlast emerging signs of wakefulness.",
      "REM-ге тән бұлшықеттің тонустық тежелуі сергектік белгілері шыққаннан кейін созылуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Признаки бодрствования опередили возврат тонуса",
          "Wake-like signs preceded the return of tone",
          "Сергектік белгілері тонус қайтудан бұрын шыққан"
        ],
        [
          "Интервал между отметками составляет 18 с.",
          "There are 18 s between the markers.",
          "Белгілер арасы 18 с."
        ],
        [
          "Запись поддерживает несовпадение компонентов перехода.",
          "The tracing supports asynchronous transition components.",
          "Із ауысу құрамдастарының бір мезгілде болмағанын қолдайды."
        ]
      ],
      [
        "2",
        [
          "Тонус вернулся первым",
          "Muscle tone returned first",
          "Тонус бірінші қайтқан"
        ],
        [
          "На дорожке тонус позже рисунка ЭЭГ.",
          "Tone returns after the EEG change.",
          "Тонус ЭЭГ өзгерісінен кейін қайтқан."
        ],
        [
          "Обратный порядок не соответствует записи.",
          "The reversed order does not fit.",
          "Кері рет жазбаға сай емес."
        ]
      ],
      [
        "3",
        [
          "Обе дорожки измеряют одно и то же",
          "Both traces measure the same thing",
          "Екі із бір нәрсені өлшейді"
        ],
        [
          "Одна дорожка показывает ЭЭГ, другая мышечную активность.",
          "One trace is EEG; the other is muscle activity.",
          "Бір із ЭЭГ, екіншісі бұлшықет белсенділігі."
        ],
        [
          "Разные показатели могут меняться в разное время.",
          "Different measures can change at different times.",
          "Әртүрлі көрсеткіштер әр уақытта өзгере алады."
        ]
      ]
    ]
  },
  {
    "key": "n3",
    "correct": 1,
    "title": [
      "Другой вариант пробуждения",
      "Another kind of arousal",
      "Оянудың басқа түрі"
    ],
    "situation": [
      "Врач сопоставляет жалобу с неполным пробуждением из глубокого сна.",
      "The clinician considers incomplete arousal from deep sleep.",
      "Дәрігер белгіні терең ұйқыдан толық оянбаумен салыстырады."
    ],
    "newData": [
      "В данном окошке предшествовал REM, а после эпизода пациентка ориентирована и помнит комнату.",
      "REM preceded this window; afterward she was oriented and recalled the room.",
      "Бұл терезенің алдында REM болған; кейін пациент бағдарын біліп, бөлмені есіне алған."
    ],
    "task": [
      "Что ослабляет объяснение через спутанное пробуждение из N3?",
      "What weakens an N3 confusional arousal account?",
      "N3-тен сананың шатасуымен ояну жорамалын не әлсіретеді?"
    ],
    "mechanism": [
      "Фаза до события и качество ориентации после дают независимые подсказки, но один эпизод не классифицирует все остальные.",
      "The preceding stage and subsequent orientation provide separate clues, but one episode cannot classify all others.",
      "Алдыңғы фаза мен кейінгі бағдар бөлек белгі береді, бірақ бір эпизод қалғандарының бәрін жіктемейді."
    ],
    "options": [
      [
        "1",
        [
          "Любой эпизод утром обязательно возникает из N3",
          "Any morning episode must arise from N3",
          "Таңдағы әр эпизод міндетті түрде N3-тен шығады"
        ],
        [
          "Перед записанным эпизодом отмечен REM.",
          "REM was recorded before the captured spell.",
          "Жазылған эпизод алдында REM белгіленген."
        ],
        [
          "Время суток не заменяет фазу на записи.",
          "Time of day is not a substitute for the recorded stage.",
          "Тәулік уақыты жазбадағы фазаны алмастырмайды."
        ]
      ],
      [
        "2",
        [
          "Предшествующий REM и сохранённая ориентация",
          "Preceding REM and preserved orientation",
          "Алдыңғы REM және сақталған бағдар"
        ],
        [
          "В карте нет спутанности после записанного события.",
          "Post-event confusion is not documented.",
          "Жазылған оқиғадан кейін сананың шатасуы көрсетілмеген."
        ],
        [
          "Оба наблюдения хуже согласуются с этой альтернативой.",
          "Both observations fit that alternative less well.",
          "Екі бақылау да бұл баламаға нашар сәйкес."
        ]
      ],
      [
        "3",
        [
          "Низкий подбородочный тонус доказывает глубокий N3",
          "Low chin tone proves deep N3",
          "Төмен иек тонусы терең N3-ті дәлелдейді"
        ],
        [
          "ЭЭГ и тонус представлены отдельными дорожками.",
          "EEG and tone appear on separate traces.",
          "ЭЭГ мен тонус бөлек ізде көрсетілген."
        ],
        [
          "По одному тонусу фазу не устанавливают.",
          "Tone alone does not establish sleep stage.",
          "Фаза тек тонуспен анықталмайды."
        ]
      ]
    ]
  },
  {
    "key": "daytime",
    "correct": 2,
    "title": [
      "Между утрами",
      "Between mornings",
      "Таңғы эпизодтар арасында"
    ],
    "situation": [
      "Пациентка продолжает работу без описанных непроизвольных засыпаний.",
      "She continues working without reported unintended daytime sleep.",
      "Пациент күндіз еріксіз ұйықтап қалуды айтпай, жұмысын жалғастырады."
    ],
    "newData": [
      "Подробной оценки дневной сонливости в этом архиве нет.",
      "The chart has no detailed assessment of daytime sleepiness.",
      "Бұл архивте күндізгі ұйқышылдық толық бағаланбаған."
    ],
    "task": [
      "Что сказать о более широком расстройстве сна?",
      "What can be said about a broader sleep disorder?",
      "Кеңірек ұйқы бұзылысы туралы не айтуға болады?"
    ],
    "mechanism": [
      "Один REM-связанный симптом не устанавливает нарколепсию; отсутствие отдельных жалоб также не исключает её автоматически.",
      "One REM-associated symptom does not establish narcolepsy; missing individual symptoms do not automatically rule it out.",
      "REM-мен байланысты бір белгі нарколепсияны дәлелдемейді; кей шағымның болмауы да оны автоматты түрде жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Нарколепсия доказана",
          "Narcolepsy is established",
          "Нарколепсия дәлелденген"
        ],
        [
          "Записан один тип ночного явления.",
          "Only one type of nocturnal event was captured.",
          "Түнгі құбылыстың бір түрі ғана жазылған."
        ],
        [
          "Одного признака недостаточно для синдромного вывода.",
          "One feature is not sufficient to establish a syndrome.",
          "Синдромды анықтауға бір белгі жеткіліксіз."
        ]
      ],
      [
        "2",
        [
          "Любое расстройство сна исключено",
          "Any sleep disorder is ruled out",
          "Кез келген ұйқы бұзылысы жоққа шығарылды"
        ],
        [
          "Оценка дневных проявлений неполна.",
          "Assessment of daytime symptoms is incomplete.",
          "Күндізгі көріністер толық бағаланбаған."
        ],
        [
          "Отсутствие записи не равно отрицательному результату.",
          "A missing assessment is not a negative result.",
          "Бағалаудың жоқтығы теріс нәтиже емес."
        ]
      ],
      [
        "3",
        [
          "Наблюдение описывает эпизод, а общий диагноз остаётся открытым",
          "The record characterizes the episode, not a broader diagnosis",
          "Жазба эпизодты сипаттайды, жалпы диагноз ашық қалады"
        ],
        [
          "Итог не выходит за рамки досье.",
          "The conclusion stays within the available case record.",
          "Қорытынды бар карта шегінде қалады."
        ],
        [
          "Один феномен возможно наблюдать в разных контекстах.",
          "The same phenomenon can occur in different contexts.",
          "Бір құбылыс әртүрлі жағдайда байқалуы мүмкін."
        ]
      ]
    ]
  },
  {
    "key": "summary",
    "correct": 0,
    "title": [
      "Формулировка для карты",
      "Wording for the chart",
      "Картаға тұжырым"
    ],
    "situation": [
      "Дома эпизоды похожи по рассказу, но на записи есть только один.",
      "Home episodes sound similar, but only one was recorded.",
      "Үйдегі эпизодтар әңгіме бойынша ұқсас, бірақ біреуі ғана жазылған."
    ],
    "newData": [
      "У зафиксированного события различаются время изменения ЭЭГ и возвращения тонуса.",
      "The captured event shows different times for EEG change and tone recovery.",
      "Жазылған оқиғада ЭЭГ өзгерісі мен тонус қайтуының уақыты әртүрлі."
    ],
    "task": [
      "Какая формулировка не преувеличивает данные?",
      "Which wording avoids overstating the evidence?",
      "Қай тұжырым деректі асыра айтпайды?"
    ],
    "mechanism": [
      "Механизм временного несовпадения поддержан для записанного эпизода; остальные похожи по описанию, но не измерены.",
      "The timing mismatch is supported for the recorded spell; the others sound similar but were not measured.",
      "Уақыт сәйкессіздігі жазылған эпизодта қолдау тапқан; қалғандары сипаттамада ұқсас, бірақ өлшенбеген."
    ],
    "options": [
      [
        "1",
        [
          "Записанный эпизод совместим с сохранением REM-атонии при пробуждении",
          "The recorded spell fits persisting REM atonia on awakening",
          "Жазылған эпизод оянғанда REM атониясының сақталуына сәйкес"
        ],
        [
          "Вывод привязан к обеим дорожкам одной записи.",
          "The statement refers to both traces of one record.",
          "Тұжырым бір жазбаның екі ізіне сүйенеді."
        ],
        [
          "Это поддерживает механизм эпизода, не доказывая его для всех случаев.",
          "It supports an episode mechanism without proving it for every episode.",
          "Бұл бір эпизод механизмін қолдайды, бәріне дәлел болмайды."
        ]
      ],
      [
        "2",
        [
          "Каждый домашний эпизод длился ровно 18 с",
          "Every home episode lasted exactly 18 s",
          "Үйдегі әр эпизод дәл 18 с созылды"
        ],
        [
          "Другие эпизоды не были записаны.",
          "Other episodes were not recorded.",
          "Басқа эпизодтар жазылмаған."
        ],
        [
          "Измеренный интервал нельзя переносить на все события.",
          "One measured interval cannot be assigned to all events.",
          "Бір өлшенген аралық барлық оқиғаға қолданылмайды."
        ]
      ],
      [
        "3",
        [
          "ЭЭГ точно отметила момент осознания",
          "EEG precisely timestamped awareness",
          "ЭЭГ аңғару сәтін дәл белгіледі"
        ],
        [
          "Осознание известно из рассказа, не из самой дорожки.",
          "Awareness comes from the report, not the trace itself.",
          "Аңғару ізден емес, әңгімеден белгілі."
        ],
        [
          "Признак бодрствования не равен прямому измерению осознания.",
          "A wake-like sign does not directly measure awareness.",
          "Сергектік белгісі аңғаруды тікелей өлшемейді."
        ]
      ]
    ]
  }
] as const;

export function m24R37(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m24R37Id,moduleId:24,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-24-"+m24R37Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
