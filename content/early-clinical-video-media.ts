// Maintained source package. Indexed by module number and stable patient ID, not by patient ID alone.
import type { PatientMedia } from "./virtual-patient-batch-media";

export const earlyClinicalVideoMedia: Record<string, PatientMedia> = {
  "1/median-pattern-cortical-published": {
    "moduleId": 1,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что человек заметил первым?\nСопровождающий: В описании сказано, что при пробуждении ослабли пальцы правой руки.\nВрач: Какие именно пальцы?\nСопровождающий: Большой, указательный и средний. На изменение чувствительности он не жаловался.",
      "EN": "Clinician: What did the person first notice?\nCompanion: According to the report, several fingers in the right hand felt weak on waking.\nClinician: Which fingers?\nCompanion: The thumb, index and middle fingers. He did not report any change in sensation.",
      "KZ": "Дәрігер: Пациент ең алдымен нені байқаған?\nЕріп келген адам: Мақалада оянғанда оң қолының бірнеше саусағы әлсірегені айтылған.\nДәрігер: Қай саусақтар?\nЕріп келген адам: Бас бармақ, сұқ саусақ және ортаңғы саусақ. Сезімі өзгергенін айтпаған."
    },
    "stageId": "vp-1-median-pattern-cortical-published-pattern",
    "file": "m01-median-pattern-cortical-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Распределение не равно локализации",
        "rows": [
          "Некоторые движения, обеспечиваемые лучевым и локтевым нервами, сохранялись."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Pattern is not a proven site",
        "rows": [
          "Selected movements supplied by the radial and ulnar nerves were preserved."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Таралуы нақты орынды дәлелдемейді",
        "rows": [
          "Кәрі жілік және шынтақ жүйкелері қамтамасыз ететін кейбір қимылдар сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "1/original": {
    "moduleId": 1,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Здравствуйте. Расскажите, что вас беспокоит.\nПациент: У меня время от времени немеет кисть.\nВрач: Сначала я задам вам несколько вопросов.\nПациент: Хорошо, я отвечу.",
      "EN": "Clinician: Hello. Tell me what has brought you in.\nPatient: My hand goes numb from time to time.\nClinician: I will start by asking you a few questions.\nPatient: All right.",
      "KZ": "Дәрігер: Сәлеметсіз бе. Сізді не мазалайтынын айтып беріңізші.\nПациент: Қол басым анда-санда ұйып қалады.\nДәрігер: Алдымен сізге бірнеше сұрақ қояйын.\nПациент: Жақсы, жауап беремін."
    },
    "stageId": "vp-1-stage-3",
    "file": "m01-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Анализ распределения признаков выявил: Чувствительность снижена в I–III пальцах, V палец сохранён; сила мышц тенара слегка снижена."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "Analysis of the finding distribution revealed: Sensation is reduced in digits I–III, digit V is spared, and thenar strength is mildly reduced."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Белгілердің таралуын талдау мынаны анықтады: I–III саусақтардың сезімталдығы төмендеген, V саусақ сақталған, тенар бұлшықеттерінің күші сәл төмендеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "3/two-water-compartments-r2": {
    "moduleId": 3,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что случилось с правой рукой?\nПациент: Я вдруг не смогла как следует удержать чашку.\nВрач: Кисть заболела или изменилась её сила?\nПациент: Она стала слабее. Боли не было.",
      "EN": "Clinician: What happened with your right hand?\nPatient: I suddenly couldn’t hold my cup firmly.\nClinician: Was the hand painful, or did it feel weaker?\nPatient: It felt weaker. It didn’t hurt.",
      "KZ": "Дәрігер: Оң қолыңызға не болды?\nПациент: Кесені кенеттен нық ұстай алмай қалдым.\nДәрігер: Қолыңыз ауырды ма, әлде әлсіреп қалды ма?\nПациент: Әлсіреп қалды. Ауырған жоқ."
    },
    "stageId": "vp-3-two-water-compartments-r2-energy",
    "file": "m03-two-water-compartments-r2-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что удерживает объём клеток?",
        "rows": [
          "В модели снижается доступность кислорода и глюкозы; падает ATP, растёт внутриклеточный Na⁺, увеличивается объём отростков клеток."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What maintains cell volume?",
        "rows": [
          "In the model, oxygen and glucose availability falls; ATP decreases, intracellular Na⁺ rises and cellular processes swell."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жасуша көлемін не сақтайды?",
        "rows": [
          "Модельде оттегі мен глюкоза азаяды, ATP төмендейді, жасуша ішіндегі Na⁺ көбейіп, жасуша өсінділері ісінеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "7/adie-separate-reflex-arcs-published": {
    "moduleId": 7,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чего начнём разбор?\nСопровождающий: С опубликованного наблюдения, в котором авторы описали изменения со стороны глаз.\nВрач: Есть ли в учебной записи отдельная жалоба?\nСопровождающий: Она не приведена. Подробности появятся во время разбора.",
      "EN": "Clinician: Where should we start?\nCompanion: With a published case in which the authors describe changes involving the eyes.\nClinician: Does the teaching record give an initial complaint?\nCompanion: It does not. The details will be introduced during the case.",
      "KZ": "Дәрігер: Талдауды неден бастаймыз?\nЕріп келген адам: Авторлар көзге қатысты өзгерістерді сипаттаған жарияланымнан бастаймыз.\nДәрігер: Оқу жазбасында бастапқы шағым берілген бе?\nЕріп келген адам: Жоқ. Толық мәліметтер талдау барысында беріледі."
    },
    "stageId": "vp-7-adie-separate-reflex-arcs-published-arcs",
    "file": "m07-adie-separate-reflex-arcs-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Один синдром, две цепи",
        "rows": [
          "Сопоставьте односторонний зрачковый признак с двусторонним отсутствием ахиллова рефлекса."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "One syndrome, two circuits",
        "rows": [
          "Compare the one-sided pupil finding with bilateral loss of the Achilles reflex."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бір синдром, екі тізбек",
        "rows": [
          "Біржақты қарашық белгісін екіжақты Ахилл рефлексінің болмауымен салыстырыңыз."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/crossed-cervical-published-r1": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось?\nСопровождающий: Слабость справа постепенно усиливалась.\nВрач: Что ещё беспокоило пациента?\nСопровождающий: Болела шея, тоже справа. Травмы не было.",
      "EN": "Clinician: What changed?\nCompanion: The weakness on the right gradually got worse.\nClinician: What else was bothering the patient?\nCompanion: The neck hurt on the right, too. There had been no injury.",
      "KZ": "Дәрігер: Не өзгерді?\nЕріп келген адам: Оң жағындағы әлсіздік біртіндеп күшейді.\nДәрігер: Оны тағы не мазалады?\nЕріп келген адам: Мойнының оң жағы да ауырды. Жарақат болмаған."
    },
    "stageId": "vp-08-crossed-cervical-published-r1-localization",
    "file": "m08-crossed-cervical-published-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Почему стороны разные?",
        "rows": [
          "Слева ниже дерматома C5 чувствительность к боли и температуре была снижена. Результаты проверки вибрации и чувства положения не приведены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Why are the sides different?",
        "rows": [
          "Pain and temperature sensation were diminished on the left below the C5 dermatome. Vibration and position-sense findings were not reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Неліктен жақтары әртүрлі?",
        "rows": [
          "C5 дерматомынан төмен сол жақта ауырсыну мен температураны сезу төмендеген. Діріл мен дене бөлігінің қалпын сезу нәтижелері көрсетілмеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/original": {
    "moduleId": 8,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось после повреждения?\nПациент: Я заметил, что ощущения изменились.\nВрач: Где вы это замечаете?\nПациент: Ниже места повреждения. Разные ощущения изменились не одинаково.",
      "EN": "Clinician: What changed after the injury?\nPatient: I noticed a change in sensation.\nClinician: Where do you notice it?\nPatient: Below the injured area. Not every kind of sensation changed in the same way.",
      "KZ": "Дәрігер: Зақымданудан кейін не өзгерді?\nПациент: Сезімдерімнің өзгергенін байқадым.\nДәрігер: Ол қай жерде байқалады?\nПациент: Зақымданған тұстан төмен. Сезімнің әр түрі әрқалай өзгерді."
    },
    "stageId": "vp-8-stage-3",
    "file": "m08-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Проверка конкурирующей локализации показала: Тонкое осязание и боль нарушены по-разному из-за различий хода и перекрёста путей."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "Testing the competing localization showed: Fine touch and pain are affected differently because their pathways ascend and cross differently."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бәсекелес локализацияны тексеру мынаны көрсетті: Нәзік жанасу мен ауырсыну жолдардың өтуі және айқасуы әртүрлі болғандықтан бөлек бұзылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/two-peaks-r2": {
    "moduleId": 8,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы замечаете при движении стопы?\nПациент: Не всегда могу сказать, в какую сторону чуть повернулась левая стопа.\nВрач: В какой ситуации это особенно заметно?\nПациент: Когда не смотрю на стопу.",
      "EN": "Clinician: What do you notice when your foot moves?\nPatient: I cannot always tell which way my left foot turned slightly.\nClinician: When do you notice that particularly?\nPatient: When I am not looking at my foot.",
      "KZ": "Дәрігер: Табаныңыз қозғалғанда не байқайсыз?\nПациент: Сол табанымның қай жаққа сәл бұрылғанын әрдайым айта алмаймын.\nДәрігер: Бұл қай кезде байқалады?\nПациент: Табаныма қарамаған кезде."
    },
    "stageId": "vp-8-two-peaks-r2-interval",
    "file": "m08-two-peaks-r2-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Две точки отсчёта",
        "rows": [
          "В двух независимых усреднениях при стимуляции каждого большеберцового нерва (поясничный / корковый пик): справа 22 / 40 мс, слева 22 / 49 мс. Пики размечены одинаковым способом; это числа модели, не нормы."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two time markers",
        "rows": [
          "Two independent averages agree for each tibial nerve (lumbar / cortical peak): right 22 / 40 ms, left 22 / 49 ms. Peaks were marked the same way. These are model values, not normative cutoffs."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі уақыт белгісі",
        "rows": [
          "Әр асықты жілік жүйкесін қоздырғанда екі тәуелсіз орташалау бірдей нәтиже берді (белдік / қыртыстық шың): оң жақта 22 / 40 мс, сол жақта 22 / 49 мс. Шыңдар бірдей тәсілмен белгіленді. Бұл сандар норма емес, оқу үлгісінің мәндері."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/sacral-signal-r2": {
    "moduleId": 9,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вызвало у вас вопрос?\nПациент: После повреждения спинного мозга я увидел в карте разные записи.\nВрач: Какие именно записи вы имеете в виду?\nПациент: В одной написано «ответ есть», а в другой «ответа нет».",
      "EN": "Clinician: What raised the question for you?\nPatient: After my spinal cord injury, I noticed different notes in my chart.\nClinician: Which notes do you mean?\nPatient: One says there was a response. Another says there was no response.",
      "KZ": "Дәрігер: Сізді не ойландырды?\nПациент: Жұлын жарақатынан кейін картамда әртүрлі жазбалар барын көрдім.\nДәрігер: Қандай жазбаларды айтып тұрсыз?\nПациент: Бірінде «жауап бар», екіншісінде «жауап жоқ» деп жазылған."
    },
    "stageId": "vp-09-sacral-signal-r2-circuit",
    "file": "m09-sacral-signal-r2-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что сохранилось?",
        "rows": [
          "Местный стимул без команды: сокращение в 4 из 4 проб. Команда без местного стимула: сфинктер не сократился ни в одной из 4 проб. В двух пробах слегка напряглись ягодичные мышцы."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What still works?",
        "rows": [
          "Local stimulus without a cue: contraction in 4 of 4 trials. Cue without local stimulation: no sphincter contraction in 4 trials. Slight gluteal activation occurred in two trials."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Не сақталған?",
        "rows": [
          "Нұсқаусыз жергілікті стимул: 4 сынаманың төртеуінде де жиырылу болды. Жергілікті стимулсыз нұсқау: 4 сынамада да сфинктер жиырылмады. Екі сынамада бөксе бұлшықеттері сәл керілді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/crossed-signs-r1": {
    "moduleId": 10,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вас сейчас беспокоит?\nПациент: Мне стало трудно двигать рукой и ногой справа.\nВрач: Ещё какие-то изменения заметили?\nПациент: Да. Лицо стало асимметричным.",
      "EN": "Clinician: What is bothering you now?\nPatient: It has become difficult to move my right arm and leg.\nClinician: Have you noticed any other change?\nPatient: Yes. My face has become uneven.",
      "KZ": "Дәрігер: Қазір сізді не мазалайды?\nПациент: Оң қолым мен аяғымды қозғалту қиындап кетті.\nДәрігер: Басқа өзгеріс байқадыңыз ба?\nПациент: Иә. Бетімнің екі жағы бірдей көрінбей қалды."
    },
    "stageId": "vp-10-crossed-signs-r1-localize",
    "file": "m10-crossed-signs-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Локализация",
        "rows": [
          "Слева пациент хуже морщит лоб, неплотно закрывает глаз; угол рта опущен. Правая рука и правая нога слабее левых."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Localization",
        "rows": [
          "On the left, forehead wrinkling and eye closure are weak, and the corner of the mouth droops. The right arm and leg are weaker than the left."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Зақым орнын анықтау",
        "rows": [
          "Сол жақта маңдайды қыртыстандыру және көзді жұму әлсіреген, ауыз бұрышы салбыраған. Оң қол мен оң аяқ сол жақтағыдан әлсіз."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/original": {
    "moduleId": 11,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вам трудно сделать?\nПациент: Действия, где нужно сделать несколько движений подряд.\nВрач: Что именно не получается?\nПациент: Сбиваюсь с последовательности движений.",
      "EN": "Clinician: What do you have trouble doing?\nPatient: Things that take several movements in a row.\nClinician: Which part is difficult?\nPatient: I lose track of the order of the movements.",
      "KZ": "Дәрігер: Не істеу қиын?\nПациент: Бірнеше қимылды қатарынан жасау керек істер қиындады.\nДәрігер: Нақты қай тұсы қиын?\nПациент: Қимылдардың ретінен жаңылып қаламын."
    },
    "stageId": "vp-11-stage-3",
    "file": "m11-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Проверка конкурирующей локализации показала: Простая команда выполняется лучше, чем целенаправленная серия движений."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "Testing the competing localization showed: A simple command is performed better than a goal-directed movement sequence."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бәсекелес локализацияны тексеру мынаны көрсетті: Қарапайым бұйрық мақсатты қимылдар тізбегіне қарағанда жақсы орындалады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/reaching-without-hand-vision": {
    "moduleId": 11,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что становится трудным, когда вы тянетесь к цели?\nПациент: Если не вижу руку, она часто проходит мимо.\nВрач: А кисть получается крепко сжать?\nПациент: Да, сжать кисть могу. Трудность возникает именно когда тянусь и не вижу руку.",
      "EN": "Clinician: What gets difficult when you reach for a target?\nPatient: When I can’t see my hand, I often miss it.\nClinician: Can you still make a firm fist?\nPatient: Yes, I can. The trouble is reaching when I can’t see my hand.",
      "KZ": "Дәрігер: Нысанаға қол созғанда не қиындайды?\nПациент: Қолымды көрмесем, жиі мүлт кетемін.\nДәрігер: Ал жұдырығыңызды қатты түйе аласыз ба?\nПациент: Иә, түйе аламын. Қолымды көрмей созғанда қиын."
    },
    "stageId": "vp-11-reaching-without-hand-vision-online",
    "file": "m11-reaching-without-hand-vision-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Курсор во время движения",
        "rows": [
          "Конечная ошибка в вымышленных записях: 6 см без курсора, 4 см с предпросмотром, 2 см с непрерывным курсором. Диапазоны длительности проб сопоставимы."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Cursor during movement",
        "rows": [
          "Fictional mean endpoint errors: 6 cm without a cursor, 4 cm with preview, 2 cm with continuous cursor. Trial durations are comparable."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қимыл кезінде көрінетін меңзер",
        "rows": [
          "Ойдан шығарылған орташа соңғы қате: меңзерсіз 6 см, алдын ала көргенде 4 см, меңзер үздіксіз көрінсе 2 см. Сынама ұзақтықтары шамалас."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/caudate-hemichorea-published": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что описано как повод для обращения?\nСопровождающий: В истории отмечены слабость и необычные движения.\nВрач: С какой стороны это наблюдалось?\nСопровождающий: Справа. Движения были непроизвольными.",
      "EN": "Clinician: What does the account describe as the reason for presentation?\nCompanion: It mentions weakness and unusual movements.\nClinician: On which side were they observed?\nCompanion: On the right. The movements were involuntary.",
      "KZ": "Дәрігер: Жазбада жүгінуге не себеп болғаны айтылған?\nЕріп келген адам: Әлсіздік пен әдеттен тыс қимылдар көрсетілген.\nДәрігер: Олар қай жақта байқалған?\nЕріп келген адам: Оң жақта. Қимылдар еріксіз болған."
    },
    "stageId": "vp-12-caudate-hemichorea-published-laterality",
    "file": "m12-caudate-hemichorea-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Очаг слева, движения справа",
        "rows": [
          "МРТ показала острый очаг в левом хвостатом ядре: диффузия ограничена, а сигнал на карте ADC снижен."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Left lesion, right movements",
        "rows": [
          "MRI showed an acute lesion in the left caudate nucleus: diffusion was restricted, with reduced signal on the ADC map."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ошақ сол жақта, қимыл оң жақта",
        "rows": [
          "МРТ сол жақ құйрықты ядрода жедел ошақты көрсетті: диффузия шектелген, ADC картасындағы сигнал төмендеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/original": {
    "moduleId": 12,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось в ваших движениях?\nПациент: Я стал двигаться медленнее.\nВрач: Когда вы это особенно замечаете?\nПациент: Когда собираюсь пойти: сделать первый шаг стало труднее.",
      "EN": "Clinician: What has changed about how you move?\nPatient: I’ve started moving more slowly.\nClinician: When do you notice that most?\nPatient: When I set off: taking the first step has become harder.",
      "KZ": "Дәрігер: Қимылыңызда не өзгерді?\nПациент: Бұрынғыдан баяу қимылдай бастадым.\nДәрігер: Мұны әсіресе қай кезде байқайсыз?\nПациент: Жүре бастағанда: алғашқы қадамды жасау қиындап кетті."
    },
    "stageId": "vp-12-stage-3",
    "file": "m12-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Карта сохранных и нарушенных функций показывает: Выявляются брадикинезия и трудность автоматического запуска при относительной сохранности чувствительности."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "The map of impaired and preserved functions shows: Bradykinesia and impaired automatic initiation are found with relative sensory preservation."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бұзылған және сақталған қызметтер картасы мынаны көрсетеді: Сезімталдық салыстырмалы сақталып, брадикинезия және автоматты бастаудың қиындауы анықталады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/cerebellar-network-published": {
    "moduleId": 13,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С какими жалобами начинается случай?\nСопровождающий: В публикации описано головокружение.\nВрач: Была ли ещё жалоба?\nСопровождающий: Да, отмечалось ухудшение памяти.",
      "EN": "Clinician: What symptoms open the case?\nCompanion: The published case describes dizziness.\nClinician: Was anything else reported?\nCompanion: Yes, memory had also worsened.",
      "KZ": "Дәрігер: Жағдай қандай шағымнан басталады?\nЕріп келген адам: Жарияланымда бас айналу сипатталған.\nДәрігер: Басқа шағым болды ма?\nЕріп келген адам: Иә, есте сақтау қабілетінің нашарлауы да айтылған."
    },
    "stageId": "vp-13-cerebellar-network-published-baseline-cognition",
    "file": "m13-cerebellar-network-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Когнитивные данные в начале",
        "rows": [
          "При исходной оценке авторы получили 86/100 по ACE-III и 94/120 по шкале мозжечкового когнитивно-аффективного синдрома (CCAS). Один пункт CCAS не пройден. Исходная ASL-МРТ не выявила нарушений корковой перфузии."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Baseline cognitive findings",
        "rows": [
          "Baseline testing yielded 86/100 on ACE-III and 94/120 on the cerebellar cognitive affective syndrome scale (CCAS), with one CCAS item failed. Baseline ASL MRI did not show cortical perfusion abnormalities."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бастапқы когнитивтік нәтижелер",
        "rows": [
          "Бастапқы бағалауда ACE-III бойынша 86/100, мишықтық когнитивтік-аффективтік синдром (CCAS) шкаласы бойынша 94/120 балл алынды. CCAS-тың бір тапсырмасы орындалмаған. Бастапқы ASL-МРТ ми қыртысы перфузиясының ауытқуын көрсетпеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/original": {
    "moduleId": 13,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы замечаете, когда тянетесь за предметом?\nПациент: Рука отклоняется в сторону.\nВрач: Что происходит дальше?\nПациент: Приходится несколько раз поправлять движение.",
      "EN": "Clinician: What do you notice when you reach for something?\nPatient: My hand veers off course.\nClinician: What happens next?\nPatient: I have to correct the movement several times.",
      "KZ": "Дәрігер: Бір нәрсеге қол созғанда не байқайсыз?\nПациент: Қолым басқа жаққа ауып кетеді.\nДәрігер: Содан кейін не болады?\nПациент: Қимылды бірнеше рет түзетуге тура келеді."
    },
    "stageId": "vp-13-stage-3",
    "file": "m13-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Анализ распределения признаков выявил: Сила достаточна, но точность, темп и согласование движений нарушены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "Analysis of the finding distribution revealed: Strength is adequate, but movement accuracy, timing, and coordination are impaired."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Белгілердің таралуын талдау мынаны анықтады: Күш жеткілікті, бірақ қимыл дәлдігі, ырғағы және үйлесімі бұзылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "16/vmfrontal-knowledge-action-published": {
    "moduleId": 16,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какую трудность описали авторы?\nСопровождающий: У человека были стойкие трудности с повседневными обязанностями.\nВрач: В каких обстоятельствах это замечали?\nСопровождающий: И в личной жизни, и на работе. В статьях эти наблюдения сопоставили с формальными заданиями.",
      "EN": "Clinician: What difficulties did the authors describe?\nCompanion: The person had ongoing difficulties managing everyday responsibilities.\nClinician: Where did those difficulties show up?\nCompanion: Both in personal life and at work. The studies compared these observations with formal tasks.",
      "KZ": "Дәрігер: Авторлар қандай қиындықты сипаттаған?\nЕріп келген адам: Пациент күнделікті міндеттерін орындауда ұзақ уақыт қиналған.\nДәрігер: Бұл қай кезде байқалған?\nЕріп келген адам: Жеке өмірінде де, жұмысында да. Мақалаларда бұл бақылауларды арнайы тапсырмалармен салыстырған."
    },
    "stageId": "vp-16-vmfrontal-knowledge-action-published-outcomes",
    "file": "m16-vmfrontal-knowledge-action-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Знание последствий и выбор",
        "rows": [
          "В структурированных задачах участник мог предвидеть последствия вариантов и успешно справлялся с заданиями на моральное рассуждение."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Knowing consequences versus choosing",
        "rows": [
          "In structured tasks, the participant could project consequences of options and performed well on moral reasoning tasks."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Салдарды білу және таңдау",
        "rows": [
          "Құрылымдалған тапсырмаларда қатысушы нұсқалардың салдарын болжай алған және моральдық пайымдау тапсырмаларын жақсы орындаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/face-identity-published-r1": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как началось это наблюдение?\nСопровождающий: Взрослого человека обследовали после повреждения мозга.\nВрач: О чём были задания?\nСопровождающий: Нужно было различать отдельные изображения. Лица рассматривались отдельно от других изображений.",
      "EN": "Clinician: What was the context for this assessment?\nCompanion: An adult was assessed after a brain injury.\nClinician: What did the tasks involve?\nCompanion: Distinguishing individual images. Faces were assessed separately from other images.",
      "KZ": "Дәрігер: Бұл тексеру қандай жағдайда жүргізілді?\nЕріп келген адам: Ми зақымданғаннан кейін ересек адам тексерілді.\nДәрігер: Тапсырмалар не туралы болды?\nЕріп келген адам: Жеке суреттерді ажырату керек болды. Беттер басқа суреттерден бөлек қарастырылды."
    },
    "stageId": "vp-18-face-identity-published-r1-dissociation",
    "file": "m18-face-identity-published-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Лица и другие объекты",
        "rows": [
          "В отдельной задаче с плавно изменёнными изображениями лиц различение конкретных лиц было нарушено."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Faces and other objects",
        "rows": [
          "A separate experiment using morphed faces found impaired individual face recognition."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Беттер және басқа заттар",
        "rows": [
          "Бейнелері біртіндеп өзгертілген беттермен бөлек жүргізілген сынамада нақты беттерді ажырату бұзылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/original": {
    "moduleId": 18,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что после того случая стало делать труднее?\nПациент: Мне трудно назвать знакомые предметы.\nВрач: А когда к вам обращаются, вы понимаете сказанное?\nПациент: Да. И привычные дела я по-прежнему делаю сам.",
      "EN": "Clinician: What has been harder to do since the episode?\nPatient: I have trouble naming familiar objects.\nClinician: When someone speaks to you, do you understand them?\nPatient: Yes. I also still manage my usual activities on my own.",
      "KZ": "Дәрігер: Сол жағдайдан кейін не істеу қиындады?\nПациент: Таныс заттардың атауын айту қиын болып жүр.\nДәрігер: Біреу сөйлегенде, айтқанын түсінесіз бе?\nПациент: Иә. Үйреншікті істерімді де әлі өзім атқарамын."
    },
    "stageId": "vp-18-stage-3",
    "file": "m18-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Карта сохранных и нарушенных функций показывает: При назывании десяти предметов допущено семь ошибок; простые движения правой рукой, различение прикосновения и узнавание самих предметов сохранены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "The map of impaired and preserved functions shows: Seven errors occur when naming ten objects; simple right-hand movements, touch discrimination, and recognition of the objects themselves are preserved."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бұзылған және сақталған қызметтер картасы мынаны көрсетеді: Он затты атағанда жеті қате жіберілді; оң қолдың қарапайым қимылдары, жанасуды ажырату және заттардың өзін тану сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/touch-temperature-published-r1": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С какой жалобы начинается случай?\nСопровождающий: В публикации описана боль в левой половине тела.\nВрач: Она появилась сразу?\nСопровождающий: Нет. Боль стала появляться позже, на третьей неделе.",
      "EN": "Clinician: What complaint opens the case?\nCompanion: The published case describes pain on the left side of the body.\nClinician: Did the pain start right away?\nCompanion: No. It began later, during the third week.",
      "KZ": "Дәрігер: Жағдай қандай шағымнан басталады?\nЕріп келген адам: Жарияланымда дененің сол жақ жартысы ауырғаны сипатталған.\nДәрігер: Ауырсыну бірден басталды ма?\nЕріп келген адам: Жоқ. Ол кейін, үшінші аптада пайда болды."
    },
    "stageId": "vp-19-touch-temperature-published-r1-dissociation",
    "file": "m19-touch-temperature-published-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два ответа на разные стимулы",
        "rows": [
          "Слева тепло и прохлада ощущались слабее, как и боль от более выраженного нагревания и охлаждения."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Different inputs, different responses",
        "rows": [
          "Warmth and cool were less detectable on the left; sensitivity to heat and cold pain was also reduced."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Әртүрлі стимул, әртүрлі жауап",
        "rows": [
          "Сол жақта жылылық пен салқындық та, күштірек қыздыру мен салқындатудан болатын ауырсыну да әлсіз сезілген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/blindsight-route-published": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Чего касается история обращения?\nСопровождающий: Трудностей со зрением.\nВрач: Что рассматривали авторы наряду со зрением?\nСопровождающий: Как человек ориентируется в пространстве.",
      "EN": "Clinician: What was the case about?\nCompanion: Difficulties with vision.\nClinician: Apart from vision, what did the authors consider?\nCompanion: How the person got around in space.",
      "KZ": "Дәрігер: Бұл жағдай не туралы?\nЕріп келген адам: Көру қиындығы туралы.\nДәрігер: Авторлар көруден бөлек нені қарастырған?\nЕріп келген адам: Адамның кеңістікте қалай бағдарланатынын."
    },
    "stageId": "vp-20-blindsight-route-published-corridor",
    "file": "m20-blindsight-route-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Маршрут среди препятствий",
        "rows": [
          "В описанной пробе участник прошёл коридор без трости и ведущего. Исследователь следовал позади для безопасности. Столкновений с препятствиями не было."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A route through obstacles",
        "rows": [
          "In the reported trial, the participant walked down a corridor without a cane or guide. A researcher followed as a safety precaution. No collision with an obstacle occurred."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Кедергілер арасындағы бағыт",
        "rows": [
          "Сипатталған сынамада қатысушы дәлізден таяқсыз және жетектеушісіз өтті. Қауіпсіздік үшін зерттеуші артынан ерді. Кедергілерге соқтығысу болмады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/missing-corner-r2": {
    "moduleId": 20,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: В какой ситуации вы замечаете трудность?\nПациент: Когда смотрю в середину панели, иногда пропускаю значок в нижнем углу.\nВрач: Что происходит, если перевести взгляд на значок?\nПациент: Тогда я могу его прочитать.",
      "EN": "Clinician: When do you notice the problem?\nPatient: When I look at the middle of the panel, I sometimes miss an icon in a bottom corner.\nClinician: What happens if you look directly at the icon?\nPatient: Then I can read it.",
      "KZ": "Дәрігер: Қиындық қай кезде байқалады?\nПациент: Тақтаның ортасына қарағанда, төменгі бұрыштағы таңбаны кейде байқамай қаламын.\nДәрігер: Таңбаның өзіне қарасаңыз ше?\nПациент: Онда оны оқи аламын."
    },
    "stageId": "vp-20-missing-corner-r2-competition",
    "file": "m20-missing-corner-r2-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Проба на конкуренцию",
        "rows": [
          "На двух повторных картах с надёжной фиксацией взора каждый глаз отдельно пропускает мишени в одном и том же секторе: ниже и правее точки фиксации. В правом верхнем секторе мишени видны."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Test for competition",
        "rows": [
          "On two repeat maps with reliable fixation, each eye tested on its own misses targets in the same sector: below and to the right of fixation. Targets in the upper right sector are detected."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бәсекелес нысаналар сынамасы",
        "rows": [
          "Көзқарас тұрақты бекітілген екі қайталама картада әр көз жеке тексерілгенде бір сектордағы нысаналарды байқамайды: қарау нүктесінен төмен және оң жақта. Жоғарғы оң сектордағы нысаналар көрінеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/original": {
    "moduleId": 20,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как бы вы описали изменение зрения?\nПациент: Я вижу то, что прямо передо мной, но часть картины пропадает.\nВрач: Пропадает вся картина или только её часть?\nПациент: Только часть. Остальное я вижу.",
      "EN": "Clinician: How would you describe the change in your vision?\nPatient: I can see what is straight ahead, but part of the view is missing.\nClinician: Is the entire view gone, or just one part?\nPatient: Only part of it. I can see the rest.",
      "KZ": "Дәрігер: Көруіңіздегі өзгерісті қалай сипаттар едіңіз?\nПациент: Тура алдымдағыны көремін, бірақ көріністің бір бөлігі көрінбей қалады.\nДәрігер: Көрініс түгел жоғала ма, әлде бір бөлігі ғана ма?\nПациент: Бір бөлігі ғана. Қалғанын көремін."
    },
    "stageId": "vp-20-stage-3",
    "file": "m20-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Проверка конкурирующей локализации показала: Распределение дефекта помогает отличить поражение сетчатки, зрительного нерва, хиазмы и ретрохиазмальных путей."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "Testing the competing localization showed: The defect pattern helps distinguish retinal, optic-nerve, chiasmal, and retrochiasmal lesions."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бәсекелес локализацияны тексеру мынаны көрсетті: Ақау үлгісі торқабық, көру жүйкесі, хиазма және хиазмадан кейінгі жол зақымдарын ажыратуға көмектеседі."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/flavor-without-aroma-r1": {
    "moduleId": 21,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы стали замечать во время еды?\nПациент: Почти не ощущаю привычного аромата еды.\nВрач: Что при этом вы по-прежнему ощущаете?\nПациент: Сладкое я всё ещё чувствую.",
      "EN": "Clinician: What have you noticed when you eat?\nPatient: I can hardly sense the familiar aroma of food anymore.\nClinician: What can you still pick up?\nPatient: I can still taste sweetness.",
      "KZ": "Дәрігер: Тамақ ішкенде не байқадыңыз?\nПациент: Тамақтың үйреншікті хош иісін сезбеймін деуге болады.\nДәрігер: Нені әлі де сезесіз?\nПациент: Тәтті дәмді әлі сеземін."
    },
    "stageId": "vp-21-flavor-without-aroma-r1-nose",
    "file": "m21-flavor-without-aroma-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Запах через нос",
        "rows": [
          "Среди стандартных пахучих образцов Айжан часто ошибается при выборе названия. Цвет упаковки скрыт."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Odor through the nose",
        "rows": [
          "Aizhan often chooses the wrong name for standard odors. The packaging color is concealed."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Мұрын арқылы иіс сезу",
        "rows": [
          "Айжан стандартты иіс үлгілерінің атауын таңдағанда жиі қателеседі. Қаптаманың түсі жасырылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/original": {
    "moduleId": 21,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы заметили?\nПациент: Мне стало труднее сохранять равновесие.\nВрач: В каких условиях это особенно заметно?\nПациент: В темноте.",
      "EN": "Clinician: What have you noticed?\nPatient: It has become harder to keep my balance.\nClinician: When is it most noticeable?\nPatient: In the dark.",
      "KZ": "Дәрігер: Нені байқадыңыз?\nПациент: Тепе-теңдікті сақтау қиындады.\nДәрігер: Қай кезде көбірек байқалады?\nПациент: Қараңғыда."
    },
    "stageId": "vp-21-stage-3",
    "file": "m21-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Карта сохранных и нарушенных функций показывает: Зрительная компенсация помогает при открытых глазах, а вестибулярные и проприоцептивные сигналы требуют отдельной проверки."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "The map of impaired and preserved functions shows: Visual compensation helps with eyes open, while vestibular and proprioceptive signals require separate testing."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бұзылған және сақталған қызметтер картасы мынаны көрсетеді: Көз ашық кезде көру компенсациясы көмектеседі, ал вестибулярлық және проприоцептивтік сигналдарды бөлек тексеру керек."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/published-auditory-dissociation": {
    "moduleId": 21,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что в истории сказано о слухе?\nСопровождающий: Отмечены трудности со слухом справа.\nВрач: Какие вопросы здесь важно не смешивать?\nСопровождающий: Как человек слышит звуки и как различает речь.",
      "EN": "Clinician: What does the history say about hearing?\nCompanion: It notes hearing difficulties on the right.\nClinician: What two questions should we keep separate?\nCompanion: How the person hears sounds and how they recognize speech.",
      "KZ": "Дәрігер: Анамнезде есту туралы не айтылған?\nЕріп келген адам: Оң жақтағы есту қиындығы аталған.\nДәрігер: Қай екі сұрақты бөлек қараған дұрыс?\nЕріп келген адам: Адамның дыбысты қалай еститінін және сөйлеуді қалай ажырататынын."
    },
    "stageId": "vp-21-published-auditory-dissociation-meaning",
    "file": "m21-published-auditory-dissociation-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что означает эмиссия",
        "rows": [
          "Отоакустическая эмиссия регистрировалась."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Meaning of emissions",
        "rows": [
          "Otoacoustic emissions were present."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Эмиссияның мағынасы",
        "rows": [
          "Отоакустикалық эмиссия тіркелген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/vestibular-caloric-conversion-published": {
    "moduleId": 21,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело человека на обследование?\nСопровождающий: В статье описан острый приступ головокружения.\nВрач: О какой ещё жалобе упомянули?\nСопровождающий: Во время приступа было трудно сохранять равновесие.",
      "EN": "Clinician: What brought the person in for assessment?\nCompanion: The report describes a sudden episode of vertigo.\nClinician: What other difficulty was mentioned?\nCompanion: It was hard to keep their balance during the episode.",
      "KZ": "Дәрігер: Пациент тексеруге не себепті жүгінген?\nЕріп келген адам: Мақалада бас айналудың кенет басталғаны сипатталған.\nДәрігер: Тағы қандай қиындық айтылған?\nЕріп келген адам: Сол кезде тепе-теңдікті сақтау қиын болған."
    },
    "stageId": "vp-21-vestibular-caloric-conversion-published-otolith",
    "file": "m21-vestibular-caloric-conversion-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два вызванных ответа",
        "rows": [
          "Глазной вестибулярный вызванный миогенный потенциал (оВВМП) был меньше при стимуляции левого уха; шейные потенциалы (шВВМП) были в норме."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two evoked responses",
        "rows": [
          "The ocular vestibular evoked myogenic potential (oVEMP) was smaller with left-ear stimulation; cervical VEMPs (cVEMPs) were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Шақырылған екі жауап",
        "rows": [
          "Сол құлақты қоздырғанда көздің вестибулярлық шақырылған миогендік потенциалы (oVEMP) төмен болды; мойын потенциалдары (cVEMP) қалыпты болды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/sweat-reflex-r2": {
    "moduleId": 22,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: В какой обстановке вы замечаете изменение?\nПациент: Когда нахожусь в жарком помещении.\nВрач: Что именно вы замечаете?\nПациент: Левая половина туловища остаётся сухой.",
      "EN": "Clinician: In what setting do you notice the change?\nPatient: When I am in a hot room.\nClinician: What exactly do you notice?\nPatient: The left side of my torso stays dry.",
      "KZ": "Дәрігер: Өзгерісті қандай жағдайда байқайсыз?\nПациент: Ыстық бөлмеде болғанда.\nДәрігер: Нақты не байқайсыз?\nПациент: Денемнің сол жақ бөлігі құрғақ күйінде қалады."
    },
    "stageId": "vp-22-sweat-reflex-r2-path",
    "file": "m22-sweat-reflex-r2-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два ответа",
        "rows": [
          "Местный аксон-рефлекторный ответ зарегистрирован с обеих сторон, включая сухой участок."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two responses",
        "rows": [
          "A local axon-reflex sweat response is recorded on both sides, including the dry patch."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі жауап",
        "rows": [
          "Жергілікті аксон-рефлекстік терлеу екі жақта да, соның ішінде құрғақ аймақта да тіркелді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/daytime-tone-published-r1": {
    "moduleId": 24,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось со сном?\nСопровождающий: Днём очень клонит в сон, а ночью сон часто прерывается.\nВрач: Были и другие эпизоды?\nСопровождающий: Да, иногда человек внезапно теряет опору и оседает. Это длится недолго.",
      "EN": "Clinician: What has changed about sleep?\nCompanion: There’s pronounced sleepiness during the day, and sleep is broken at night.\nClinician: Have there been any other episodes?\nCompanion: Yes. At times they suddenly lose support and slump. It’s brief.",
      "KZ": "Дәрігер: Ұйқысына қатысты не өзгерді?\nЕріп келген адам: Күндіз қатты ұйқысы келеді, түнгі ұйқысы жиі бөлінеді.\nДәрігер: Бұдан басқа жағдайлар болды ма?\nЕріп келген адам: Иә, кейде кенет бойын ұстай алмай, төмен түсіп кетеді. Бұл ұзаққа созылмайды."
    },
    "stageId": "vp-24-daytime-tone-published-r1-latency",
    "file": "m24-daytime-tone-published-r1-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что показывает дневной тест?",
        "rows": [
          "Дневной тест множественной латентности сна (MSLT) показал короткие латентности засыпания и эпизоды раннего входа в REM-сон (SOREM)."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What does the daytime test show?",
        "rows": [
          "The Multiple Sleep Latency Test (MSLT) showed short sleep latencies and episodes of early entry into REM sleep (SOREM)."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Күндізгі сынама нені көрсетеді?",
        "rows": [
          "Күндізгі ұйқы латенттілігін бірнеше рет өлшеу сынамасы (MSLT) ұйықтап кету уақытының қысқа болғанын және REM ұйқысына ерте өту эпизодтарын (SOREM) көрсетті."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/original": {
    "moduleId": 24,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вас беспокоит утром?\nПациент: После нескольких поздних засыпаний утром сильно хочется спать.\nВрач: А в выходной время сна такое же?\nПациент: Нет. В выходной режим сна смещается.",
      "EN": "Clinician: What is bothering you in the morning?\nPatient: After falling asleep late several times, I feel very sleepy in the morning.\nClinician: Is your sleep schedule the same on days off?\nPatient: No. My sleep timing shifts on days off.",
      "KZ": "Дәрігер: Таңертең сізді не мазалайды?\nПациент: Бірнеше рет кеш ұйықтағаннан кейін таңертең қатты ұйқым келеді.\nДәрігер: Демалыс күні ұйқы уақытыңыз өзгермей ме?\nПациент: Жоқ. Демалыс күні ұйқы уақыты ауысады."
    },
    "stageId": "vp-24-stage-3",
    "file": "m24-original-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как это объяснить",
        "rows": [
          "Карта сохранных и нарушенных функций показывает: Картина зависит и от накопленного давления сна, и от циркадной фазы."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How to explain it",
        "rows": [
          "The map of impaired and preserved functions shows: The pattern depends on both accumulated sleep pressure and circadian phase."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қалай түсіндіру керек",
        "rows": [
          "Бұзылған және сақталған қызметтер картасы мынаны көрсетеді: Көрініс жиналған ұйқы қысымына да, циркадтық фазаға да тәуелді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  }
};
