import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R28Id = "two-frequencies-one-window";
const meta = {
  "title": [
    "Две версии спектра",
    "Two views of a spectrum",
    "Спектрдің екі көрінісі"
  ],
  "opening": [
    "Одна условная запись показана на двух спектральных панелях. Сравните их настройки.",
    "One simulated trace appears in two spectral views. Compare their settings.",
    "Бір шартты жазба екі спектрлік панельде берілген. Баптауларын салыстырыңыз."
  ],
  "profile": [
    "Учебный анализ спектра цифрового сигнала",
    "Teaching analysis of a digital spectrum",
    "Цифрлық спектрді оқу талдауы"
  ],
  "summary": [
    "При одной частоте дискретизации длиннее исходное окно даёт более тонкую частотную шкалу. Усреднение коротких спектров и дописывание нулей имеют другие эффекты; длинные окна могут скрыть время кратких событий.",
    "With fixed sampling, a longer recorded window provides finer frequency discrimination. Averaging short spectra and zero-padding have different effects; long windows can obscure timing of brief events.",
    "Дискреттеу жиілігі тұрақты болса, ұзағырақ жазылған терезе жиілікті дәлірек ажыратады. Қысқа спектрлерді орташалау мен нөл қосу басқа әсер береді; ұзақ терезе қысқа оқиғаның уақытын көмескі етуі мүмкін."
  ],
  "adaptation": [
    "Welch описывает спектральную оценку по укороченным сегментам и усреднению. Здесь использован общий методический принцип, не данные работы.",
    "Welch introduced segment-based spectral averaging; this uses the methodological principle rather than study data.",
    "Welch сегменттер бойынша спектрлік орташалауды сипаттаған; мұнда деректер емес, әдістемелік принцип қолданылады."
  ],
  "hint": [
    "Различите частоту записи, длительность окна и способ отображения.",
    "Separate sampling, window duration and display.",
    "Дискреттеу, терезе ұзақтығы және көрсету тәсілін ажыратыңыз."
  ],
  "citation": "Welch (1967). The Use of Fast Fourier Transform for the Estimation of Power Spectra",
  "href": "https://research.ibm.com/publications/the-use-of-fast-fourier-transform-for-the-estimation-of-power-spectra-a-method-based-on-time-averaging-over-short-modified-periodograms"
} as const;
const rows = [
  {
    "key": "clock",
    "correct": 1,
    "title": [
      "Один цифровой вход",
      "One digital input",
      "Бір цифрлық кіріс"
    ],
    "situation": [
      "В симуляции задан один продолжительный учебный сигнал, не запись человека.",
      "The simulator supplies one sustained synthetic signal, not a human recording.",
      "Симулятор адам жазбасын емес, бір ұзақ шартты сигналды береді."
    ],
    "newData": [
      "Две панели используют 128 отсчётов/с, но разные длительности анализа.",
      "Both panels use 128 samples/s but different analysis durations.",
      "Екі панель де секундына 128 санақ алады, бірақ талдау ұзақтығы әртүрлі."
    ],
    "task": [
      "Как проверить, какой параметр мог изменить спектр?",
      "How can you identify the setting that may alter the spectrum?",
      "Қай параметр спектрге әсер еткенін қалай анықтаймыз?"
    ],
    "mechanism": [
      "Панели получают один цифровой сигнал при одинаковом дискретном времени. Разницу длительности анализа проверяют отдельно от частоты выборки; это не смена источника и не складывание частот.",
      "The panels use the same digital signal and sampling rate. Analysis duration can change independently of sampling; neither the source nor frequency folding changed.",
      "Панельдер бір цифрлық сигнал мен бірдей дискреттеу жиілігін қолданады. Талдау ұзақтығы дискреттеуден тәуелсіз өзгеруі мүмкін; сигнал көзі де, жиіліктің бүктелуі де өзгермейді."
    ],
    "options": [
      [
        "1",
        [
          "Изменить частоту дискретизации только в одной панели.",
          "Change sampling in one panel only.",
          "Бір панельде ғана дискреттеуді өзгерту."
        ],
        [
          "Сравнение меняет два условия одновременно.",
          "The comparison now varies two settings.",
          "Салыстыру екі шартты бірден өзгертеді."
        ],
        [
          "Нельзя выделить вклад окна.",
          "Window contribution can no longer be isolated.",
          "Терезе үлесі ажыратылмайды."
        ]
      ],
      [
        "2",
        [
          "Оставить 128 отсчётов/с и сравнить длительности.",
          "Hold 128 samples/s fixed and compare durations.",
          "Секундына 128 санақты сақтап, ұзақтықтарды салыстыру."
        ],
        [
          "Панели читают один и тот же цифровой вход.",
          "Both panels read the same digital input.",
          "Екі панель бір цифрлық кірісті оқиды."
        ],
        [
          "Отдельно проверяется длительность окна.",
          "Window duration is isolated.",
          "Терезе ұзақтығы бөлек тексеріледі."
        ]
      ],
      [
        "3",
        [
          "Назвать обе панели разными источниками.",
          "Treat the displays as different sources.",
          "Панельдерді екі бөлек көз деп санау."
        ],
        [
          "В журнале указан один источник.",
          "The log lists one source.",
          "Журнал бір көзді көрсетеді."
        ],
        [
          "Способ анализа не заменяет источник.",
          "Analysis does not replace the source.",
          "Талдау тәсілі сигнал көзі емес."
        ]
      ]
    ]
  },
  {
    "key": "short",
    "correct": 2,
    "title": [
      "Что видно в коротком окне?",
      "What does a short window show?",
      "Қысқа терезеде не көрінеді?"
    ],
    "situation": [
      "В цифровом источнике одновременно есть непрерывные тоны 10 и 10,5 Гц.",
      "The source contains continuous 10 and 10.5 Hz components.",
      "Сигналда үздіксіз 10 және 10,5 Гц құрамдастар бар."
    ],
    "newData": [
      "Окно 1 с даёт сетку 1 Гц. В показанном коротком спектре два пика не разделяются уверенно.",
      "A 1 s window gives 1 Hz bin spacing. The short-window display does not clearly separate the peaks.",
      "1 с терезе 1 Гц тор береді. Қысқа спектрде екі шың анық ажырамайды."
    ],
    "task": [
      "Как понимать один широкий участок спектра?",
      "How should the broad spectral region be interpreted?",
      "Спектрдегі бір кең аймақты қалай түсіндіреміз?"
    ],
    "mechanism": [
      "Разнос 0,5 Гц меньше шага сетки 1 Гц; короткое окно не позволяет в этой записи уверенно увидеть оба пика. Число делений частотной шкалы и число физических компонентов — не одно и то же.",
      "The 0.5 Hz separation is smaller than 1 Hz bin spacing; this short display does not clearly show the two peaks. The number of visible peaks is not automatically the number of components.",
      "0,5 Гц аралығы 1 Гц тор қадамынан аз; бұл қысқа жазба екі шыңды анық көрсетпейді. Көрінген шың саны құрамдас санына міндетті түрде тең емес."
    ],
    "options": [
      [
        "1",
        [
          "В исходном сигнале определённо одна частота.",
          "The source definitely has only one frequency.",
          "Бастапқы сигналда бір ғана жиілік бар."
        ],
        [
          "Генератор показывает две заданные частоты.",
          "The generator log lists two frequencies.",
          "Генератор журналы екі жиілікті көрсетеді."
        ],
        [
          "Внешний вид спектра здесь не идентифицирует их число.",
          "The display does not identify component count here.",
          "Бұл көрініс құрамдас санын анықтамайды."
        ]
      ],
      [
        "2",
        [
          "Обе частоты выше половины частоты выборки.",
          "Both frequencies exceed half the sampling rate.",
          "Екі жиілік те дискреттеу жиілігінің жартысынан жоғары."
        ],
        [
          "Половина 128 равна 64 Гц.",
          "Half of 128 is 64 Hz.",
          "128-дің жартысы 64 Гц."
        ],
        [
          "Испытуемые частоты намного ниже 64 Гц.",
          "Both components are well below 64 Hz.",
          "Екі құрамдас та 64 Гц-тен әлдеқайда төмен."
        ]
      ],
      [
        "3",
        [
          "Отсутствие разделения может отражать короткое окно.",
          "The lack of separation may reflect the short window.",
          "Шыңдардың ажырамауы қысқа терезеге байланысты болуы мүмкін."
        ],
        [
          "Короткий спектр показывает широкую общую область.",
          "The short spectrum displays one broad region.",
          "Қысқа спектр бір кең аймақты көрсетеді."
        ],
        [
          "Это свойство оценки, а не изменение исходного сигнала.",
          "This is an estimation effect, not a change in the source.",
          "Бұл бағалау әсері, сигналдың өзгеруі емес."
        ]
      ]
    ]
  },
  {
    "key": "average",
    "correct": 0,
    "title": [
      "Повторение того же окна",
      "Repeating the same window",
      "Сол терезені қайталау"
    ],
    "situation": [
      "Симулятор усредняет четыре независимых спектра по 1 с при том же режиме выборки.",
      "The simulator averages four separate 1 s spectra at the same sampling rate.",
      "Симулятор дискреттеу жиілігін өзгертпей, төрт бөлек 1 с спектрін орташа алады."
    ],
    "newData": [
      "Шумовой фон оценки становится ровнее; шаг частотных точек остаётся 1 Гц.",
      "The spectral background becomes smoother; bin spacing remains 1 Hz.",
      "Спектр фоны тегістеледі; жиілік қадамы 1 Гц күйінде қалады."
    ],
    "task": [
      "Что изменило усреднение, а чего оно не заменяет?",
      "What did averaging change, and what does it not replace?",
      "Орташалау нені өзгертті және нені алмастырмайды?"
    ],
    "mechanism": [
      "Усреднение периодограмм может уменьшить разброс оценки. Четыре односекундных спектра не эквивалентны спектру одной непрерывной записи в 4 с, поскольку каждый исходный анализ использует короткое окно.",
      "Averaging periodograms can reduce estimate variability. Four 1 s spectra are not equivalent to one continuous 4 s spectrum because each contributing analysis uses a short window.",
      "Периодограммаларды орташалау бағалау шашырауын азайта алады. Төрт 1 с спектрі бір үздіксіз 4 с спектріне тең емес, өйткені әр талдау қысқа терезені қолданады."
    ],
    "options": [
      [
        "1",
        [
          "Оценка ровнее, но частотный шаг короткого окна сохранился.",
          "The estimate is smoother, but short-window bin spacing is retained.",
          "Бағалау тегістелді, бірақ қысқа терезенің жиілік қадамы сақталды."
        ],
        [
          "Журнал всё ещё показывает шаг 1 Гц.",
          "The log still shows 1 Hz spacing.",
          "Журнал әлі 1 Гц қадам көрсетеді."
        ],
        [
          "Снижение разброса не гарантирует разделение близких пиков.",
          "Less variability does not ensure close peaks are resolved.",
          "Шашырау азайса да, жақын шыңдар міндетті түрде ажырамайды."
        ]
      ],
      [
        "2",
        [
          "Четыре окна автоматически дают 0,25 Гц.",
          "Four windows automatically give 0.25 Hz spacing.",
          "Төрт терезе автоматты түрде 0,25 Гц береді."
        ],
        [
          "Каждый исходный спектр рассчитан по 1 с.",
          "Each contributing spectrum was computed from 1 s.",
          "Әр бастапқы спектр 1 с-тан есептелген."
        ],
        [
          "Число повторов не задаёт длину окна.",
          "The number of repeats does not set window length.",
          "Қайталау саны терезе ұзақтығын анықтамайды."
        ]
      ],
      [
        "3",
        [
          "Усреднение меняет физическую частоту тона.",
          "Averaging changes the source frequency.",
          "Орташалау сигнал жиілігін өзгертеді."
        ],
        [
          "Две частоты генератора неизменны.",
          "The two generator frequencies are unchanged.",
          "Генератордың екі жиілігі өзгермеген."
        ],
        [
          "Изменилась оценка, а не генератор.",
          "The estimate changed, not the generator.",
          "Генератор емес, бағалау өзгерді."
        ]
      ]
    ]
  },
  {
    "key": "longer",
    "correct": 2,
    "title": [
      "Одна непрерывная запись 4 с",
      "One continuous 4 s segment",
      "Бір үздіксіз 4 с жазба"
    ],
    "situation": [
      "Вместо усреднения коротких спектров берут непрерывные 4 с того же стационарного учебного сигнала.",
      "Instead of averaging short spectra, analyze one continuous 4 s segment of the same stationary signal.",
      "Қысқа спектрлерді орташалаудың орнына сол тұрақты сигналдың үздіксіз 4 с бөлігі талданады."
    ],
    "newData": [
      "Модельная сетка теперь 0,25 Гц, частота выборки по-прежнему 128 отсчётов/с.",
      "Model bin spacing is 0.25 Hz; sampling stays at 128 samples/s.",
      "Модель торы енді 0,25 Гц; дискреттеу әлі секундына 128 санақ."
    ],
    "task": [
      "Что может дать новая длительность в этом заданном сравнении?",
      "What does the longer duration provide in this comparison?",
      "Ұзағырақ терезе осы салыстыруда не береді?"
    ],
    "mechanism": [
      "Шаг сетки 1/T уменьшается с 1 до 0,25 Гц. Здесь более длинный участок помогает разделить два постоянных тона на 10 и 10,5 Гц; сам по себе малый шаг не гарантирует разделения при любом шуме или форме окна.",
      "Bin spacing 1/T falls from 1 to 0.25 Hz. The longer segment separates the two stationary tones here; small spacing alone never guarantees resolution for all noise and window conditions.",
      "1/T тор қадамы 1-ден 0,25 Гц-қа азаяды. Мұнда ұзақ бөлік екі тұрақты жиілікті ажыратады; кіші қадам кез келген шу мен терезеде шыңдар ажырайтынына кепіл емес."
    ],
    "options": [
      [
        "1",
        [
          "Шаг увеличится до 4 Гц.",
          "Bin spacing increases to 4 Hz.",
          "Тор қадамы 4 Гц-қа артады."
        ],
        [
          "По формуле 1/4 = 0,25 Гц.",
          "By the formula, 1/4 = 0.25 Hz.",
          "Формула бойынша 1/4 = 0,25 Гц."
        ],
        [
          "Длительность и шаг связаны обратным отношением.",
          "Duration and spacing are inversely related.",
          "Ұзақтық пен қадам кері тәуелді. "
        ]
      ],
      [
        "2",
        [
          "Дискретизация удвоится.",
          "Sampling doubles.",
          "Дискреттеу екі есе артады."
        ],
        [
          "Шкала входа сохраняет 128 отсчётов/с.",
          "Input remains at 128 samples/s.",
          "Кіріс әлі секундына 128 санақ."
        ],
        [
          "Здесь изменено окно, а не отбор отсчётов.",
          "The window, not sampling, changed.",
          "Дискреттеу емес, терезе өзгерді."
        ]
      ],
      [
        "3",
        [
          "В этом примере видны два пика при шаге 0,25 Гц.",
          "Two peaks are visible in this example at 0.25 Hz spacing.",
          "Бұл мысалда 0,25 Гц қадамда екі шың көрінеді."
        ],
        [
          "Панель показывает раздельные отметки около 10 и 10,5 Гц.",
          "The plot separately shows the peaks near 10 and 10.5 Hz.",
          "Панель 10 және 10,5 Гц маңындағы шыңдарды бөлек көрсетеді."
        ],
        [
          "Новые данные дольше наблюдались, а не генерировались заново.",
          "The source was observed longer, not regenerated.",
          "Сигнал қайта жасалмай, ұзағырақ бақыланды."
        ]
      ]
    ]
  },
  {
    "key": "padding",
    "correct": 1,
    "title": [
      "Нули не добавляют наблюдение",
      "Zeros do not add observation",
      "Нөлдер бақылауды қоспайды"
    ],
    "situation": [
      "Возьмите исходную 1 с запись и отдельно допишите после неё три секунды нулей только для вычисления.",
      "Take the original 1 s trace and append three seconds of zeros for computation only.",
      "Бастапқы 1 с жазбаға тек есептеу үшін үш секунд нөл тіркеңіз."
    ],
    "newData": [
      "На экране появляются дополнительные деления, но новых отсчётов источника нет.",
      "The plot has more frequency points, but no new samples of the source.",
      "Графикте жиілік нүктелері көбейді, бірақ сигналдан жаңа санақ жоқ."
    ],
    "task": [
      "Чем отличается такая панель от реального окна 4 с?",
      "How does this differ from a measured 4 s window?",
      "Бұл панель өлшенген 4 с терезеден несімен бөлек?"
    ],
    "mechanism": [
      "Дополнение нулями уплотняет сетку отображения спектра короткого сегмента. Оно не добавляет наблюдение за колебанием и не создаёт истинное разрешение длинной записи.",
      "Zero-padding samples the short segment’s spectrum on a denser grid. It adds no observations and does not supply the true resolving power of a long record.",
      "Нөл қосу қысқа бөліктің спектрін тығыз торда көрсетеді. Жаңа бақылау қоспайды және ұзақ жазбаның нақты ажырату қабілетін бермейді."
    ],
    "options": [
      [
        "1",
        [
          "Нули — новые измерения колебаний.",
          "The zeros are new measurements of the oscillation.",
          "Нөлдер тербелістің жаңа өлшемдері."
        ],
        [
          "В журнале они помечены как служебные.",
          "The log labels them as padding.",
          "Журналда нөлдер қосымша толтыру деп белгіленген."
        ],
        [
          "Нет новых отсчётов входного сигнала.",
          "There are no new source samples.",
          "Кіріс сигналынан жаңа санақ жоқ."
        ]
      ],
      [
        "2",
        [
          "График подробнее, но запись сигнала по-прежнему 1 с.",
          "The display is denser, but signal observation is still just 1 s.",
          "График тығызырақ, бірақ сигнал әлі 1 с қана бақыланды."
        ],
        [
          "Число точек графика выросло без добавления сигнала.",
          "The display gains points without adding signal samples.",
          "Сигнал санақтары қосылмай, график нүктелері көбейді."
        ],
        [
          "Гладкость не равна дополнительной информации.",
          "A denser display is not extra observed information.",
          "Тығыз график қосымша бақыланған ақпарат емес."
        ]
      ],
      [
        "3",
        [
          "Добавление нулей меняет частоты генератора.",
          "Padding changes the generator frequencies.",
          "Нөл қосу генератор жиіліктерін өзгертеді."
        ],
        [
          "Настройки генератора сохранены.",
          "Generator settings stay fixed.",
          "Генератор баптаулары сақталған."
        ],
        [
          "Обработка не меняет источник.",
          "Processing does not alter the source.",
          "Өңдеу сигнал көзін өзгертпейді."
        ]
      ]
    ]
  },
  {
    "key": "transient",
    "correct": 0,
    "title": [
      "Цена длинного окна",
      "The cost of a long window",
      "Ұзақ терезенің шектеуі"
    ],
    "situation": [
      "В отдельной условной записи тон появляется лишь ненадолго.",
      "In a separate digital trace, the tone appears only briefly.",
      "Бөлек цифрлық жазбада тербеліс қысқа уақытқа ғана пайда болады."
    ],
    "newData": [
      "Длинный спектр показывает частоту, но не говорит точно, когда начался краткий фрагмент.",
      "A long-window spectrum shows frequency but not the exact start of the short burst.",
      "Ұзақ спектр жиілікті көрсетеді, бірақ қысқа үзіндінің қашан басталғанын нақты айтпайды."
    ],
    "task": [
      "Как выбрать метод под новый вопрос о времени?",
      "How should analysis change for this timing question?",
      "Уақыт туралы жаңа сұраққа талдауды қалай таңдаймыз?"
    ],
    "mechanism": [
      "Длинное окно помогает различать близкие устойчивые частоты, но теряет локализацию краткого события во времени. Для времени полезно смотреть исходную форму или более короткие последовательные окна, принимая худшее частотное разделение.",
      "Long windows help separate stable nearby frequencies but blur the timing of a brief event. Inspect the raw trace or shorter sequential windows, recognizing the loss of frequency discrimination.",
      "Ұзақ терезе жақын тұрақты жиілікті ажыратады, бірақ қысқа оқиғаның уақытын көмескі етеді. Бастапқы жазба не қысқа тізбекті терезелер уақытты көрсетеді, бірақ жиілік ажыратуы нашарлайды."
    ],
    "options": [
      [
        "1",
        [
          "Сопоставить исходный сигнал и локальные окна, указав компромисс.",
          "Compare the raw trace and local windows, stating the trade-off.",
          "Шикі жазба мен қысқа терезелерді салыстырып, шектеуді көрсету."
        ],
        [
          "Начало видно на временной записи без вывода о клинической причине.",
          "The trace shows onset without identifying a clinical cause.",
          "Уақыт жазбасы басталуды көрсетеді, клиникалық себепті емес."
        ],
        [
          "Метод выбран под величину, которую нужно измерить.",
          "The method matches the target quantity.",
          "Әдіс өлшенетін шамаға сәйкес."
        ]
      ],
      [
        "2",
        [
          "Взять только самое длинное окно для точного времени начала.",
          "Use only the longest window for exact onset.",
          "Басталу уақытын тек ең ұзақ терезеден алу."
        ],
        [
          "Спектр объединяет материал до и после начала.",
          "The spectrum pools time before and after onset.",
          "Спектр басталуға дейінгі және кейінгі бөлікті біріктіреді."
        ],
        [
          "Из глобального спектра точный старт не читается.",
          "A global spectrum does not give exact onset time.",
          "Жалпы спектрден нақты басталу оқылмайды."
        ]
      ],
      [
        "3",
        [
          "Сделать клинический вывод по частоте.",
          "Make a clinical conclusion from frequency.",
          "Жиіліктен клиникалық қорытынды жасау."
        ],
        [
          "Запись сгенерирована цифровым тренажёром.",
          "The recording is synthetic.",
          "Жазбаны цифрлық симулятор жасаған."
        ],
        [
          "Здесь нет пациента или диагностической выборки.",
          "There are no patient or diagnostic data.",
          "Пациент не диагностикалық дерек жоқ."
        ]
      ]
    ]
  }
] as const;

export function m2R28(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R28Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R28Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
