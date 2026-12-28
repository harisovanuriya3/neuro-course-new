import type { Language, SectionLesson } from "../types";

const m16Terms = [
  {
    "anchor": "functional-networks",
    "RU": {
      "term": "Лимбические сети",
      "definition": "Перекрывающиеся корково-подкорковые контуры, связывающие память, оценку значимости, внутреннее состояние и выбор поведения. Это не единый центр эмоций."
    },
    "EN": {
      "term": "Limbic networks",
      "definition": "Overlapping cortical and subcortical circuits linking memory, salience, internal state and action selection. They are not one emotion center."
    },
    "KZ": {
      "term": "Лимбиялық желілер",
      "definition": "Есті, мәнділікті бағалауды, ішкі күй мен әрекет таңдауды байланыстыратын қабаттасқан қыртыстық және қыртысасты тізбектер. Олар эмоцияның жалғыз орталығы емес."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Поясная кора",
      "definition": "Медиальная корковая область с разными подразделами, участвующими в контекстной оценке, внимании и регуляции поведения."
    },
    "EN": {
      "term": "Cingulate cortex",
      "definition": "A medial cortical region with subdivisions involved in contextual appraisal, attention and behavioral regulation."
    },
    "KZ": {
      "term": "Белдеулік қыртыс",
      "definition": "Контексті бағалауға, назарға және мінез-құлықты реттеуге қатысатын бөлімдері бар медиалды қыртыс аймағы."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Передняя поясная кора",
      "definition": "Передние поясные области участвуют, среди прочего, в оценке усилия, конфликте между возможными ответами и автономной регуляции."
    },
    "EN": {
      "term": "Anterior cingulate cortex",
      "definition": "Anterior cingulate regions contribute, among other roles, to effort appraisal, response conflict and autonomic regulation."
    },
    "KZ": {
      "term": "Алдыңғы белдеулік қыртыс",
      "definition": "Басқа міндеттермен қатар күш салуды бағалауға, жауаптар арасындағы қақтығысқа және вегетативтік реттеуге қатысатын алдыңғы белдеулік аймақтар."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Парагиппокампальная кора",
      "definition": "Кора рядом с гиппокампом, часть сети обработки сцен и контекста памяти."
    },
    "EN": {
      "term": "Parahippocampal cortex",
      "definition": "Cortex adjacent to the hippocampus that participates in processing scenes and memory context."
    },
    "KZ": {
      "term": "Парагиппокамптық қыртыс",
      "definition": "Гиппокампқа жақын, көріністер мен естің контекстін өңдеуге қатысатын қыртыс аймағы."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Энторинальная кора",
      "definition": "Область медиальной височной доли, через которую значительная часть корковых сигналов взаимодействует с гиппокампом."
    },
    "EN": {
      "term": "Entorhinal cortex",
      "definition": "A medial temporal area through which much cortical information interacts with the hippocampus."
    },
    "KZ": {
      "term": "Энториналдық қыртыс",
      "definition": "Қыртыс ақпаратының едәуір бөлігі гиппокамппен алмасатын медиалды самай аймағы."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Свод мозга",
      "definition": "Пучок, проводящий значительную часть выходов гиппокампальной формации, в том числе к перегородочным и мамиллярным областям."
    },
    "EN": {
      "term": "Fornix",
      "definition": "A bundle carrying substantial hippocampal formation output, including projections to septal and mammillary regions."
    },
    "KZ": {
      "term": "Ми күмбезі",
      "definition": "Гиппокамп формациясынан шығатын көптеген талшықтарды, оның ішінде перде мен емізікше денелерге баратындарын өткізетін буда."
    }
  },
  {
    "anchor": "limbic-circuitry",
    "RU": {
      "term": "Контур Пейпца",
      "definition": "Исторически описанная цепь от гиппокампальной формации через мамиллярные тела и передний таламус к поясной коре; не полная схема эмоций."
    },
    "EN": {
      "term": "Papez circuit",
      "definition": "A historically described circuit linking hippocampal formation, mammillary bodies, anterior thalamus and cingulate cortex; not a complete emotion circuit."
    },
    "KZ": {
      "term": "Пейпц тізбегі",
      "definition": "Гиппокамп формациясын емізікше денелер, алдыңғы таламус және белдеулік қыртыспен жалғайтын тарихи тізбек; эмоцияның толық схемасы емес."
    }
  },
  {
    "anchor": "functional-networks",
    "RU": {
      "term": "Прилежащее ядро",
      "definition": "Часть вентрального стриатума, связывающая мотивационно значимые сигналы с готовностью действовать."
    },
    "EN": {
      "term": "Nucleus accumbens",
      "definition": "Part of the ventral striatum linking motivationally relevant signals with readiness to act."
    },
    "KZ": {
      "term": "Іргелес ядро",
      "definition": "Мотивациялық мәні бар сигналдарды әрекетке дайындықпен байланыстыратын вентралды стриатум бөлігі."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Гиппокампальная формация",
      "definition": "Гиппокамп собственно, зубчатая извилина и субикулярные области, которые обрабатывают сигналы в сети памяти."
    },
    "EN": {
      "term": "Hippocampal formation",
      "definition": "Hippocampus proper, dentate gyrus and subicular regions processing information in memory networks."
    },
    "KZ": {
      "term": "Гиппокамп формациясы",
      "definition": "Ес желілерінде ақпарат өңдейтін гиппокамптың өзі, тісті иірім және субикулярлық аймақтар."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Зубчатая извилина",
      "definition": "Структура гиппокампальной формации, получающая энторинальный вход и передающая сигнал, в частности, к области CA3."
    },
    "EN": {
      "term": "Dentate gyrus",
      "definition": "A hippocampal formation structure receiving entorhinal input and sending signals, among other targets, to CA3."
    },
    "KZ": {
      "term": "Тісті иірім",
      "definition": "Энториналдық кіріс қабылдап, сигналды соның ішінде CA3 аймағына жеткізетін гиппокамп формациясының құрылымы."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Область CA3",
      "definition": "Гиппокампальная область с обширными возвратными связями, участвующая в восстановлении представления по части исходных сигналов."
    },
    "EN": {
      "term": "Hippocampal CA3",
      "definition": "A hippocampal region with extensive recurrent connections that contributes to restoring a representation from partial cues."
    },
    "KZ": {
      "term": "Гиппокамптың CA3 аймағы",
      "definition": "Көптеген қайтымды байланыстары бар, белгілердің бір бөлігі бойынша бейнені қалпына келтіруге қатысатын аймақ."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Область CA1",
      "definition": "Гиппокампальная область, получающая входы из CA3 и энторинальной коры и передающая информацию в выходные контуры."
    },
    "EN": {
      "term": "Hippocampal CA1",
      "definition": "A hippocampal region receiving CA3 and entorhinal inputs and relaying information to output circuits."
    },
    "KZ": {
      "term": "Гиппокамптың CA1 аймағы",
      "definition": "CA3 пен энториналдық қыртыстан кіріс алып, ақпаратты шығыс тізбектеріне жеткізетін аймақ."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Субикулум",
      "definition": "Область гиппокампальной формации, через которую проходят многие её выходы к другим отделам мозга."
    },
    "EN": {
      "term": "Subiculum",
      "definition": "A region of the hippocampal formation through which many of its outputs reach other brain areas."
    },
    "KZ": {
      "term": "Субикулум",
      "definition": "Басқа ми аймақтарына гиппокамп формациясының көптеген шығыстары өтетін аймақ."
    }
  },
  {
    "anchor": "limbic-hippocampal-memory",
    "RU": {
      "term": "Декларативная память",
      "definition": "Память о событиях и фактах, которые можно сознательно вспоминать и обычно выразить словами."
    },
    "EN": {
      "term": "Declarative memory",
      "definition": "Memory for events and facts that can be consciously recalled and usually described verbally."
    },
    "KZ": {
      "term": "Декларативтік ес",
      "definition": "Саналы еске түсіріп, әдетте сөзбен жеткізуге болатын оқиғалар мен деректер жады."
    }
  },
  {
    "anchor": "limbic-hippocampal-memory",
    "RU": {
      "term": "Эпизодическая память",
      "definition": "Память о пережитых событиях и об обстоятельствах, в которых они произошли."
    },
    "EN": {
      "term": "Episodic memory",
      "definition": "Memory for experienced events and the circumstances in which they occurred."
    },
    "KZ": {
      "term": "Эпизодтық ес",
      "definition": "Бастан өткен оқиғалар және олардың болған жағдайлары туралы ес."
    }
  },
  {
    "anchor": "limbic-hippocampal-memory",
    "RU": {
      "term": "Семантическая память",
      "definition": "Знание понятий и фактов, для воспроизведения которого не обязательно вспоминать, где и когда оно было приобретено."
    },
    "EN": {
      "term": "Semantic memory",
      "definition": "Knowledge of concepts and facts that does not require recalling where and when they were learned."
    },
    "KZ": {
      "term": "Семантикалық ес",
      "definition": "Қайда және қашан меңгерілгенін еске түсіруді міндетті етпейтін ұғымдар мен деректер туралы білім."
    }
  },
  {
    "anchor": "limbic-hippocampal-memory",
    "RU": {
      "term": "Недекларативная память",
      "definition": "Группа форм памяти, проявляющихся изменением деятельности, например навыком или привыканием, без обязательного сознательного воспоминания."
    },
    "EN": {
      "term": "Nondeclarative memory",
      "definition": "Forms of memory expressed through changes in performance, such as skill or habituation, without requiring conscious recollection."
    },
    "KZ": {
      "term": "Декларативтік емес ес",
      "definition": "Міндетті саналы еске түсірусіз, мысалы дағды не дағдылану арқылы, әрекет өзгерісінен байқалатын ес түрлері."
    }
  },
  {
    "anchor": "limbic-memory",
    "RU": {
      "term": "Кодирование эпизода",
      "definition": "Преобразование текущей информации в представление, пригодное для дальнейшего сохранения и воспроизведения."
    },
    "EN": {
      "term": "Episodic encoding",
      "definition": "Transformation of current information into a representation that can be retained and retrieved later."
    },
    "KZ": {
      "term": "Эпизодты кодтау",
      "definition": "Ағымдағы ақпаратты кейін сақтауға және еске түсіруге болатын бейнеге айналдыру."
    }
  },
  {
    "anchor": "limbic-memory",
    "RU": {
      "term": "Извлечение из памяти",
      "definition": "Активация ранее сохранённого представления с помощью внешних или внутренних сигналов, не обязательно точная копия опыта."
    },
    "EN": {
      "term": "Memory retrieval",
      "definition": "Activation of a stored representation using external or internal cues; not necessarily an exact replay of experience."
    },
    "KZ": {
      "term": "Естен жаңғырту",
      "definition": "Сыртқы не ішкі белгілер арқылы сақталған ақпаратты қайта белсендіру; бұрынғы тәжірибенің дәл көшірмесі болуы шарт емес."
    }
  },
  {
    "anchor": "limbic-memory",
    "RU": {
      "term": "Консолидация памяти",
      "definition": "Процессы стабилизации и реорганизации памяти после приобретения; не означает мгновенный перенос готовой записи."
    },
    "EN": {
      "term": "Memory consolidation",
      "definition": "Processes stabilizing and reorganizing memory after acquisition; not the instant transfer of a finished record."
    },
    "KZ": {
      "term": "Естің шоғырлануы",
      "definition": "Меңгергеннен кейін есті тұрақтандырып, қайта ұйымдастыратын үдерістер; дайын жазбаны бірден көшіру емес."
    }
  },
  {
    "anchor": "limbic-memory",
    "RU": {
      "term": "Контекстное связывание",
      "definition": "Объединение элементов события с местом, временем или ситуацией, в которой оно произошло."
    },
    "EN": {
      "term": "Contextual binding",
      "definition": "Linking elements of an event with the place, time or situation in which it occurred."
    },
    "KZ": {
      "term": "Контекстік байланыстыру",
      "definition": "Оқиға бөлшектерін оның болған жерімен, уақытымен не жағдайымен байланыстыру."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Клетка места",
      "definition": "Нейрон, который в определённой среде обычно активнее при нахождении животного в ограниченной области пространства."
    },
    "EN": {
      "term": "Place cell",
      "definition": "A neuron that in a given environment usually fires more in a restricted part of space."
    },
    "KZ": {
      "term": "Орын жасушасы",
      "definition": "Белгілі ортада жануар кеңістіктің шектеулі бөлігінде болғанда жиірек разряд беретін нейрон."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Разделение сходных представлений",
      "definition": "Преобразование сходных входов в различимые нейронные представления, снижающее смешение похожих событий."
    },
    "EN": {
      "term": "Pattern separation",
      "definition": "Transformation of similar inputs into more distinct neural representations, reducing confusion between similar events."
    },
    "KZ": {
      "term": "Ұқсас бейнелерді ажырату",
      "definition": "Ұқсас оқиғалардың шатасуын азайту үшін жақын кірістерді бір-бірінен ерекшеленетін нейрондық бейнелерге айналдыру."
    }
  },
  {
    "anchor": "hippocampus",
    "RU": {
      "term": "Дополнение представления",
      "definition": "Восстановление более полного представления по неполной подсказке, противопоставляемое разделению сходных входов."
    },
    "EN": {
      "term": "Pattern completion",
      "definition": "Recovery of a fuller representation from a partial cue, distinguished from separation of similar inputs."
    },
    "KZ": {
      "term": "Бейнені толықтыру",
      "definition": "Толық емес белгі арқылы толықтау бейнені қалпына келтіру; ұқсас кірістерді ажыратудан бөлек."
    }
  },
  {
    "anchor": "limbic-clinical",
    "RU": {
      "term": "Антероградная амнезия",
      "definition": "Нарушение формирования устойчивой памяти о новых событиях после начала болезни или повреждения."
    },
    "EN": {
      "term": "Anterograde amnesia",
      "definition": "Impaired formation of durable memories for new events after illness or injury begins."
    },
    "KZ": {
      "term": "Антероградтық амнезия",
      "definition": "Ауру не зақым басталғаннан кейін жаңа оқиғалар туралы тұрақты ес қалыптастырудың бұзылуы."
    }
  },
  {
    "anchor": "limbic-clinical",
    "RU": {
      "term": "Ретроградная амнезия",
      "definition": "Трудность воспроизведения воспоминаний о периоде до начала заболевания или повреждения."
    },
    "EN": {
      "term": "Retrograde amnesia",
      "definition": "Difficulty retrieving memories from the period before onset of illness or injury."
    },
    "KZ": {
      "term": "Ретроградтық амнезия",
      "definition": "Ауру не зақым басталғанға дейінгі оқиғаларды еске түсірудің қиындауы."
    }
  },
  {
    "anchor": "amygdala",
    "RU": {
      "term": "Базолатеральный комплекс миндалины",
      "definition": "Группа ядер, объединяющая сенсорные и контекстные входы при обучении значимости стимулов."
    },
    "EN": {
      "term": "Basolateral amygdala complex",
      "definition": "A nuclear group integrating sensory and contextual inputs during learning of stimulus significance."
    },
    "KZ": {
      "term": "Миндаланың базолатералды кешені",
      "definition": "Тітіркендіргіш мәнін үйренгенде сезімдік және контекстік кірістерді біріктіретін ядролар тобы."
    }
  },
  {
    "anchor": "amygdala",
    "RU": {
      "term": "Центральное ядро миндалины",
      "definition": "Ядро с выходами к гипоталамическим и стволовым цепям, влияющими на некоторые автономные и защитные ответы."
    },
    "EN": {
      "term": "Central amygdala nucleus",
      "definition": "A nucleus projecting to hypothalamic and brainstem circuits involved in some autonomic and defensive responses."
    },
    "KZ": {
      "term": "Миндаланың орталық ядросы",
      "definition": "Кейбір вегетативтік және қорғаныш жауаптарына қатысатын гипоталамус пен баған тізбектеріне проекция беретін ядро."
    }
  },
  {
    "anchor": "limbic-amygdala-learning",
    "RU": {
      "term": "Обучение угрозе",
      "definition": "Усвоение связи между сигналом и потенциально неприятным событием, меняющее вероятность защитных ответов."
    },
    "EN": {
      "term": "Threat learning",
      "definition": "Learning a relationship between a cue and a potentially aversive event, altering the probability of defensive responses."
    },
    "KZ": {
      "term": "Қауіп белгісін үйрену",
      "definition": "Белгі мен ықтимал жағымсыз оқиға арасындағы байланысты меңгеру; ол қорғаныш жауабының ықтималдығын өзгертеді."
    }
  },
  {
    "anchor": "limbic-amygdala-learning",
    "RU": {
      "term": "Контекстное переключение ответа",
      "definition": "Изменение реакции на тот же сигнал при изменении обстановки; значение сигнала не всегда переносится на любую ситуацию."
    },
    "EN": {
      "term": "Context-dependent response switching",
      "definition": "A change in response to the same cue when the situation changes; the cue's meaning need not generalize to every setting."
    },
    "KZ": {
      "term": "Контекстке тәуелді жауап ауысуы",
      "definition": "Жағдай өзгергенде сол белгіге жауаптың өзгеруі; белгі мәні барлық ортаға тарала бермейді."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Эмоциональная валентность",
      "definition": "Измерение переживания или оценки как более приятного или неприятного, отличное от его интенсивности."
    },
    "EN": {
      "term": "Emotional valence",
      "definition": "An appraisal or experience along a pleasant–unpleasant dimension, distinct from its intensity."
    },
    "KZ": {
      "term": "Эмоциялық валенттілік",
      "definition": "Сезімді не бағалауды жайлы–жайсыз өлшемінде сипаттау; оның қарқындылығынан бөлек."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Уровень активации",
      "definition": "Степень возбуждения и готовности к реакции, которая может быть высокой при разной эмоциональной валентности."
    },
    "EN": {
      "term": "Arousal level",
      "definition": "The degree of activation and readiness to respond, which can be high with different emotional valences."
    },
    "KZ": {
      "term": "Белсену деңгейі",
      "definition": "Қозудың және жауап беруге дайындықтың дәрежесі; эмоция реңкі әртүрлі болса да жоғары болуы мүмкін."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Интероцепция",
      "definition": "Получение и обработка сигналов о внутреннем состоянии тела, например о работе сердца или наполнении органов."
    },
    "EN": {
      "term": "Interoception",
      "definition": "Sensing and processing signals about internal bodily state, such as cardiac activity or organ distension."
    },
    "KZ": {
      "term": "Интероцепция",
      "definition": "Жүрек жұмысы не ағзалардың керілуі сияқты дененің ішкі күйі туралы сигналдарды сезу және өңдеу."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Островковая кора",
      "definition": "Корковая область, участвующая в представлении телесного состояния и сопоставлении его с контекстом."
    },
    "EN": {
      "term": "Insular cortex",
      "definition": "A cortical region involved in representing bodily state and relating it to context."
    },
    "KZ": {
      "term": "Аралшық қыртыс",
      "definition": "Дене күйін бейнелеуге және оны контекстпен салыстыруға қатысатын қыртыс аймағы."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Вегетативное сопровождение эмоции",
      "definition": "Изменения пульса, потоотделения или дыхания при эмоционально значимых событиях; отдельная реакция не определяет эмоцию."
    },
    "EN": {
      "term": "Autonomic correlates of emotion",
      "definition": "Changes in heart rate, sweating or breathing during emotionally significant events; no single response identifies an emotion."
    },
    "KZ": {
      "term": "Эмоцияның вегетативтік көрінісі",
      "definition": "Эмоциялық мәні бар оқиғада жүрек жиілігі, терлеу немесе тыныс өзгеруі; бір жауап эмоцияны өзі анықтамайды."
    }
  },
  {
    "anchor": "emotion-body",
    "RU": {
      "term": "Потоотделительный ответ",
      "definition": "Выделение пота под вегетативным контролем; оно может влиять на электрическую проводимость кожи и не указывает на одну конкретную эмоцию."
    },
    "EN": {
      "term": "Sudomotor response",
      "definition": "Autonomically controlled sweating that can change skin conductance and does not identify one specific emotion."
    },
    "KZ": {
      "term": "Тер бөлу жауабы",
      "definition": "Тері өткізгіштігін өзгерте алатын, вегетативтік басқарудағы тер шығуы; бір нақты эмоцияны көрсетпейді."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Мотивация",
      "definition": "Процессы, влияющие на выбор цели, запуск и поддержание действий в зависимости от состояния и контекста."
    },
    "EN": {
      "term": "Motivation",
      "definition": "Processes shaping goal selection, initiation and persistence of action as a function of state and context."
    },
    "KZ": {
      "term": "Мотивация",
      "definition": "Күй мен контекстке қарай мақсат таңдауға, әрекетті бастауға және жалғастыруға ықпал ететін үдерістер."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Вознаграждение",
      "definition": "Итог, имеющий положительную ценность в заданном контексте; субъективная привлекательность и влияние на обучение различимы."
    },
    "EN": {
      "term": "Reward",
      "definition": "An outcome with positive value in a given context; subjective appeal and effects on learning are distinguishable."
    },
    "KZ": {
      "term": "Марапат",
      "definition": "Белгілі контексте оң құны бар нәтиже; тартымдылығы мен үйренуге әсері бірдей болмауы мүмкін."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Подкрепление поведения",
      "definition": "Последствие, увеличивающее вероятность повторения поведения; не требует ощущения удовольствия."
    },
    "EN": {
      "term": "Behavioral reinforcement",
      "definition": "A consequence that increases the probability of repeating a behavior without requiring pleasure."
    },
    "KZ": {
      "term": "Мінез-құлықты бекіту",
      "definition": "Мінез-құлықты қайта орындау ықтималдығын арттыратын салдар; ләззат сезімі міндетті емес."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Мотивационная привлекательность сигнала",
      "definition": "Способность связанного с наградой сигнала притягивать внимание и побуждать к поиску результата, не равнозначная приятности самого результата."
    },
    "EN": {
      "term": "Incentive salience",
      "definition": "The ability of a reward-related cue to attract attention and promote pursuit, distinct from how pleasant the outcome feels."
    },
    "KZ": {
      "term": "Белгінің ынталандырушы тартымдылығы",
      "definition": "Марапат белгісінің назар аудартып, оны іздеуге итермелеу қабілеті; нәтиженің ләззатына тең емес."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Гедоническая реакция",
      "definition": "Компонент приятности при восприятии результата, который может отличаться от силы стремления его получить."
    },
    "EN": {
      "term": "Hedonic response",
      "definition": "The pleasantness component of experiencing an outcome, which can differ from the strength of wanting it."
    },
    "KZ": {
      "term": "Гедондық жауап",
      "definition": "Нәтижені қабылдаудағы жайлылық құраушысы; оған жету ұмтылысының күшінен бөлек болуы мүмкін."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Дофаминовая ошибка предсказания",
      "definition": "У части дофаминовых нейронов ответ соответствует расхождению между ожидаемым и полученным результатом; это не общий маркер удовольствия."
    },
    "EN": {
      "term": "Dopaminergic prediction error",
      "definition": "Responses of some dopamine neurons track discrepancies between expected and received outcomes; not a general pleasure marker."
    },
    "KZ": {
      "term": "Дофаминдік болжам қатесі",
      "definition": "Кей дофамин нейрондары күтілген және алынған нәтиженің айырмасына жауап береді; бұл жалпы ләззат белгісі емес."
    }
  },
  {
    "anchor": "motivation",
    "RU": {
      "term": "Мезолимбический путь",
      "definition": "Дофаминергические проекции из вентральной области покрышки, в том числе к вентральному стриатуму, участвующие в мотивации и обучении."
    },
    "EN": {
      "term": "Mesolimbic pathway",
      "definition": "Dopaminergic projections from the ventral tegmental area, including to ventral striatum, involved in motivation and learning."
    },
    "KZ": {
      "term": "Мезолимбиялық жол",
      "definition": "Вентралды тегменталды аймақтан, соның ішінде вентралды стриатумға баратын, мотивация мен үйренуге қатысатын дофаминдік проекциялар."
    }
  },
  {
    "anchor": "regulation",
    "RU": {
      "term": "Оценка текущей ценности",
      "definition": "Обновление полезности возможного результата с учётом состояния организма и изменившихся условий."
    },
    "EN": {
      "term": "Current value appraisal",
      "definition": "Updating the value of a possible outcome in light of bodily state and changing circumstances."
    },
    "KZ": {
      "term": "Қазіргі құнды бағалау",
      "definition": "Ағза күйі мен өзгерген жағдайды ескеріп, ықтимал нәтиженің құнын жаңарту."
    }
  },
  {
    "anchor": "regulation",
    "RU": {
      "term": "Эмоциональная регуляция",
      "definition": "Изменение времени, выраженности или способа выражения эмоционального ответа, зависящее от контекста и стратегии."
    },
    "EN": {
      "term": "Emotion regulation",
      "definition": "Modification of emotional response timing, strength or expression, dependent on context and strategy."
    },
    "KZ": {
      "term": "Эмоцияны реттеу",
      "definition": "Контекст пен тәсілге қарай эмоциялық жауаптың уақытын, күшін немесе көрінісін өзгерту."
    }
  },
  {
    "anchor": "regulation",
    "RU": {
      "term": "Когнитивная переоценка",
      "definition": "Изменение интерпретации ситуации для изменения эмоционального ответа; не просто подавление внешнего выражения."
    },
    "EN": {
      "term": "Cognitive reappraisal",
      "definition": "Changing the interpretation of a situation to alter its emotional impact, not merely suppressing expression."
    },
    "KZ": {
      "term": "Когнитивтік қайта бағалау",
      "definition": "Эмоциялық әсерді өзгерту үшін жағдайдың мағынасын қайта түсіндіру; сыртқы көріністі ғана басу емес."
    }
  },
  {
    "anchor": "regulation",
    "RU": {
      "term": "Вентромедиальная префронтальная кора",
      "definition": "Медиальная лобная область, участвующая в сопоставлении ценности исходов и в контекстном регулировании эмоциональных реакций."
    },
    "EN": {
      "term": "Ventromedial prefrontal cortex",
      "definition": "A medial frontal region contributing to outcome valuation and context-dependent regulation of emotional responses."
    },
    "KZ": {
      "term": "Вентромедиалды префронталды қыртыс",
      "definition": "Нәтижелер құнын салыстыруға және контекстке қарай эмоциялық жауаптарды реттеуге қатысатын медиалды маңдай аймағы."
    }
  },
  {
    "anchor": "limbic-network-clinical",
    "RU": {
      "term": "Сетевая локализация",
      "definition": "Поиск нарушенного участка и его связей по совокупности признаков, а не по одному симптому или активированной области."
    },
    "EN": {
      "term": "Network localization",
      "definition": "Identifying an affected region and its connections from converging findings rather than one symptom or activated area."
    },
    "KZ": {
      "term": "Желілік локализация",
      "definition": "Зақым аймағы мен байланыстарын бір белгі не белсенген аймақ бойынша емес, бірнеше деректі бірге қарап анықтау."
    }
  }
] as const;

export function applyR13LimbicGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 16 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 2) throw new Error("R13 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m16Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R13 term: " + item.term);
    existing.add(key);
    return {id: "r13-m16-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  const original = lesson.terms.map(x => x.id==="module-16-term-2" && !x.target.anchor ? {...x, target:{section:"theory" as const, anchor:"amygdala"}} : x);
  return {...lesson, terms: [...original, ...append]};
}
