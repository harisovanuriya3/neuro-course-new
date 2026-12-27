import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m17R36Id = "listening-and-feeling-r36";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Когда звук вызывает чувство",
    "When sound evokes a feeling",
    "Дыбыс сезім туғызғанда"
  ],
  "intro": [
    "Пациентка с фокальными приступами, сохранявшимися на фоне лечения, проходила клиническое обследование. Во время мониторинга отдельно записали её ответы на звуки и электрическую активность.",
    "A patient with focal seizures persisting despite treatment underwent clinical assessment. The monitoring session included separate records of her responses to sound and of brain activity.",
    "Емге қарамастан ошақты ұстамалары сақталған пациент клиникалық тексеруден өтті. Мониторинг кезінде дыбысқа берген жауаптары мен мидың электр белсенділігі бөлек тіркелді."
  ],
  "summary": [
    "Эмоциональная категория, предпочтение, мощность сигнала и сопряжённость областей — разные показатели; корреляция не доказывает причину чувства.",
    "Emotion labels, preference, signal power and coupling are distinct readouts; correlation does not prove what caused a feeling.",
    "Эмоция санаты, ұнату, сигнал қуаты және аймақтар байланысы — бөлек көрсеткіштер; корреляция сезімнің себебін дәлелдемейді."
  ],
  "facts": [
    [
      "У пациентки во время предоперационного обследования уже были записи глубинной ЭЭГ из слуховой коры и миндалевидной области обоих полушарий.",
      "During presurgical assessment, recordings were available from depth EEG in auditory cortex and amygdala regions in both hemispheres.",
      "Операция алдындағы тексеруде екі жартышардың есту қыртысы мен бадамша дене аймағынан терең ЭЭГ жазбалары алынған."
    ],
    [
      "Категории совпали с опубликованной сравнительной группой для 37 из 40 фрагментов. Фрагменты, отмеченные как гневные, пациентке не нравились.",
      "Her categories matched the published reference for 37 of 40 excerpts. She disliked those she rated as angry.",
      "40 үзіндінің 37-сінде пациент атаған санат жарияланған салыстыру тобымен сәйкес болды. Ашу сезімін білдіреді деп бағалаған үзінділерді ұнатпаған."
    ],
    [
      "Прирост гамма-активности в слуховой коре был выше слева; изменение гамма-активности с эмоциональной категорией наблюдали справа.",
      "The increase in auditory cortical gamma activity was larger on the left; modulation by emotion category was observed on the right.",
      "Есту қыртысындағы гамма белсенділіктің өсуі сол жақта жоғарырақ болды; эмоция санатына байланысты гамма өзгерісі оң жақта байқалған."
    ],
    [
      "При пассивном прослушивании чистых тонов авторы находили связи между областями внутри полушарий и между ними. Музыку пациентка слушала внимательно.",
      "During passive tone listening, the authors found within- and between-hemisphere coupling. Music was heard under an attentive condition.",
      "Тондарды енжар тыңдағанда авторлар бір жартышар ішіндегі және екі жартышар арасындағы байланысты анықтады. Пациент музыканы зейін қойып тыңдаған."
    ],
    [
      "При фрагментах, воспринимавшихся как радостные, грустные или спокойные, связи слуховой коры и миндалевидной области были выражены справа; для неприятных гневных фрагментов сопряжённость ослабевала более широко.",
      "For excerpts rated happy, sad or peaceful, auditory–amygdala coupling was right-sided; coupling weakened more widely during disliked angry excerpts.",
      "Қуанышты, мұңды не тыныш деп қабылданған үзінділерде есту қыртысы мен бадамша дене аймағының байланысы оң жақта айқын болды; ұнамсыз ашулы үзінділерде байланыс кеңірек әлсіреді."
    ],
    [
      "В исследовании сопоставлены записи одной пациентки; сила статистической связи не является прямым измерением передачи по одному нервному пути.",
      "The study compared records from one patient; statistical coupling strength does not directly measure signal transmission along a single pathway.",
      "Зерттеу бір пациенттің жазбаларын салыстырды; статистикалық байланыс күші бір жүйке жолымен сигнал өткізуді тікелей өлшемейді."
    ]
  ],
  "steps": [
    [
      "record",
      [
        "Откуда данные?",
        "Where do the data come from?",
        "Деректер қайдан алынды?"
      ],
      0,
      [
        "Что эта запись позволяет сопоставить?",
        "What can these recordings compare?",
        "Бұл жазбалар нені салыстыруға мүмкіндік береді?"
      ],
      [
        "Одновременные записи позволяют оценить локальную активность и статистическую связь, но охватывают лишь установленные контакты.",
        "Simultaneous records permit comparison of local activity and statistical association but only at sampled sites.",
        "Бір мезгілдегі жазбалар жергілікті белсенділік пен статистикалық байланысты салыстырады, бірақ тек тіркелген аймақтарды қамтиды."
      ],
      0,
      [
        [
          "sites",
          [
            "Динамику сигнала в нескольких участках",
            "Signal dynamics at sampled sites",
            "Бірнеше тіркелген нүктедегі сигнал динамикасы"
          ],
          0,
          [
            "Можно сравнивать стороны и области без претензии на полную карту.",
            "Regions and sides can be compared without claiming a whole-brain map.",
            "Бүкіл ми картасы деуге болмайды, бірақ аймақтар мен жақтарды салыстыруға болады."
          ]
        ],
        [
          "scan",
          [
            "Активность каждой области мозга",
            "Activity in every brain region",
            "Мидың әр аймағындағы белсенділік"
          ],
          [
            "Записи получены из конкретных зон.",
            "Only specific regions were sampled.",
            "Нақты аймақтар ғана тіркелді."
          ],
          [
            "Локальные сигналы не покрывают весь мозг.",
            "Local signals do not cover the entire brain.",
            "Жергілікті сигнал бүкіл миды қамтымайды."
          ]
        ],
        [
          "experience",
          [
            "Непосредственно чувство без самоотчёта",
            "The feeling directly without self-report",
            "Өзіндік есепсіз сезімнің өзін тікелей өлшеу"
          ],
          [
            "ЭЭГ регистрирует электрическую активность.",
            "EEG records electrical activity.",
            "ЭЭГ электр белсенділігін тіркейді."
          ],
          [
            "Оценка переживания требует иного показателя.",
            "The subjective experience is a separate measure.",
            "Субъективті сезім бөлек көрсеткіш."
          ]
        ]
      ]
    ],
    [
      "ratings",
      [
        "Категория и предпочтение",
        "Category and preference",
        "Санат пен ұнату"
      ],
      1,
      [
        "Что разграничивают эти два ответа?",
        "What do the two answers distinguish?",
        "Екі жауап нені ажыратады?"
      ],
      [
        "Узнать эмоциональную окраску и оценить её приятность — не одна задача.",
        "Identifying emotional character and rating pleasantness are different tasks.",
        "Эмоциялық реңкті тану мен оның ұнамдылығын бағалау — екі бөлек міндет."
      ],
      2,
      [
        [
          "equal",
          [
            "Совпадение означает, что всё понравилось",
            "Agreement means she liked everything",
            "Сәйкестік бәрін ұнатқанын білдіреді"
          ],
          [
            "Некоторые совпадающие по категории фрагменты ей не нравились.",
            "Some categorized excerpts were disliked.",
            "Санаты анықталған кей үзінділерді ұнатпаған."
          ],
          [
            "Высокое согласие категорий не задаёт высокий рейтинг приятности.",
            "High category agreement does not imply high liking.",
            "Санаттың сәйкес келуі жоғары ұнамдылықты білдірмейді."
          ]
        ],
        [
          "incapable",
          [
            "Неприятное невозможно классифицировать",
            "Unpleasant excerpts cannot be classified",
            "Ұнамсыз үзіндінің санатын анықтау мүмкін емес"
          ],
          [
            "Гневные фрагменты получили словесную категорию.",
            "Angry excerpts still received an emotion label.",
            "Ашулы үзінділерде де эмоция санаты берілген."
          ],
          [
            "Отрицательное предпочтение не означает отсутствие распознавания.",
            "Dislike does not imply failed classification.",
            "Ұнатпау санатты тани алмауды білдірмейді."
          ]
        ],
        [
          "separate",
          [
            "Категория и личная оценка отдельны",
            "Category and liking are distinct",
            "Санат пен ұнату бөлек"
          ],
          1,
          [
            "Разные ответы нельзя подставлять друг вместо друга.",
            "The responses cannot substitute for each other.",
            "Екі жауап бірін-бірі алмастырмайды."
          ]
        ]
      ]
    ],
    [
      "power",
      [
        "Сила и избирательность",
        "Strength and selectivity",
        "Күш пен таңдамалылық"
      ],
      2,
      [
        "Почему левая и правая находки совместимы?",
        "Why can the left and right findings coexist?",
        "Сол және оң жақтағы нәтижелер неге үйлеседі?"
      ],
      [
        "Общий прирост мощности и различие между условиями — разные характеристики.",
        "Overall power increase and differences between conditions are separate properties.",
        "Қуаттың жалпы өсуі мен жағдайларға қарай айырмашылық — бөлек қасиеттер."
      ],
      1,
      [
        [
          "larger",
          [
            "Больший общий ответ обязательно более избирателен",
            "The larger overall response must be more selective",
            "Жалпы жауабы күштірек болса, міндетті түрде таңдамалырақ"
          ],
          [
            "Больший прирост был слева, а модуляцию нашли справа.",
            "Overall increase was larger on the left, modulation on the right.",
            "Жалпы өсім сол жақта жоғары, модуляция оң жақта болған."
          ],
          [
            "Масштаб не определяет чувствительность к условию.",
            "Magnitude does not determine sensitivity to condition.",
            "Шама жағдайға сезімталдықты анықтамайды."
          ]
        ],
        [
          "two",
          [
            "Сравниваются разные параметры",
            "Different properties are being compared",
            "Әртүрлі көрсеткіштер салыстырылған"
          ],
          2,
          [
            "Сторона большего ответа не обязана совпадать со стороной различий.",
            "The side with the larger response need not show the condition effect.",
            "Жауабы күштірек жақта жағдай айырмасы міндетті түрде бола бермейді."
          ]
        ],
        [
          "silent",
          [
            "Одно полушарие не отвечало вообще",
            "One hemisphere did not respond at all",
            "Бір жартышар мүлде жауап бермеген"
          ],
          [
            "Сравнивались ответы с обеих сторон.",
            "Responses were compared on both sides.",
            "Екі жақтың да жауаптары салыстырылған."
          ],
          [
            "Отсутствие указанной модуляции не означает нулевой ответ.",
            "Lack of reported modulation is not absence of response.",
            "Көрсетілген модуляцияның жоқтығы жауап болмады деген сөз емес."
          ]
        ]
      ]
    ],
    [
      "controls",
      [
        "Чистые тоны в сравнении",
        "Tones as a comparator",
        "Салыстырудағы таза тондар"
      ],
      3,
      [
        "Что ограничивает интерпретацию сравнения?",
        "What limits the contrast?",
        "Салыстыруды түсіндіруді не шектейді?"
      ],
      [
        "Менялись и сложность звука, и условие внимания, не только эмоциональная окраска.",
        "Sound complexity and attention also differed, not just emotional character.",
        "Эмоциялық реңк қана емес, дыбыс күрделілігі мен зейін жағдайы да өзгерген."
      ],
      2,
      [
        [
          "isolated",
          [
            "Менялась только эмоция",
            "Only emotion varied",
            "Тек эмоция өзгерген"
          ],
          [
            "Пассивное и внимательное слушание различаются.",
            "Passive and attentive listening differ.",
            "Енжар тыңдау мен зейін қойып тыңдау бөлек."
          ],
          [
            "Роль внимания не выделена из этого контраста.",
            "Attention was not isolated by this contrast.",
            "Бұл салыстыру зейіннің үлесін дараламайды."
          ]
        ],
        [
          "none",
          [
            "Для тонов связи не обнаружили",
            "There was no coupling during tones",
            "Тондарды тыңдағанда байланыс табылмаған"
          ],
          [
            "Связи при тонах были зарегистрированы.",
            "Coupling was reported for tones.",
            "Тондар кезінде байланыс тіркелген."
          ],
          [
            "Нейтральный стимул тоже может сопровождаться сопряжённостью.",
            "A neutral stimulus can also be accompanied by coupling.",
            "Бейтарап стимул да қатар жүретін байланыс бере алады."
          ]
        ],
        [
          "confounded",
          [
            "Условия различались несколькими признаками",
            "The conditions differed in several ways",
            "Жағдайлар бірнеше белгі бойынша әртүрлі"
          ],
          3,
          [
            "Чистый эффект одной переменной не установлен.",
            "A single-variable effect was not established.",
            "Бір айнымалының жеке әсері анықталмаған."
          ]
        ]
      ]
    ],
    [
      "coupling",
      [
        "Сила связи",
        "Coupling strength",
        "Байланыс күші"
      ],
      4,
      [
        "Что означает ослабление сопряжённости?",
        "What does reduced coupling mean?",
        "Байланыстың әлсіреуі нені білдіреді?"
      ],
      [
        "Меньшая статистическая согласованность не равна исчезновению активности областей.",
        "Weaker statistical coupling is not loss of activity in those regions.",
        "Статистикалық үйлесімнің әлсіреуі аймақ белсенділігінің жоғалуымен тең емес."
      ],
      0,
      [
        [
          "association",
          [
            "Сигналы менялись менее согласованно",
            "The signals fluctuated less together",
            "Сигналдар азырақ үйлесіп өзгерген"
          ],
          4,
          [
            "Показатель относится к межрегиональной связи, а не к тишине каждого участка.",
            "The measure concerns interregional association, not silence in each region.",
            "Өлшем әр аймақтың үнсіздігіне емес, аймақаралық байланысқа қатысты."
          ]
        ],
        [
          "noemotion",
          [
            "Пациентка не испытывала чувства",
            "The patient felt no emotion",
            "Пациент еш сезім сезбеген"
          ],
          [
            "Она отмечала неприязнь к этим фрагментам.",
            "She reported disliking those excerpts.",
            "Пациент ол үзінділерді ұнатпағанын айтқан."
          ],
          [
            "Субъективное чувство определяется отдельно от сопряжённости.",
            "Subjective reports are distinct from coupling estimates.",
            "Субъективті сезім байланыс өлшемінен бөлек."
          ]
        ],
        [
          "perfect",
          [
            "Сопряжённость одинакова для всех категорий",
            "Coupling is identical across categories",
            "Барлық санаттағы байланыс бірдей"
          ],
          [
            "Для неприятных гневных фрагментов описано ослабление.",
            "Reduced coupling was reported for disliked angry excerpts.",
            "Ұнамсыз, ашулы үзінділерде байланыс әлсіреген."
          ],
          [
            "Направление эффекта зависело от условий записи.",
            "The pattern differed across recorded conditions.",
            "Үлгі жазба жағдайына байланысты өзгерген."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Данные и причинность",
        "Evidence and causation",
        "Дерек және себептілік"
      ],
      5,
      [
        "Какой итог не выходит за рамки наблюдения?",
        "Which conclusion stays within the evidence?",
        "Қай қорытынды бақылау шегінен шықпайды?"
      ],
      [
        "Сопряжённость согласуется с участием слуховой и лимбической систем, но не устанавливает необходимую причину чувства.",
        "Coupling supports auditory–limbic involvement but does not establish a necessary cause of the experience.",
        "Байланыс есту және лимбиялық жүйелердің қатысуын қолдайды, бірақ сезімнің міндетті себебін анықтамайды."
      ],
      1,
      [
        [
          "direction",
          [
            "Установлено прямое направление передачи",
            "A direct direction of transmission is established",
            "Тікелей өткізу бағыты анықталған"
          ],
          [
            "Сравнивали статистическую зависимость сигналов.",
            "The study compared statistical associations.",
            "Зерттеу сигналдардың статистикалық байланысын салыстырған."
          ],
          [
            "Общий вход и другие узлы могут создавать ассоциации.",
            "Common inputs and other nodes can produce associations.",
            "Ортақ кіріс пен басқа түйіндер байланыс туғызуы мүмкін."
          ]
        ],
        [
          "association",
          [
            "Показана связь сигналов в этом наблюдении",
            "The signals were associated in this observation",
            "Осы бақылауда сигналдардың байланысы көрсетілді"
          ],
          5,
          [
            "Для причинной и популяционной интерпретации требуются другие данные.",
            "Causal and population claims require additional evidence.",
            "Себептік және популяциялық тұжырымға қосымша дәлел керек."
          ]
        ],
        [
          "universal",
          [
            "У всех такая же латерализация",
            "Everyone has the same lateralization",
            "Барлығында латерализация бірдей"
          ],
          [
            "Это одна клиническая запись.",
            "This is one clinical record.",
            "Бұл бір клиникалық жазба."
          ],
          [
            "Один человек не определяет распределение эффекта в популяции.",
            "One person cannot establish how the effect is distributed in a population.",
            "Бір адам әсердің популяцияда таралуын анықтамайды."
          ]
        ]
      ]
    ]
  ]
};
export function m17R36(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m17R36Id,moduleId:17,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Liégeois-Chauvel et al. (2014). How functional coupling between the auditory cortex and the amygdala induces musical emotion: a single case study.","href":"https://doi.org/10.1016/j.cortex.2014.06.002"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/17/cases?lang="+language,title:L(["Задачи модуля 17","Module 17 cases","17-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-17-"+m17R36Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
