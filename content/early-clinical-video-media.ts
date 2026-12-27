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
  },
  "1/objects-on-the-desk": {
    "moduleId": 1,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какие перемены вы замечаете в повседневных делах?\nСопровождающий: После травмы он часто прерывает то, что начал.\nВрач: Что может его отвлечь?\nСопровождающий: Случайный предмет. Например, расчёска на столе.",
      "EN": "Clinician: What has changed in everyday activities?\nCompanion: Since the injury, he often stops in the middle of what he started.\nClinician: What might distract him?\nCompanion: An object that happens to be there, like a comb on the table.",
      "KZ": "Дәрігер: Күнделікті істерде қандай өзгеріс байқадыңыз?\nЕріп келген адам: Жарақаттан кейін бастаған ісін жиі үзіп кетеді.\nДәрігер: Оның назарын не бұрады?\nЕріп келген адам: Кездейсоқ зат. Мысалы, үстелдегі тарақ."
    },
    "stageId": "vp-1-objects-on-the-desk-switch",
    "file": "m01-objects-on-the-desk-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Видимый предмет",
        "rows": [
          "С видимой расчёской пациент перебивает беседу и использует её; убранный предмет больше не отвлекает, беседа продолжается."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A visible object",
        "rows": [
          "With the comb visible he interrupts to use it; after removal the conversation resumes."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көрінетін зат",
        "rows": [
          "Тарақ көрінгенде пациент әңгімені бөліп, оны қолданады; зат алынғанда әңгіме жалғасады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "1/the-unmoved-sleeve": {
    "moduleId": 1,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: В какой бытовой ситуации заметили трудность?\nСопровождающий: Когда он одевается.\nВрач: Что происходит с рукой в этот момент?\nСопровождающий: Он говорит, что уже поднял левую руку, но она остаётся внизу.",
      "EN": "Clinician: In what everyday situation did you notice the difficulty?\nCompanion: While he was getting dressed.\nClinician: What happens to his arm then?\nCompanion: He says he has already lifted his left arm, but it stays down.",
      "KZ": "Дәрігер: Күнделікті өмірде қиындық қай кезде байқалды?\nЕріп келген адам: Киініп жатқанда.\nДәрігер: Сол сәтте қолы не істейді?\nЕріп келген адам: Сол қолымды көтердім дейді, бірақ қолы төменде қалады."
    },
    "stageId": "vp-1-the-unmoved-sleeve-compare",
    "file": "m01-the-unmoved-sleeve-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Отчёт и положение",
        "rows": [
          "Пациент уверен, что поднял руку; левая рука осталась на опоре."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Report and position",
        "rows": [
          "He is sure he lifted it; his left arm stayed on the support."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Айтқаны мен қалпы",
        "rows": [
          "Ол қолды көтергеніне сенеді; сол қол тіректе қалды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "1/two-hands-one-zip": {
    "moduleId": 1,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вам трудно делать руками?\nПациент: Когда застёгиваю молнию, пальцы руки, которая её держит, двигаются вместе с пальцами другой руки.\nВрач: Давно вы это замечаете?\nПациент: С детства. Хуже не стало.",
      "EN": "Clinician: What is difficult to do with your hands?\nPatient: When I zip up a jacket, the fingers holding the zipper move along with the other hand’s fingers.\nClinician: How long have you noticed this?\nPatient: Since childhood. It has not got worse.",
      "KZ": "Дәрігер: Қолмен не істеу қиын?\nПациент: Сыдырманы жапқанда оны ұстап тұрған қолымның саусақтары екінші қолымның саусақтарымен бірге қозғалады.\nДәрігер: Мұны қашаннан бері байқайсыз?\nПациент: Бала кезімнен. Күшейген жоқ."
    },
    "stageId": "vp-1-two-hands-one-zip-emg",
    "file": "m01-two-hands-one-zip-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Без контакта",
        "rows": [
          "Кисти не соприкасаются; вместе с правой активируются соответствующие мышцы левой."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "No contact",
        "rows": [
          "The hands do not touch; matching left-hand muscles activate alongside the right."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жанаспай",
        "rows": [
          "Қолдар жанаспайды; оң қолмен қатар сол қолдың сәйкес бұлшықеттері белсенеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "2/a-note-in-the-eeg": {
    "moduleId": 2,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вас беспокоит?\nПациент: У меня бывают короткие приступы головокружения.\nВрач: В карте есть запись ЭЭГ. Когда её делали?\nПациент: Её делали между этими эпизодами.",
      "EN": "Clinician: What has been bothering you?\nPatient: I get brief spells of dizziness.\nClinician: There’s an EEG in your chart. When was it recorded?\nPatient: It was done between those spells.",
      "KZ": "Дәрігер: Сізді не мазалайды?\nПациент: Кейде басым қысқа уақыт айналып кетеді.\nДәрігер: Картаңызда ЭЭГ жазбасы бар. Ол қашан түсірілген?\nПациент: Сол жағдайлардың арасында түсірілген."
    },
    "stageId": "vp-2-a-note-in-the-eeg-map",
    "file": "m02-a-note-in-the-eeg-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два документа",
        "rows": [
          "На ЭЭГ изменённый фон расположен над этой зоной."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two records",
        "rows": [
          "The altered EEG background overlies that area."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі құжат",
        "rows": [
          "ЭЭГ-де өзгерген фон осы аймақ үстінде."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "2/the-repeating-mark": {
    "moduleId": 2,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело вас на приём?\nПациент: Беспокоят короткие паузы.\nВрач: В каких ситуациях вы их замечаете?\nПациент: Во время разговора.",
      "EN": "Clinician: What brought you in?\nPatient: I am concerned about brief pauses.\nClinician: When do you notice them?\nPatient: During conversations.",
      "KZ": "Дәрігер: Қабылдауға не себеп болды?\nПациент: Қысқа үзілістер мазалайды.\nДәрігер: Оларды қай кезде байқайсыз?\nПациент: Әңгімелескен кезде."
    },
    "stageId": "vp-2-the-repeating-mark-lock",
    "file": "m02-the-repeating-mark-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Отметки и ритм",
        "rows": [
          "Все 12 острых отметок совпадают с 12 QRS, включая два более коротких интервала."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Marks and rhythm",
        "rows": [
          "All 12 sharp marks coincide with 12 QRS complexes, including two shorter intervals."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Белгі мен ырғақ",
        "rows": [
          "12 өткір белгі 12 QRS-пен, соның ішінде екі қысқа аралықпен сәйкес."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "2/two-spells-one-chart": {
    "moduleId": 2,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Эти эпизоды у вас всегда одинаковые?\nПациент: Нет. Иногда я внезапно перестаю говорить.\nВрач: А как выглядят другие эпизоды?\nПациент: Руки двигаются неритмично, и это длится дольше.",
      "EN": "Clinician: Are these episodes always the same?\nPatient: No. Sometimes I suddenly stop speaking.\nClinician: What are the other episodes like?\nPatient: My hands move irregularly, and those episodes last longer.",
      "KZ": "Дәрігер: Бұл ұстамалар әрдайым бірдей өте ме?\nПациент: Жоқ. Кейде кенеттен сөйлей алмай қаламын.\nДәрігер: Ал басқа ұстамалар қалай өтеді?\nПациент: Қолдарым бір ырғақсыз қимылдайды, бұл ұзағырақ созылады."
    },
    "stageId": "vp-2-two-spells-one-chart-compare",
    "file": "m02-two-spells-one-chart-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два электрических контекста",
        "rows": [
          "При остановке речи височная ритмичная активность меняет частоту и распространение. При длительных движениях такого развития на читаемых каналах нет."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two electrical contexts",
        "rows": [
          "During speech arrest a temporal rhythm evolves in frequency and spread. That evolution is absent on readable channels during prolonged movements."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі электрлік жағдай",
        "rows": [
          "Сөйлеу үзілгенде самайлық ырғақтың жиілігі мен таралуы өзгереді. Ұзақ қимылда оқылатын арналарда ондай даму жоқ."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "3/both-boots": {
    "moduleId": 3,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что у вас не получается при ходьбе?\nПациент: Со школы часто подворачиваю обе стопы. Со временем стало трудно подниматься по лестнице.\nВрач: Была ли похожая особенность походки у кого-то в семье?\nПациент: Да, у отца походка похожая.",
      "EN": "Clinician: What’s been difficult about walking?\nPatient: I’ve often rolled both ankles since my school years. Over time, climbing stairs has gotten harder.\nClinician: Has anyone in your family walked in a similar way?\nPatient: Yes, my father walks in a similar way.",
      "KZ": "Дәрігер: Жүргенде қандай қиындық болады?\nПациент: Мектеп кезінен екі аяғымның да тобығы жиі қайырылып қалады. Кейін баспалдақпен көтерілу қиындады.\nДәрігер: Отбасыңызда жүрісі ұқсас адам бар ма?\nПациент: Иә, әкемнің жүрісі ұқсас."
    },
    "stageId": "vp-3-both-boots-speed",
    "file": "m03-both-boots-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Несколько дорожек",
        "rows": [
          "Лаборатория отметила замедление во всех выбранных нервах: 23–29 м/с, сходно на обеих сторонах."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Several recordings",
        "rows": [
          "The lab flags slowing in all selected nerves: 23–29 m/s, similar on both sides."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бірнеше із",
        "rows": [
          "Зертхана таңдалған жүйкелердің бәрінде баяулауды көрсетті: 23–29 м/с, екі жақта ұқсас."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "3/burning-through-the-socks": {
    "moduleId": 3,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы ощущаете в стопах?\nПациент: По вечерам жжёт обе стопы. Такое уже несколько месяцев.\nВрач: Что вы замечаете, когда надеваете носки?\nПациент: Даже мягкие носки иногда неприятны. Ходить и подниматься по лестнице я могу.",
      "EN": "Clinician: What do you feel in your feet?\nPatient: Both feet burn in the evenings. It has been like this for several months.\nClinician: What do you notice when you put on socks?\nPatient: Even soft socks can feel uncomfortable. I can still walk and go up stairs.",
      "KZ": "Дәрігер: Табандарыңызда не сезесіз?\nПациент: Кешке екі табаным да ашып, күйгендей болады. Бірнеше айдан бері осылай.\nДәрігер: Шұлық кигенде не байқайсыз?\nПациент: Кейде жұмсақ шұлықтың өзі жайсыз. Жаяу жүре де, баспалдақпен көтеріле де аламын."
    },
    "stageId": "vp-3-burning-through-the-socks-routine",
    "file": "m03-burning-through-the-socks-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Нормальная строка отчёта",
        "rows": [
          "Лаборатория не отметила снижения стандартных моторных и чувствительных ответов."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A normal report line",
        "rows": [
          "The laboratory reports no reduction in routine motor or sensory responses."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Есептегі қалыпты жол",
        "rows": [
          "Зертхана стандартты моторлық пен сезімтал жауаптың төмендеуін таппаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "3/the-toe-on-the-step": {
    "moduleId": 3,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что первым привлекло ваше внимание?\nПациент: Правый носок стал цепляться за ступени.\nВрач: Когда это началось?\nПациент: После долгой поездки. Тогда я часто сидела, скрестив ноги.",
      "EN": "Clinician: What did you notice first?\nPatient: My right toe started catching on the stairs.\nClinician: When did it start?\nPatient: After a long trip. I often sat with my legs crossed during it.",
      "KZ": "Дәрігер: Алғаш нені байқадыңыз?\nПациент: Баспалдақпен жүргенде оң аяғымның ұшы сатыға ілініп қала бастады.\nДәрігер: Бұл қашан басталды?\nПациент: Ұзақ сапардан кейін. Сапарда аяғымды жиі айқастырып отырдым."
    },
    "stageId": "vp-3-the-toe-on-the-step-segment",
    "file": "m03-the-toe-on-the-step-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Участок у колена",
        "rows": [
          "Ответ ниже участка у головки малоберцовой кости 5,0 мВ, выше 1,8 мВ. Площадь меньше на 58%, длительность больше лишь на 7%."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A segment near the knee",
        "rows": [
          "Response below the fibular head segment is 5.0 mV, above 1.8 mV. Area falls 58%; duration increases only 7%."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тізе маңындағы бөлік",
        "rows": [
          "Шыбық сүйек басы маңындағы бөліктен төмен жауап 5,0 мВ, жоғары 1,8 мВ. Аудан 58% кем, ұзақтық тек 7% артық."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "4/the-bag-handle": {
    "moduleId": 4,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что случается с кистью?\nПациент: Зимой, когда держу сумку, потом трудно разжать пальцы.\nВрач: В помещении это тоже бывает?\nПациент: Редко. Между такими эпизодами руки работают как обычно.",
      "EN": "Clinician: What happens to your hand?\nPatient: In winter, after carrying a bag, I have trouble letting go.\nClinician: Does it also happen indoors?\nPatient: Rarely. Between episodes, my hands work as usual.",
      "KZ": "Дәрігер: Қолыңызға не болады?\nПациент: Қыста сөмке көтергеннен кейін саусақтарымды жазу қиын.\nДәрігер: Бұл үй ішінде де бола ма?\nПациент: Сирек. Арасында қолдарым әдеттегідей жұмыс істейді."
    },
    "stageId": "vp-4-the-bag-handle-discharge",
    "file": "m04-the-bag-handle-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "После команды отпустить",
        "rows": [
          "В прохладном эпизоде после попытки отпускания серия продолжается 1,6 с; в комфортном окне длинной серии нет."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "After the intent to release",
        "rows": [
          "In the cool episode a run lasts 1.6 s after attempted release; there is no prolonged run in the comfortable window."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Босату ниетінен кейін",
        "rows": [
          "Салқын эпизодта босатуға тырысқаннан кейін топтама 1,6 с созылады; жайлы жағдайда ұзақ топтама жоқ."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "4/warm-feet-burning-r39": {
    "moduleId": 4,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая жалоба появилась первой?\nСопровождающий: С детства жгло стопы, особенно в тепле и при ходьбе.\nВрач: Со временем что-то изменилось?\nСопровождающий: Раньше боль то усиливалась, то ослабевала. Теперь она постоянная.",
      "EN": "Clinician: What was the earliest complaint?\nCompanion: Burning pain in the feet, since childhood, especially with warmth and walking.\nClinician: What changed over time?\nCompanion: It used to come and go in intensity. Now the pain is constant.",
      "KZ": "Дәрігер: Алғашқы шағым қандай болды?\nЕріп келген адам: Бала кезінен табандары ашитын, әсіресе жылуда және жүргенде.\nДәрігер: Уақыт өте не өзгерді?\nЕріп келген адам: Бұрын ауыруы бірде күшейіп, бірде басылатын. Қазір үнемі ауырады."
    },
    "stageId": "vp-04-warm-feet-burning-r39-exam",
    "file": "m04-warm-feet-burning-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Внешний вид и осмотр",
        "rows": [
          "На осмотре пальцы и стопы красные; обычный неврологический осмотр без отклонений."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Appearance and examination",
        "rows": [
          "The fingers and feet were red; routine neurological examination was normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сыртқы көрініс пен тексеру",
        "rows": [
          "Саусақтар мен табан қызарған; әдеттегі неврологиялық тексеру қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "4/weakness-in-episodes-r40": {
    "moduleId": 4,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как проявлялась жалоба в описании случая?\nСопровождающий: С подросткового возраста у человека повторялись приступы слабости рук и ног.\nВрач: Что происходило между приступами?\nСопровождающий: Слабость проходила. Во время последнего описанного приступа она мешала встать и ходить.",
      "EN": "Clinician: How does the case report describe the complaint?\nCompanion: The person had repeated spells of weakness in the arms and legs from adolescence.\nClinician: What happened between spells?\nCompanion: The weakness went away. In the latest episode described, it made standing up and walking difficult.",
      "KZ": "Дәрігер: Жағдай сипаттамасында қандай шағым айтылған?\nЕріп келген адам: Жасөспірім кезінен қолдары мен аяқтары қайта-қайта әлсіреп қалған.\nДәрігер: Эпизодтар арасында не болған?\nЕріп келген адам: Әлсіздік басылған. Соңғы сипатталған эпизодта орнынан тұру және жүру қиындаған."
    },
    "stageId": "vp-04-weakness-in-episodes-r40-exam",
    "file": "m04-weakness-in-episodes-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Моторная карта",
        "rows": [
          "Во время тяжёлого приступа симметричная сила конечностей 2/5, нарушена работа туловища; лицо и бульбарные мышцы не вовлечены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Motor findings",
        "rows": [
          "During the severe attack, limb strength was symmetrically 2/5 with axial weakness; no facial or bulbar involvement."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қимыл картасы",
        "rows": [
          "Ауыр ұстамада аяқ-қол күші симметриялы 2/5, дене бұлшықеттері әлсіреген; бет пен бульбарлық бұлшықет қатыспаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "5/eyelid-through-the-day-r36": {
    "moduleId": 5,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: На что вы обратили внимание?\nПациент: У меня двоится в глазах, и левое веко опускается. Это уже несколько месяцев.\nВрач: Симптомы одинаковые каждый день?\nПациент: Нет. Обычно к вечеру хуже, но не каждый день одинаково.",
      "EN": "Clinician: What did you notice?\nPatient: I have double vision, and my left eyelid droops. It has been happening for months.\nClinician: Is it the same every day?\nPatient: No. It is usually worse toward evening, but it varies from day to day.",
      "KZ": "Дәрігер: Не байқадыңыз?\nПациент: Көзіме қосарланып көрінеді, сол қабағым түсіп кетеді. Бірнеше айдан бері осылай.\nДәрігер: Күн сайын бірдей бола ма?\nПациент: Жоқ. Көбіне кешке күшейеді, бірақ күн сайын бірдей емес."
    },
    "stageId": "vp-05-eyelid-through-the-day-r36-exams",
    "file": "m05-eyelid-through-the-day-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Карта осмотра",
        "rows": [
          "Осмотры выявили утомляемость обоих век. Распределение слабости глазодвигательных мышц менялось и не соответствовало одному черепному нерву."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Examination pattern",
        "rows": [
          "Examination found fatigability in both lids. The distribution of extraocular weakness varied and did not match a single cranial nerve."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тексеру көрінісі",
        "rows": [
          "Тексеруде екі қабақ та қажыған. Көз қимылдатқыш бұлшықеттердегі әлсіздік таралуы өзгеріп, бір бассүйек жүйкесіне сәйкес келмеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "5/weakness-and-dry-mouth-r39": {
    "moduleId": 5,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какие изменения человек заметил?\nСопровождающий: Стала нарастать слабость в плечах и бёдрах.\nВрач: Что ещё он отмечал за это время?\nСопровождающий: Была сухость во рту и в глазах.",
      "EN": "Clinician: What changes did they notice?\nCompanion: They felt increasing weakness in their shoulders and thighs.\nClinician: What else did they notice over that time?\nCompanion: Their mouth and eyes felt dry.",
      "KZ": "Дәрігер: Қандай өзгерістерді байқаған?\nЕріп келген адам: Иығы мен саны барған сайын әлсіреген.\nДәрігер: Осы аралықта тағы не байқаған?\nЕріп келген адам: Аузы мен көзі құрғағанын айтқан."
    },
    "stageId": "vp-05-weakness-and-dry-mouth-r39-exam",
    "file": "m05-weakness-and-dry-mouth-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Осмотр конечностей",
        "rows": [
          "Проксимальная сила была снижена; глубокие сухожильные рефлексы не вызывались."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Limb examination",
        "rows": [
          "Proximal weakness and absent deep tendon reflexes were documented."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Аяқ-қол тексеруі",
        "rows": [
          "Проксималды әлсіздік және терең сіңір рефлекстерінің болмауы тіркелген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "5/weakness-since-childhood-r40": {
    "moduleId": 5,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что пациентка рассказывала о слабости?\nСопровождающий: Она утомлялась и чувствовала слабость с детства.\nВрач: Как это менялось со временем?\nСопровождающий: Слабость нарастала постепенно.",
      "EN": "Clinician: What did the patient report about her weakness?\nCompanion: She described fatigue and weakness dating back to childhood.\nClinician: How did it change over time?\nCompanion: The weakness gradually became more pronounced.",
      "KZ": "Дәрігер: Пациент әлсіздік туралы не айтқан?\nЕріп келген адам: Шаршау мен әлсіздікті бала кезінен сезген.\nДәрігер: Уақыт өте қалай өзгерген?\nЕріп келген адам: Әлсіздік біртіндеп күшейген."
    },
    "stageId": "vp-05-weakness-since-childhood-r40-exam",
    "file": "m05-weakness-since-childhood-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Карта слабости",
        "rows": [
          "Тыльное сгибание левой стопы 0/5; в ряде других мышц сила 4/5. Чувствительность и рефлексы нормальны."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Weakness distribution",
        "rows": [
          "Left ankle dorsiflexion was 0/5, with 4/5 strength in several other muscles. Sensation and reflexes were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Әлсіздік картасы",
        "rows": [
          "Сол табанды тыльды бүгу 0/5, басқа бірнеше бұлшықетте 4/5. Сезімталдық пен рефлекстер қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "6/arm-stops-moving-r36": {
    "moduleId": 6,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что произошло во время эпизода?\nСопровождающий: Одна рука ослабла.\nВрач: Какая рука?\nСопровождающий: Левая.",
      "EN": "Clinician: What happened during the episode?\nCompanion: One arm became weak.\nClinician: Which arm was it?\nCompanion: The left arm.",
      "KZ": "Дәрігер: Сол оқиға кезінде не болды?\nЕріп келген адам: Бір қолы әлсіреп қалды.\nДәрігер: Қай қолы?\nЕріп келген адам: Сол қолы."
    },
    "stageId": "vp-06-arm-stops-moving-r36-event",
    "file": "m06-arm-stops-moving-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Запись эпизода",
        "rows": [
          "Парез левой руки наблюдался одновременно с корковыми эпилептическими разрядами."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Event record",
        "rows": [
          "Left arm paresis was observed during the cortical epileptic discharges."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Эпизод жазбасы",
        "rows": [
          "Сол қол парезі қыртыстық эпилепсиялық разрядтармен қатар байқалған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "6/left-leg-jerks-r40": {
    "moduleId": 6,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая жалоба появилась первой?\nСопровождающий: У пациентки дёргалась левая нога при попытке двигаться.\nВрач: Как это менялось со временем?\nСопровождающий: Позже подёргивания возникали и от обычного прикосновения. Стало трудно стоять и ходить.",
      "EN": "Clinician: What was the first complaint?\nCompanion: Her left leg jerked when she tried to move.\nClinician: How did it change over time?\nCompanion: Later, even ordinary touch could trigger the jerks. Standing and walking became difficult.",
      "KZ": "Дәрігер: Алдымен қандай шағым болған?\nЕріп келген адам: Пациент қимылдамақ болғанда сол аяғы селк еткен.\nДәрігер: Уақыт өте қалай өзгерген?\nЕріп келген адам: Кейін жай жанасқанда да аяғы селк еткен. Тұру мен жүру қиындаған."
    },
    "stageId": "vp-06-left-leg-jerks-r40-exam",
    "file": "m06-left-leg-jerks-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Непроизвольный выход",
        "rows": [
          "При осмотре видны рывки левой стопы, колена и бедра; сила, тонус и координация рук и правой ноги нормальны."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Involuntary motor output",
        "rows": [
          "Examination showed jerks involving the left foot, knee and hip; strength, tone and coordination in the arms and right leg were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Еріксіз қимыл шығысы",
        "rows": [
          "Тексеруде сол табан, тізе және жамбас жұлқынған; қолдар мен оң аяқтың күші, тонусы және үйлесімі қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "6/stiffness-and-sudden-spasms-r39": {
    "moduleId": 6,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось за последний год?\nПациент: Ноги стали сильнее сковываться, оба бедра болят, и ходить труднее.\nВрач: Что иногда происходит, если вы пугаетесь?\nПациент: Ноги внезапно сводит. Бывало, я падала.",
      "EN": "Clinician: What has changed over the past year?\nPatient: My legs have become stiffer, both thighs hurt, and walking is harder.\nClinician: What sometimes happens if you are startled?\nPatient: My legs suddenly go into spasm. Sometimes I have fallen.",
      "KZ": "Дәрігер: Соңғы бір жылда не өзгерді?\nПациент: Аяқтарым барған сайын сіреседі, екі саным да ауырады, жүру қиындады.\nДәрігер: Шошып кеткенде кейде не болады?\nПациент: Аяқтарым кенет тартылып қалады. Кейде құлап та қалдым."
    },
    "stageId": "vp-06-stiffness-and-sudden-spasms-r39-exam",
    "file": "m06-stiffness-and-sudden-spasms-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Тонус, рефлексы, сила",
        "rows": [
          "Выявлены общая ригидность и оживлённые рефлексы рук и ног; сила и чувствительность сохранены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Tone, reflexes and force",
        "rows": [
          "Generalized rigidity and brisk limb reflexes were recorded, with preserved strength and sensation."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тонус, рефлекс және күш",
        "rows": [
          "Жалпы сіресу және аяқ-қол рефлекстерінің күшеюі тіркелген; күш пен сезім сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "7/ankle-rhythm-record-r40": {
    "moduleId": 7,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы замечаете, когда перемещаете ногу?\nПациент: Стопа сама начинает двигаться, и движение повторяется.\nВрач: Были ли раньше травмы?\nПациент: Да, у меня давно была травма шеи.",
      "EN": "Clinician: What happens when you move your leg?\nPatient: My foot starts moving on its own, and the movement repeats.\nClinician: Have you had any earlier injuries?\nPatient: Yes, I injured my neck a long time ago.",
      "KZ": "Дәрігер: Аяғыңызды қозғағанда не байқайсыз?\nПациент: Табаным өздігінен қозғала бастайды, сол қимыл қайталанады.\nДәрігер: Бұрын жарақат алғансыз ба?\nПациент: Иә, мойнымды баяғыда жарақаттап алғанмын."
    },
    "stageId": "vp-07-ankle-rhythm-record-r40-bursts",
    "file": "m07-ankle-rhythm-record-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Движение и ЭМГ",
        "rows": [
          "В основной записи повторные движения стопы сопровождались отдельными разрядами ЭМГ камбаловидной мышцы в каждом цикле."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Movement and EMG",
        "rows": [
          "In the main record, every movement cycle had its own soleus EMG burst."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қимыл мен ЭМГ",
        "rows": [
          "Негізгі жазбада әр табан қимылы цикліне камбала тәрізді бұлшықеттің жеке ЭМГ серпіні сәйкес келген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "7/jaw-and-blink-r39": {
    "moduleId": 7,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что пациентка заметила сначала?\nСопровождающий: Она сообщила, что челюсть слева стала слабее.\nВрач: Как эта жалоба менялась?\nСопровождающий: Слабость постепенно усиливалась.",
      "EN": "Clinician: What did the patient notice?\nCompanion: She reported increasing weakness on the left side of her jaw.\nClinician: How did the symptom change?\nCompanion: It gradually became more pronounced.",
      "KZ": "Дәрігер: Пациент нені байқаған?\nЕріп келген адам: Жағының сол жағы әлсірегенін айтқан.\nДәрігер: Бұл шағым қалай өзгерген?\nЕріп келген адам: Әлсіздік біртіндеп күшейген."
    },
    "stageId": "vp-07-jaw-and-blink-r39-cornea",
    "file": "m07-jaw-and-blink-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Другой ответ лица",
        "rows": [
          "Чувствительность лица и корнеальный рефлекс были сохранены. Записанный мигательный рефлекс тоже был нормален."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Another facial response",
        "rows": [
          "Facial sensation and corneal reflex were preserved. The recorded blink reflex was also normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Беттің басқа жауабы",
        "rows": [
          "Бет сезімі мен қасаң қабық рефлексі сақталған. Тіркелген жыпылықтау рефлексі де қалыпты болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "7/knee-gives-way-r36": {
    "moduleId": 7,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Где человек ощущал боль?\nСопровождающий: Справа, от ягодицы до колена.\nВрач: Что ещё беспокоило?\nСопровождающий: Онемение вокруг колена и слабость на лестнице.",
      "EN": "Clinician: Where did the person feel pain?\nCompanion: On the right, from the buttock down to the knee.\nClinician: What else was bothering them?\nCompanion: Reduced feeling around the knee and weakness on stairs.",
      "KZ": "Дәрігер: Қай жері ауырған?\nЕріп келген адам: Оң жағында, бөкседен тізеге дейін.\nДәрігер: Тағы не мазалаған?\nЕріп келген адам: Тізе маңын нашар сезіп, баспалдақта аяғы әлсіреген."
    },
    "stageId": "vp-07-knee-gives-way-r36-reflex",
    "file": "m07-knee-gives-way-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сила и ответ",
        "rows": [
          "Первоначально коленный рефлекс слева оценён на +2, справа на +1. Разгибание правого колена получило 4/5."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Strength and response",
        "rows": [
          "Initially the left knee reflex was +2, the right +1. Right knee extension was graded 4/5."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Күш пен жауап",
        "rows": [
          "Алғашқыда сол тізе рефлексі +2, оң жақта +1. Оң тізені жазу күші 4/5 болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "7/startle-emg-sequence-r26": {
    "moduleId": 7,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что стало поводом разобрать этот случай?\nСопровождающий: В публикации описаны непроизвольные вздрагивания у взрослого.\nВрач: Как долго длилось каждое вздрагивание?\nСопровождающий: В описании они названы короткими. Есть записи этих событий для разбора.",
      "EN": "Clinician: What brought this case to attention?\nCompanion: The report describes involuntary jolts in an adult.\nClinician: How long did each jolt last?\nCompanion: The report describes them as brief. There are recordings of the events to review.",
      "KZ": "Дәрігер: Осы жағдайды қарастыруға не себеп болды?\nЕріп келген адам: Мақалада ересек адамда еріксіз селк етулер болғаны жазылған.\nДәрігер: Әр селк ету қанша уақытқа созылған?\nЕріп келген адам: Сипаттамада қысқа болғаны айтылған. Эпизодтардың жазбалары бар."
    },
    "stageId": "vp-07-startle-emg-sequence-r26-order",
    "file": "m07-startle-emg-sequence-r26-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "В каком порядке включаются мышцы?",
        "rows": [
          "На ЭМГ несколько мышц зарегистрированы одновременно."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "In what order are muscles recruited?",
        "rows": [
          "Several muscles were recorded simultaneously on EMG."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бұлшықеттер қандай ретпен қосылады?",
        "rows": [
          "ЭМГ-де бірнеше бұлшықет бір мезгілде тіркелген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/face-body-same-side-r28": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело человека на обследование?\nСопровождающий: Стало трудно сохранять равновесие.\nВрач: Какая ещё жалоба отмечена в истории?\nСопровождающий: Человеку также было трудно глотать.",
      "EN": "Clinician: What brought the person in for assessment?\nCompanion: They were having trouble keeping their balance.\nClinician: What other complaint is recorded?\nCompanion: They were also having difficulty swallowing.",
      "KZ": "Дәрігер: Тексерілуге не себеп болды?\nЕріп келген адам: Тепе-теңдік сақтау қиындаған.\nДәрігер: Анамнезде тағы қандай шағым айтылған?\nЕріп келген адам: Жұтыну да қиындаған."
    },
    "stageId": "vp-08-face-body-same-side-r28-map",
    "file": "m08-face-body-same-side-r28-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Где изменилось ощущение?",
        "rows": [
          "Боль и тепло не ощущались справа на лице, туловище и конечностях. Слева на лице такого дефицита не описано."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Where did sensation change?",
        "rows": [
          "Pain and heat sensation were absent on the right face, trunk and limbs. No corresponding deficit was reported on the left face."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сезім қай жерде өзгерген?",
        "rows": [
          "Бет, тұлға және аяқ-қолдың оң жағында ауырсыну мен жылу сезілмеген. Беттің сол жағында мұндай тапшылық сипатталмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/shoulder-sensory-map-r31": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что было поводом для обращения?\nСопровождающий: Пациента беспокоили изменения в плече.\nВрач: Речь о левом или о правом плече?\nСопровождающий: О правом. Именно с ним возникли трудности.",
      "EN": "Clinician: What brought the patient in?\nCompanion: They had noticed changes in one shoulder.\nClinician: Was it the left or the right shoulder?\nCompanion: The right. That was the shoulder giving them trouble.",
      "KZ": "Дәрігер: Қабылдауға келуге не себеп болды?\nЕріп келген адам: Пациент иығындағы өзгеріске алаңдаған.\nДәрігер: Сол иығы ма, оң иығы ма?\nЕріп келген адам: Оң иығы мазалаған."
    },
    "stageId": "vp-08-shoulder-sensory-map-r31-modalities",
    "file": "m08-shoulder-sensory-map-r31-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Карта чувствительности",
        "rows": [
          "Боль и температура снижены с обеих сторон в областях C3–T1; вибрация и чувство положения с обеих сторон сохранены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Sensory map",
        "rows": [
          "Pain and temperature sensation were reduced bilaterally in C3–T1 territories; vibration and position sense were preserved on both sides."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сезімталдық картасы",
        "rows": [
          "C3–T1 аймақтарында екі жақта ауырсыну мен температура сезімі төмендеген; діріл мен қалып сезімі екі жақта сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/side-of-weakness-r35": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чего начался этот случай?\nСопровождающий: В публикации описана внезапная слабость.\nВрач: Где человек её почувствовал?\nСопровождающий: Слабость затронула левую сторону тела.",
      "EN": "Clinician: How did this case start?\nCompanion: The published case describes sudden weakness.\nClinician: Where was it felt?\nCompanion: It affected the left side of the body.",
      "KZ": "Дәрігер: Бұл жағдай неден басталған?\nЕріп келген адам: Жарияланымда кенеттен басталған әлсіздік сипатталған.\nДәрігер: Әлсіздік қай жерде сезілген?\nЕріп келген адам: Дененің сол жақ жартысында."
    },
    "stageId": "vp-08-side-of-weakness-r35-sides",
    "file": "m08-side-of-weakness-r35-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Клиника и снимок",
        "rows": [
          "КТ и МРТ показали кровоизлияние в левую скорлупу; описана также гипоплазия ствола мозга."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Signs and imaging",
        "rows": [
          "CT and MRI showed a left putaminal hemorrhage; brainstem hypoplasia was also described."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Белгі мен бейнелеу",
        "rows": [
          "КТ мен МРТ сол жақ путамендегі қан құйылуды көрсетті; ми бағаны гипоплазиясы да сипатталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/the-faded-red-sign": {
    "moduleId": 8,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что случилось со зрением сначала?\nПациент: За левым глазом болело, и зрение затуманилось.\nВрач: Что беспокоит сейчас?\nПациент: Мелкие буквы снова читаю, но левым глазом красная вывеска кажется бледнее.",
      "EN": "Clinician: What happened to your vision at first?\nPatient: I had pain behind my left eye, and my vision became blurry.\nClinician: What is bothering you now?\nPatient: I can read small print again, but the red sign looks paler to my left eye.",
      "KZ": "Дәрігер: Көруіңіз алғашында қалай өзгерді?\nПациент: Сол көзімнің арты ауырып, бұлдырап көрдім.\nДәрігер: Қазір не мазалайды?\nПациент: Ұсақ жазуды қайта оқи аламын, бірақ сол көзіме қызыл маңдайша солғындау көрінеді."
    },
    "stageId": "vp-8-the-faded-red-sign-timing",
    "file": "m08-the-faded-red-sign-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Пики ответа",
        "rows": [
          "Вершина ответа слева 132 мс, справа 104 мс при одинаковой коррекции."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Response peaks",
        "rows": [
          "Peak timing is 132 ms left and 104 ms right with matched correction."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жауап шыңдары",
        "rows": [
          "Түзету бірдей: шың солда 132 мс, оңда 104 мс."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/touch-without-vision-r29": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что именно изучали в этом наблюдении?\nСопровождающий: Авторы наблюдали, как взрослый человек обращается с предметами.\nВрач: Мог ли он видеть предметы во время задания?\nСопровождающий: В описанном условии он выполнял задание без зрительной подсказки.",
      "EN": "Clinician: What did the authors study in this report?\nCompanion: They observed how an adult handled objects.\nClinician: Could the person see the objects during that task?\nCompanion: In the condition described, the task was performed without visual guidance.",
      "KZ": "Дәрігер: Бұл бақылауда авторлар нені зерттеген?\nЕріп келген адам: Ересек адамның заттармен қалай әрекет ететінін бақылаған.\nДәрігер: Тапсырма кезінде адам заттарды көре алды ма?\nЕріп келген адам: Сипатталған жағдайда ол тапсырманы көру көмегінсіз орындаған."
    },
    "stageId": "vp-08-touch-without-vision-r29-dissociation",
    "file": "m08-touch-without-vision-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Признак и предмет",
        "rows": [
          "Тактильное различение сохранено. Без зрения левой рукой не удавалось узнать обычный предмет или жестом показать его применение; правой рукой предметы узнавались."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A feature and an object",
        "rows": [
          "Tactile discrimination was intact. Out of sight, the left hand did not support object recognition or pantomime of its use; the right hand supported recognition."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Белгі және зат",
        "rows": [
          "Сипап ажырату сақталған. Көрмей сол қолмен затты тану немесе оның қолданылуын ишарамен көрсету мүмкін болмаған; оң қолмен заттар танылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "8/two-small-sensory-areas-r33": {
    "moduleId": 8,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы заметили?\nПациент: Ощущения изменились.\nВрач: Как это началось?\nПациент: Внезапно.",
      "EN": "Clinician: What did you notice?\nPatient: Sensation changed.\nClinician: How did it begin?\nPatient: It came on suddenly.",
      "KZ": "Дәрігер: Не байқадыңыз?\nПациент: Сезінуім өзгеріп кетті.\nДәрігер: Ол қалай басталды?\nПациент: Кенеттен басталды."
    },
    "stageId": "vp-08-two-small-sensory-areas-r33-sensory",
    "file": "m08-two-small-sensory-areas-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Функции вне карты",
        "rows": [
          "Других чувствительных или черепно-нервных выпадений не описано; сила, рефлексы и походка были нормальными."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Functions outside the map",
        "rows": [
          "No other sensory or cranial nerve deficits were reported; strength, reflexes and gait were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Картадан тыс қызметтер",
        "rows": [
          "Басқа сезімталдық немесе бассүйек жүйкесі тапшылығы сипатталмаған; күш, рефлекстер және жүріс қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/breathing-output-cervical-r40": {
    "moduleId": 9,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С какой жалобой человек обратился?\nСопровождающий: Его беспокоила стойкая боль в руке.\nВрач: В какой руке болело? Были другие ощущения?\nСопровождающий: Болела левая рука, а немели обе кисти.",
      "EN": "Clinician: What brought the patient in?\nCompanion: They had persistent pain in one arm.\nClinician: Which arm hurt? Were there any other symptoms?\nCompanion: The left arm hurt, and both hands felt numb.",
      "KZ": "Дәрігер: Пациент қандай шағыммен келген?\nЕріп келген адам: Қолының үнемі ауыратынын айтқан.\nДәрігер: Қай қолы ауырған? Тағы қандай сезім болған?\nЕріп келген адам: Сол қолы ауырған, ал екі қолының да басы ұйыған."
    },
    "stageId": "vp-09-breathing-output-cervical-r40-motion",
    "file": "m09-breathing-output-cervical-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Высота и экскурсия",
        "rows": [
          "На снимках правая половина диафрагмы стояла выше и мало перемещалась между вдохом и выдохом."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Height and excursion",
        "rows": [
          "Imaging showed an elevated right hemidiaphragm with little movement between inspiration and expiration."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Биіктік пен қозғалыс ауқымы",
        "rows": [
          "Суреттерде диафрагманың оң жартысы жоғары тұрған және дем алу мен шығару арасында аз қозғалған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/brief-shoulder-jerks-r33": {
    "moduleId": 9,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привлекло внимание в этом случае?\nСопровождающий: В опубликованном наблюдении описаны непроизвольные движения руки.\nВрач: Как выглядело движение в общем?\nСопровождающий: Это были короткие рывки, а не длительное движение.",
      "EN": "Clinician: What drew attention in this case?\nCompanion: The published case describes involuntary arm movements.\nClinician: What was the general pattern?\nCompanion: The movements were brief jerks, not sustained movements.",
      "KZ": "Дәрігер: Бұл жағдайда не назар аудартқан?\nЕріп келген адам: Жарияланымда қолдың еріксіз қимылдары сипатталған.\nДәрігер: Олар жалпы қандай қимылдар болған?\nЕріп келген адам: Ұзақ қимыл емес, қысқа селк етулер болған."
    },
    "stageId": "vp-09-brief-shoulder-jerks-r33-record",
    "file": "m09-brief-shoulder-jerks-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что показывает ЭМГ?",
        "rows": [
          "Проводимость периферических нервов была в пределах нормы. Игольчатая ЭМГ мышц сегментов C3–C6 выявила нерегулярные ритмичные пачки 1–3 Гц."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What does EMG show?",
        "rows": [
          "Peripheral nerve conduction was within normal limits. Needle EMG of muscles spanning C3–C6 showed irregular rhythmic bursts at 1–3 Hz."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "ЭМГ нені көрсетеді?",
        "rows": [
          "Шеткі жүйке өткізгіштігі қалыпты шекте болған. C3–C6 сегменттері бұлшықеттерінің инелік ЭМГ-сында жиілігі 1–3 Гц біркелкі емес ырғақты топтар тіркелген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/hands-without-sensory-loss-r31": {
    "moduleId": 9,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что произошло сначала?\nСопровождающий: Вдруг заболела шея.\nВрач: Что заметили после этого?\nСопровождающий: Руки, особенно кисти, стали работать иначе.",
      "EN": "Clinician: What happened first?\nCompanion: There was sudden neck pain.\nClinician: What was noticed after that?\nCompanion: The hands no longer worked as they had before.",
      "KZ": "Дәрігер: Алдымен не болды?\nЕріп келген адам: Мойны кенеттен ауырды.\nДәрігер: Одан кейін не байқаған?\nЕріп келген адам: Қол басының қимылы бұрынғыдай болмай қалды."
    },
    "stageId": "vp-09-hands-without-sensory-loss-r31-profile",
    "file": "m09-hands-without-sensory-loss-r31-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сила и ощущение",
        "rows": [
          "Пациент не отмечал снижения боли, температуры, чувства положения или вибрации; сухожильные рефлексы были нормальными."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Strength and sensation",
        "rows": [
          "The patient reported no reduction in pain, temperature, position, or vibration sensation; tendon reflexes were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Күш пен сезім",
        "rows": [
          "Пациент ауырсыну, температура, қалып немесе діріл сезімінің төмендеуін айтпаған; сіңір рефлекстері қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/posterior-sensory-infarct-r22": {
    "moduleId": 9,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело человека на обследование?\nСопровождающий: В ногах внезапно появились необычные ощущения.\nВрач: На какие действия это повлияло?\nСопровождающий: В описании случая отмечены трудности при стоянии и ходьбе.",
      "EN": "Clinician: What brought the person in for assessment?\nCompanion: Unusual sensations appeared suddenly in the legs.\nClinician: Which activities became difficult?\nCompanion: The report describes difficulty standing and walking.",
      "KZ": "Дәрігер: Пациент тексеруге не себепті жүгінген?\nЕріп келген адам: Аяқтарында кенет ерекше сезімдер пайда болған.\nДәрігер: Қандай әрекеттер қиындаған?\nЕріп келген адам: Сипаттамада тұру мен жүру қиындағаны айтылған."
    },
    "stageId": "vp-09-posterior-sensory-infarct-r22-dissociation",
    "file": "m09-posterior-sensory-infarct-r22-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Не все сигналы идут вместе",
        "rows": [
          "Чувство положения и вибрации в ногах были нарушены, сильнее слева. Проба Ромберга была положительной."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Sensory signals can dissociate",
        "rows": [
          "Position and vibration sense in the legs were impaired, more on the left. The Romberg sign was positive."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сезім сигналдары ажырауы мүмкін",
        "rows": [
          "Аяқтардың қалпын және дірілді сезу төмендеген, сол жақта айқынырақ. Ромберг сынамасы оң болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "9/reflexes-across-days-r39": {
    "moduleId": 9,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что произошло до того, как это началось?\nПациент: Я получил травму в грудном отделе позвоночника.\nВрач: Что изменилось после травмы?\nПациент: Я больше не мог по своей воле двигать ногами.",
      "EN": "Clinician: What happened before this started?\nPatient: I injured the thoracic part of my spine.\nClinician: What changed after the injury?\nPatient: I could no longer move my legs voluntarily.",
      "KZ": "Дәрігер: Бұл басталғанға дейін не болды?\nПациент: Омыртқамның кеуде тұсынан жарақат алдым.\nДәрігер: Жарақаттан кейін не өзгерді?\nПациент: Аяқтарымды өз еркіммен қозғалта алмай қалдым."
    },
    "stageId": "vp-09-reflexes-across-days-r39-early",
    "file": "m09-reflexes-across-days-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Первый вернувшийся ответ",
        "rows": [
          "На 2-е сутки зарегистрировали замедленный подошвенный ответ; коленные и ахилловы рефлексы всё ещё не получались."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "First returning response",
        "rows": [
          "On day 2, a delayed plantar response was recorded, while knee and ankle jerks were still absent."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Алғаш оралған жауап",
        "rows": [
          "2-тәулікте кідірген табан жауабы тіркелді; тізе және ахилл рефлекстері әлі шақырылмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/brainstem-output-after-trauma-r23": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чего началась эта история?\nСопровождающий: После травмы человека нашли без реакции.\nВрач: Есть запись только о том первом моменте?\nСопровождающий: Нет, в карте есть наблюдения и за другие моменты.",
      "EN": "Clinician: How did this case begin?\nCompanion: After an injury, the person was found unresponsive.\nClinician: Is there only a record of that first moment?\nCompanion: No. The chart includes observations from other times as well.",
      "KZ": "Дәрігер: Бұл жағдай қалай басталған?\nЕріп келген адам: Жарақаттан кейін адамды еш реакциясыз күйде тапқан.\nДәрігер: Тек сол алғашқы сәт қана жазылған ба?\nЕріп келген адам: Жоқ, картада басқа уақыттардағы бақылаулар да бар."
    },
    "stageId": "vp-10-brainstem-output-after-trauma-r23-command",
    "file": "m10-brainstem-output-after-trauma-r23-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Наблюдения в разные моменты",
        "rows": [
          "После первичной оценки авторы повторно проверили реакцию."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Observations across time",
        "rows": [
          "The authors reassessed responsiveness after the initial exam."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Әр кезеңдегі бақылаулар",
        "rows": [
          "Алғашқы бағалаудан кейін авторлар жауап беруін қайта тексерген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/facial-motion-in-context-r35": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём опубликованное наблюдение?\nСопровождающий: В нём рассматривается движение лица у одного взрослого.\nВрач: Можно ли подвести итог сразу?\nСопровождающий: Нет. Сначала посмотрим отдельные описания.",
      "EN": "Clinician: What does the published case cover?\nCompanion: It considers facial movement in one adult.\nClinician: Can we draw a conclusion yet?\nCompanion: No. First we will look at the individual descriptions.",
      "KZ": "Дәрігер: Жарияланған бақылау не туралы?\nЕріп келген адам: Онда бір ересек адамның бет қимылы қарастырылады.\nДәрігер: Бірден қорытынды жасауға бола ма?\nЕріп келген адам: Жоқ. Алдымен әр сипаттаманы бөлек қараймыз."
    },
    "stageId": "vp-10-facial-motion-in-context-r35-context",
    "file": "m10-facial-motion-in-context-r35-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Другое состояние",
        "rows": [
          "При непроизвольном сокращении мышцы вокруг рта работали симметрично."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Another context",
        "rows": [
          "During involuntary contraction, the muscles around the mouth activated symmetrically."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Басқа жағдай",
        "rows": [
          "Еріксіз жиырылғанда ауыз айналасындағы бұлшықеттер симметриялы жұмыс істеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/gaze-versus-convergence-r27": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело человека на приём?\nСопровождающий: Стало двоиться в глазах.\nВрач: Как это началось?\nСопровождающий: Внезапно.",
      "EN": "Clinician: What brought the person in?\nCompanion: They started seeing double.\nClinician: How did it begin?\nCompanion: It came on suddenly.",
      "KZ": "Дәрігер: Адам дәрігерге не үшін келді?\nЕріп келген адам: Көзіне заттар қосарланып көріне бастады.\nДәрігер: Бұл қалай басталды?\nЕріп келген адам: Кенеттен."
    },
    "stageId": "vp-10-gaze-versus-convergence-r27-gaze",
    "file": "m10-gaze-versus-convergence-r27-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Какой глаз отстаёт?",
        "rows": [
          "Сравнивается сопряжённый взор влево."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Which eye lags?",
        "rows": [
          "The task is conjugate left gaze."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қай көз қалып қояды?",
        "rows": [
          "Екі көздің бірге солға қарауы салыстырылады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/mouth-and-jaw-change-r39": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чего началась жалоба?\nСопровождающий: Взрослый внезапно заметил онемение вокруг рта.\nВрач: Где было онемение и что ещё человек чувствовал?\nСопровождающий: Онемение было слева вокруг рта. Одновременно появилась боль в области верхней челюсти.",
      "EN": "Clinician: What was the first complaint?\nCompanion: The adult suddenly noticed numbness around the mouth.\nClinician: Where was the numbness, and what else did the person feel?\nCompanion: It was on the left around the mouth. Pain in the upper jaw appeared at the same time.",
      "KZ": "Дәрігер: Шағым неден басталған?\nЕріп келген адам: Ересек адам ауыз маңының кенет ұйығанын байқаған.\nДәрігер: Қай тұсы ұйыған және тағы не сезген?\nЕріп келген адам: Ауыздың сол жағы ұйыған. Сол мезгілде үстіңгі жақ тұсы да ауырған."
    },
    "stageId": "vp-10-mouth-and-jaw-change-r39-exam",
    "file": "m10-mouth-and-jaw-change-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Движение челюсти",
        "rows": [
          "При открывании рта челюсть отклонялась влево; других неврологических признаков не описано."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Jaw movement",
        "rows": [
          "The jaw deviated left during opening; no other neurological findings were reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жақтың қимылы",
        "rows": [
          "Ауыз ашылғанда жақ солға ауытқыған; басқа неврологиялық белгі сипатталмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/paired-rhythmic-findings-r32": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О каком материале пойдёт речь?\nСопровождающий: В публикации описана история одной пациентки.\nВрач: Что мы будем разбирать в этой истории?\nСопровождающий: Две записи наблюдений. Их подробности будут открываться по ходу случая.",
      "EN": "Clinician: What material are we going to review?\nCompanion: The published report follows one patient.\nClinician: What are we going to review in that case?\nCompanion: Two recorded observations. We will see their details as the case unfolds.",
      "KZ": "Дәрігер: Қандай материалды қараймыз?\nЕріп келген адам: Жарияланымда бір пациент әйелдің оқиғасы сипатталған.\nДәрігер: Осы оқиғадан нені талдаймыз?\nЕріп келген адам: Екі бақылау жазбасын. Олардың егжей-тегжейі жағдайды қарастырған сайын ашылады."
    },
    "stageId": "vp-10-paired-rhythmic-findings-r32-pair",
    "file": "m10-paired-rhythmic-findings-r32-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два ритмических признака",
        "rows": [
          "На том же осмотре нёбо ритмически поднималось; был слышен щелчок."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two rhythmic findings",
        "rows": [
          "At the same examination the palate moved rhythmically upward and a click was audible."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі ырғақты белгі",
        "rows": [
          "Сол қарауда таңдай ырғақты көтеріліп, сыртыл естілген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/rightward-standing-r33": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что этот человек заметил в повседневной жизни?\nСопровождающий: Стало труднее удерживать равновесие.\nВрач: В каком положении это было заметно?\nСопровождающий: Когда человек находился вертикально.",
      "EN": "Clinician: What had the person noticed in everyday life?\nCompanion: It had become harder to keep their balance.\nClinician: In what position was it noticeable?\nCompanion: When they were upright.",
      "KZ": "Дәрігер: Адам күнделікті өмірде нені байқаған?\nЕріп келген адам: Тепе-теңдікті сақтау қиындай түскен.\nДәрігер: Бұл қандай қалыпта байқалған?\nЕріп келген адам: Денесі тік қалыпта болғанда."
    },
    "stageId": "vp-10-rightward-standing-r33-coordination",
    "file": "m10-rightward-standing-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Данные осмотра",
        "rows": [
          "При осмотре обнаружена лёгкая атаксия правых конечностей; слабость и выпадение чувствительности не описаны. ЛОР-осмотр не выявил вестибулярной дисфункции."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Examination findings",
        "rows": [
          "Examination found mild right limb ataxia; weakness and sensory loss were not documented. ENT examination found no vestibular dysfunction."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тексеру деректері",
        "rows": [
          "Тексеруде оң аяқ-қолдың жеңіл атаксиясы анықталған; әлсіздік пен сезімталдықтың төмендеуі сипатталмаған. ЛОР тексеруінде вестибулалық бұзылыс табылмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "10/tongue-medulla-contrast-r30": {
    "moduleId": 10,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось в начале случая?\nСопровождающий: В описании появились новые трудности с произношением.\nВрач: Были ещё жалобы?\nСопровождающий: Да. Стало трудно начинать глоток.",
      "EN": "Clinician: What changed at the start of the case?\nCompanion: The report describes new difficulty articulating words.\nClinician: Was there another complaint?\nCompanion: Yes. It became difficult to start swallowing.",
      "KZ": "Дәрігер: Жағдай басталғанда не өзгерген?\nЕріп келген адам: Сөздерді анық айту қиындағаны сипатталған.\nДәрігер: Тағы шағым болған ба?\nЕріп келген адам: Иә. Жұтынуды бастау қиындаған."
    },
    "stageId": "vp-10-tongue-medulla-contrast-r30-tongue",
    "file": "m10-tongue-medulla-contrast-r30-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как описать затруднение?",
        "rows": [
          "После боли слева в шее появилось нарушение артикуляции и стало трудно перемещать пищу во рту и начинать глоток."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How should the difficulty be described?",
        "rows": [
          "Left neck pain preceded impaired articulation and difficulty manipulating food and initiating a swallow."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қиындықты қалай сипаттауға болады?",
        "rows": [
          "Мойынның сол жағы ауырғаннан кейін артикуляция, тағамды ауызда жылжыту және жұтынуды бастау қиындаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/gesture-command-copy-r39": {
    "moduleId": 11,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: После какого события понадобилась госпитализация?\nСопровождающий: После внезапного эпизода спутанности.\nВрач: Что ещё отмечалось в истории?\nСопровождающий: Изменения речи и чувствительности.",
      "EN": "Clinician: What led to the hospital admission?\nCompanion: An abrupt episode of confusion.\nClinician: What else was noted in the history?\nCompanion: Changes in speech and sensation.",
      "KZ": "Дәрігер: Қандай оқиғадан кейін ауруханаға түсті?\nЕріп келген адам: Кенеттен есі шатасқаннан кейін.\nДәрігер: Анамнезде тағы не аталған?\nЕріп келген адам: Сөйлеуі мен сезімталдығы өзгерген."
    },
    "stageId": "vp-11-gesture-command-copy-r39-copy",
    "file": "m11-gesture-command-copy-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Узнавание и копирование",
        "rows": [
          "Пациент узнал 14/14 жестов. По словесной команде правильно показал 1/14; на 8/14 заданий подражание было хуже, чем по команде."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Recognition and imitation",
        "rows": [
          "The patient identified 14/14 gestures. He pantomimed 1/14 correctly on verbal command, and imitation was worse than command on 8/14 items."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тану және қайталау",
        "rows": [
          "Пациент 14/14 ымды таныды. Ауызша нұсқаумен 1/14-ін дұрыс көрсетті; 14 тапсырманың 8-інде қайталау нұсқаумен орындаудан нашар болды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/grasp-without-transport-r33": {
    "moduleId": 11,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какое действие изучали авторы?\nСопровождающий: Они наблюдали за рукой, когда человек брал предмет.\nВрач: Что меняли между заданиями?\nСопровождающий: Меняли положение предмета и записывали, как раскрывается кисть при захвате.",
      "EN": "Clinician: What action did the authors study?\nCompanion: They watched the hand as the person picked up an object.\nClinician: What did they change between tasks?\nCompanion: They changed where the object was presented and recorded how the hand opened to grasp it.",
      "KZ": "Дәрігер: Авторлар қандай әрекетті зерттеген?\nЕріп келген адам: Адам затты алғанда қолдың қимылын бақылаған.\nДәрігер: Тапсырмалар арасында нені өзгерткен?\nЕріп келген адам: Заттың орнын өзгертіп, оны ұстағанда қолдың қалай ашылғанын тіркеген."
    },
    "stageId": "vp-11-grasp-without-transport-r33-near",
    "file": "m11-grasp-without-transport-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Предмет рядом",
        "rows": [
          "Объект размещался рядом с кистью либо в 30 см от неё. Нарушение настройки раскрытия кисти не обнаружили в близком условии."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Object nearby",
        "rows": [
          "The object was next to the hand or 30 cm away. The grip-aperture scaling deficit was not found in the near condition."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Зат жақында",
        "rows": [
          "Зат қол басының жанында немесе одан 30 см жерде тұрды. Жақын жағдайда қол басының ашылуын зат өлшеміне бейімдеу бұзылысы анықталмады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/hand-when-addressed-r40": {
    "moduleId": 11,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Когда это наблюдали?\nСопровождающий: Вскоре после инсульта.\nВрач: Что тогда замечали с одной рукой?\nСопровождающий: Самостоятельных движений этой рукой почти не видели.",
      "EN": "Clinician: When was this observed?\nCompanion: Early after the stroke.\nClinician: What was noticed about one of the arms?\nCompanion: The person was hardly seen moving that arm on their own.",
      "KZ": "Дәрігер: Бұл қашан байқалды?\nЕріп келген адам: Инсульттен кейінгі ерте кезеңде.\nДәрігер: Сол кезде бір қолынан не байқаған?\nЕріп келген адам: Ол қолын өздігінен қимылдатқаны дерлік байқалмаған."
    },
    "stageId": "vp-11-hand-when-addressed-r40-command",
    "file": "m11-hand-when-addressed-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сила по просьбе",
        "rows": [
          "При отсутствии обычной самостоятельной активности той же руки, по прямой просьбе пациент развил полную силу захвата кистью в описанной пробе."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Strength on request",
        "rows": [
          "Despite little self-initiated movement of that arm, the patient generated full grip strength when explicitly asked in the recorded examination."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Өтініш бойынша күш",
        "rows": [
          "Сол қолдың өздігінен қимылы аз болғанына қарамастан, тікелей өтінішпен пациент сипатталған сынақта толық қысу күшін көрсетті."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "11/two-hands-one-task-r29": {
    "moduleId": 11,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что происходило, когда возникла трудность?\nСопровождающий: Человек был занят обычным повседневным действием.\nВрач: В этом действии участвовали обе руки?\nСопровождающий: Да. Речь о том, что происходило, когда он одевался.",
      "EN": "Clinician: What was happening when the difficulty appeared?\nCompanion: The person was doing an ordinary everyday activity.\nClinician: Did it involve both hands?\nCompanion: Yes. It happened while they were getting dressed.",
      "KZ": "Дәрігер: Қиындық қандай кезде пайда болған?\nЕріп келген адам: Адам күнделікті бір әрекет жасап жатқан.\nДәрігер: Оған екі қолы да қатысқан ба?\nЕріп келген адам: Иә. Ол киініп жатқан кезде болған."
    },
    "stageId": "vp-11-two-hands-one-task-r29-strength",
    "file": "m11-two-hands-one-task-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сила и цель",
        "rows": [
          "По осмотру сила правой руки 5/5, правой ноги 4/5; мышечный тонус нормальный."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Strength and purpose",
        "rows": [
          "On examination right arm strength was 5/5, right leg strength 4/5, and muscle tone normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Күш пен мақсат",
        "rows": [
          "Тексеруде оң қолдың күші 5/5, оң аяқтікі 4/5, бұлшықет тонусы қалыпты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/daily-initiative-r36": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось в повседневной жизни?\nСопровождающий: В публикации сказано, что человек стал реже общаться.\nВрач: Что ещё стало труднее?\nСопровождающий: Самому начинать привычные занятия, которые раньше давались легче.",
      "EN": "Clinician: What changed in daily life?\nCompanion: The published account says the person started interacting with others less often.\nClinician: What else became harder?\nCompanion: Getting started on familiar activities that had been easier before.",
      "KZ": "Дәрігер: Күнделікті өмірде не өзгерген?\nЕріп келген адам: Жарияланымда адамның өзгелермен сирек араласа бастағаны айтылған.\nДәрігер: Тағы не қиындаған?\nЕріп келген адам: Бұрын оңай бастайтын үйреншікті істерге кірісу қиындаған."
    },
    "stageId": "vp-12-daily-initiative-r36-motor",
    "file": "m12-daily-initiative-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Двигательная функция",
        "rows": [
          "При повторных осмотрах сила, тонус, координация, ходьба и постуральные рефлексы были нормальными, брадикинезии не наблюдали."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Motor function",
        "rows": [
          "Repeated examinations found normal strength, tone, coordination, gait, and postural reflexes, with no bradykinesia."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қимыл қызметі",
        "rows": [
          "Қайта тексеруде күш, тонус, үйлесім, жүріс және дене қалпы рефлекстері қалыпты болған, брадикинезия байқалмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/gaze-neck-coupling-published": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Чему посвящено это наблюдение?\nСопровождающий: Движениям головы и шеи.\nВрач: Что нужно уточнить в начале разбора?\nСопровождающий: При каких обстоятельствах замечали эти движения.",
      "EN": "Clinician: What does this case focus on?\nCompanion: Head and neck movements.\nClinician: What should we clarify first?\nCompanion: When those movements were noticed.",
      "KZ": "Дәрігер: Бұл бақылау неге арналған?\nЕріп келген адам: Бас пен мойынның қимылдарына.\nДәрігер: Алдымен нені нақтылау керек?\nЕріп келген адам: Бұл қимылдар қай кезде байқалғанын."
    },
    "stageId": "vp-12-gaze-neck-coupling-published-closed-eyes",
    "file": "m12-gaze-neck-coupling-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что изменилось без зрительной цели?",
        "rows": [
          "С закрытыми глазами снижение ЭМГ сохранялось при фактическом отведении глаз влево. Положение глаз подтверждала электроокулография (ЭОГ)."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What changed without a visual target?",
        "rows": [
          "With eyes closed, the EMG reduction persisted during actual leftward eye deviation. Electrooculography (EOG) confirmed eye position."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көрінетін нысан болмағанда не өзгерді?",
        "rows": [
          "Көз жұмулы кезде көзді шын мәнінде солға бұрғанда ЭМГ төмендеуі сақталған. Көздің қалпын электроокулография (ЭОГ) растаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/hand-task-contrast-r29": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какую жалобу описали авторы?\nСопровождающий: У взрослого менялись движения кисти во время разных повседневных действий.\nВрач: Какие действия сравниваются в этом наблюдении?\nСопровождающий: Письмо и использование компьютерной мыши правой рукой.",
      "EN": "Clinician: What complaint did the authors describe?\nCompanion: The adult’s hand movements changed across different everyday tasks.\nClinician: Which activities were compared in the report?\nCompanion: Writing and using a computer mouse with the right hand.",
      "KZ": "Дәрігер: Авторлар қандай шағымды сипаттаған?\nЕріп келген адам: Ересек адамның қол басының қимылы күнделікті әрекетке қарай өзгерген.\nДәрігер: Бақылауда қандай әрекеттерді салыстырған?\nЕріп келген адам: Жазу мен компьютер тінтуірін оң қолмен қолдануды."
    },
    "stageId": "vp-12-hand-task-contrast-r29-contrast",
    "file": "m12-hand-task-contrast-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Две задачи",
        "rows": [
          "Сравниваются записи письма и работы правой рукой с мышью."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two tasks",
        "rows": [
          "Compare records of writing and right-handed mouse use."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі тапсырма",
        "rows": [
          "Жазу мен тінтуірді оң қолмен қолдану жазбалары салыстырылады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/handwriting-scale-speed-r35": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что будем рассматривать в этой истории?\nСопровождающий: В публикации есть наблюдения за письмом.\nВрач: Ещё за какими действиями наблюдали?\nСопровождающий: В отчёте описаны и другие двигательные пробы.",
      "EN": "Clinician: What will we review in this case?\nCompanion: The report includes observations on handwriting.\nClinician: Were any other actions observed?\nCompanion: The report also describes other movement tasks.",
      "KZ": "Дәрігер: Бұл оқиғада нені қарастырамыз?\nЕріп келген адам: Жарияланымда жазу барысындағы бақылаулар бар.\nДәрігер: Тағы қандай әрекеттерді бақылаған?\nЕріп келген адам: Есепте басқа қимыл тапсырмалары да сипатталған."
    },
    "stageId": "vp-12-handwriting-scale-speed-r35-size",
    "file": "m12-handwriting-scale-speed-r35-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Начало и продолжение",
        "rows": [
          "Письмо было быстрым. Буквы были мелкими с начала и дальше не уменьшались."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Start and continuation",
        "rows": [
          "Writing was fast. Letters were small from the start and did not get progressively smaller."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Басы және жалғасы",
        "rows": [
          "Адам тез жазды. Әріптер басынан ұсақ болды және әрі қарай біртіндеп кішіреймеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/task-dependent-gait-r31": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чем была связана жалоба?\nСопровождающий: Она касалась ходьбы.\nВрач: Есть ли описание только одной двигательной задачи?\nСопровождающий: Нет, у этого человека записали две разные задачи.",
      "EN": "Clinician: What was the complaint about?\nCompanion: It had to do with walking.\nClinician: Is only one movement task described?\nCompanion: No. Two different tasks were recorded in the same person.",
      "KZ": "Дәрігер: Шағым неге қатысты болған?\nЕріп келген адам: Жүруге қатысты.\nДәрігер: Бір ғана қимыл тапсырмасы сипатталған ба?\nЕріп келген адам: Жоқ. Осы адамға екі түрлі тапсырма берілген, екеуі де жазылған."
    },
    "stageId": "vp-12-task-dependent-gait-r31-contrast",
    "file": "m12-task-dependent-gait-r31-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Другая задача",
        "rows": [
          "При выраженном замирании ходьбы езда на велосипеде была хорошо сохранена."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A different task",
        "rows": [
          "Despite major freezing of gait, the ability to ride a bicycle was well preserved."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Басқа тапсырма",
        "rows": [
          "Жүру кезінде қимыл айқын тоқтағанымен, велосипед тебу қабілеті жақсы сақталды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "12/tremor-with-position-r39": {
    "moduleId": 12,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело пациентку на первый приём?\nСопровождающий: Ей мешало дрожание рук и ног.\nВрач: Как это влияло на её жизнь?\nСопровождающий: Мешало выполнять обычные повседневные дела.",
      "EN": "Clinician: What brought the patient in initially?\nCompanion: Trembling in her arms and legs was bothering her.\nClinician: How did it affect her life?\nCompanion: It interfered with ordinary daily activities.",
      "KZ": "Дәрігер: Пациент алғаш қабылдауға не үшін келген?\nЕріп келген адам: Қолдары мен аяқтарының дірілдеуі мазалаған.\nДәрігер: Бұл күнделікті өміріне қалай әсер еткен?\nЕріп келген адам: Үйреншікті күнделікті істерін орындауға кедергі болған."
    },
    "stageId": "vp-12-tremor-with-position-r39-position",
    "file": "m12-tremor-with-position-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Дрожание и положение руки",
        "rows": [
          "При повторном осмотре дрожание сохранялось в покое, усиливалось при движении и особенно при определённом положении плеча и локтя; в руках оно было выраженнее слева."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Tremor and posture",
        "rows": [
          "At reassessment, tremor was present at rest, worsened with movement and especially in a particular arm posture, and was stronger on the left."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Діріл мен қол қалпы",
        "rows": [
          "Қайта тексеруде діріл тыныш күйде де байқалған, қимылда және әсіресе қолдың белгілі қалпында күшейген; сол қолда айқынырақ болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/axial-limb-exam": {
    "moduleId": 13,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: На что жаловалась пациентка?\nСопровождающий: Её беспокоило головокружение.\nВрач: Оно появилось постепенно?\nСопровождающий: Нет, началось внезапно.",
      "EN": "Clinician: What did the patient complain of?\nCompanion: She was troubled by dizziness.\nClinician: Did it come on gradually?\nCompanion: No, it began suddenly.",
      "KZ": "Дәрігер: Пациент қандай шағым айтты?\nЕріп келген адам: Басы айналғанын айтты.\nДәрігер: Бас айналу біртіндеп басталды ма?\nЕріп келген адам: Жоқ, кенеттен басталды."
    },
    "stageId": "vp-13-axial-limb-exam-arm",
    "file": "m13-axial-limb-exam-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Рука",
        "rows": [
          "Кроме осевых нарушений, отмечена лёгкая дискоординация левой руки."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Arm",
        "rows": [
          "Besides axial impairment, mild left upper-limb incoordination was reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қол",
        "rows": [
          "Дене осі бұзылысымен бірге сол қолдың жеңіл үйлесімсіздігі байқалған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/eye-trace-position-r31": {
    "moduleId": 13,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изучали в этом наблюдении?\nСопровождающий: Авторы делали записи движений глаз одного человека.\nВрач: Запись получали только в одном положении?\nСопровождающий: Нет, в описании сопоставлены записи, полученные в разных положениях.",
      "EN": "Clinician: What did the report investigate?\nCompanion: The authors recorded one person’s eye movements.\nClinician: Were the recordings made in just one position?\nCompanion: No. The report compares recordings made in different positions.",
      "KZ": "Дәрігер: Бұл бақылауда не зерттелген?\nЕріп келген адам: Авторлар бір адамның көз қимылын тіркеген.\nДәрігер: Жазба тек бір қалыпта түсірілген бе?\nЕріп келген адам: Жоқ. Сипаттамада әртүрлі қалыпта алынған жазбаларды салыстырған."
    },
    "stageId": "vp-13-eye-trace-position-r31-rest",
    "file": "m13-eye-trace-position-r31-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Уже в положении лёжа",
        "rows": [
          "У человека, уже лежавшего на спине, повторялись головокружение и нисходящий нистагм: каждый эпизод ослабевал за 10–15 с."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Already supine",
        "rows": [
          "While already supine, the person had recurrent vertigo and downbeat nystagmus; each episode waned over 10–15 s."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Шалқасынан жатып болғанда",
        "rows": [
          "Шалқасынан жатқан адамда бас айналу мен төмен соғатын нистагм қайталанды; әр эпизод 10–15 с ішінде бәсеңдеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/gait-between-spells": {
    "moduleId": 13,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что происходит во время этих приступов?\nПациент: Появляются неустойчивость, двоение и головокружение.\nВрач: Давно начались приступы? Как часто они бывают сейчас?\nПациент: Всё началось ещё в подростковом возрасте. Теперь приступы бывают чаще.",
      "EN": "Clinician: What happens during these spells?\nPatient: I become unsteady, see double, and feel dizzy.\nClinician: How long ago did this begin? How often does it happen now?\nPatient: It began when I was a teenager. The spells are more frequent now.",
      "KZ": "Дәрігер: Осы ұстамалар кезінде не болады?\nПациент: Теңселіп, көзіме қосарланып көрінеді және басым айналады.\nДәрігер: Бұл қашан басталды? Қазір қаншалықты жиі болады?\nПациент: Жасөспірім кезімде басталды. Қазір ұстамалар жиілеп кетті."
    },
    "stageId": "vp-13-gait-between-spells-between",
    "file": "m13-gait-between-spells-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Между приступами",
        "rows": [
          "Между приступами пациент возвращался к обычному состоянию, кроме лёгкого сохраняющегося двоения."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Between spells",
        "rows": [
          "Between spells he returned to baseline except for persistent mild diplopia."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ұстамалар арасында",
        "rows": [
          "Ұстамалар арасында жеңіл қос көріну қалып, басқа күйі бастапқы деңгейге қайтқан."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "13/speech-timing-isolated-r33": {
    "moduleId": 13,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чем связана эта история?\nСопровождающий: Речь этого человека стала звучать иначе.\nВрач: В описании есть только речь?\nСопровождающий: Нет, авторы описали и другие движения.",
      "EN": "Clinician: What is the main concern here?\nCompanion: This person’s speech began to sound different.\nClinician: Is speech the only thing described?\nCompanion: No. The report describes other movements as well.",
      "KZ": "Дәрігер: Бұл жағдай неге қатысты?\nЕріп келген адам: Бұл адамның сөзі бұрынғыдан басқаша естіле бастаған.\nДәрігер: Есепте сөйлеуі ғана сипатталған ба?\nЕріп келген адам: Жоқ, авторлар басқа қимылдарын да сипаттаған."
    },
    "stageId": "vp-13-speech-timing-isolated-r33-limbs",
    "file": "m13-speech-timing-isolated-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Речь и конечности",
        "rows": [
          "На фоне нарушенного ритма речи пальце-носовые и пяточно-коленные пробы были нормальны с обеих сторон; атаксии походки не описано."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Speech and limbs",
        "rows": [
          "Despite impaired speech rhythm, bilateral finger-to-nose and heel-to-shin performance was normal; no gait ataxia was reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сөйлеу мен аяқ-қол",
        "rows": [
          "Сөйлеу ырғағы бұзылғанымен, саусақ-мұрын және өкше-тізе сынақтары екі жақта қалыпты болды; жүріс атаксиясы сипатталмады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/auditory-stages-r35": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что человек заметил первым?\nСопровождающий: В публикации говорится, что слух ухудшился.\nВрач: Как началось это изменение?\nСопровождающий: Человек заметил его внезапно.",
      "EN": "Clinician: What did the person notice first?\nCompanion: The published account says that their hearing worsened.\nClinician: How did the change begin?\nCompanion: The person noticed it suddenly.",
      "KZ": "Дәрігер: Адам алдымен нені байқаған?\nЕріп келген адам: Жарияланымда есту қабілеті нашарлағаны айтылған.\nДәрігер: Бұл өзгеріс қалай басталған?\nЕріп келген адам: Адам оны кенет байқаған."
    },
    "stageId": "vp-14-auditory-stages-r35-brainstem",
    "file": "m14-auditory-stages-r35-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Ответы разошлись",
        "rows": [
          "При выраженном двустороннем снижении тонального слуха ответа в речевой аудиометрии не наблюдали, а стволовые слуховые вызванные потенциалы были нормальными."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "The results diverged",
        "rows": [
          "Despite severe bilateral loss on pure-tone audiometry and no response on speech audiometry, auditory brainstem evoked potentials were normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Нәтижелер ажырады",
        "rows": [
          "Тондық аудиометрияда есту екі жақты айқын төмендеп, сөйлеу аудиометриясында жауап байқалмады, бірақ ми бағанының есту шақырылған потенциалдары қалыпты болды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-facial-sensory-published": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какой симптом описан в истории?\nСопровождающий: Речь идёт об изменении чувствительности.\nВрач: В какой области?\nСопровождающий: В области лица.",
      "EN": "Clinician: What symptom is described in the history?\nCompanion: A change in sensation is described.\nClinician: In which area?\nCompanion: In the face.",
      "KZ": "Дәрігер: Анамнезде қандай белгі сипатталған?\nЕріп келген адам: Сезімталдықтың өзгеруі туралы айтылған.\nДәрігер: Қай тұста?\nЕріп келген адам: Бет тұсында."
    },
    "stageId": "vp-14-thalamic-facial-sensory-published-laterality",
    "file": "m14-thalamic-facial-sensory-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сторона очага и сторона признака",
        "rows": [
          "МРТ показала острый ишемический очаг в правом таламусе с признаком ограничения диффузии."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Lesion and symptom sides",
        "rows": [
          "MRI showed an acute ischemic lesion in the right thalamus, with evidence of restricted diffusion."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ошақ пен белгінің жақтары",
        "rows": [
          "МРТ оң жақ таламуста диффузияның шектелу белгісі бар жедел ишемиялық ошақты көрсеткен."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-formed-images": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что случилось до поступления?\nСопровождающий: У пациента ненадолго ослабли лицо и конечности с левой стороны.\nВрач: О чём стало известно уже во время наблюдения?\nСопровождающий: Появились яркие зрительные образы, хотя соответствующих предметов вокруг не было.",
      "EN": "Clinician: What happened before the patient arrived?\nCompanion: The face and limbs on the left side were briefly weak.\nClinician: What happened during observation?\nCompanion: The patient saw vivid images without corresponding objects nearby.",
      "KZ": "Дәрігер: Пациент келгенге дейін не болған?\nЕріп келген адам: Бетінің сол жағы мен сол жақ аяқ-қолы уақытша әлсіреген.\nДәрігер: Бақылау кезінде не болған?\nЕріп келген адам: Айналасында сәйкес заттар болмаса да, анық бейнелер көрінген."
    },
    "stageId": "vp-14-thalamic-formed-images-attention",
    "file": "m14-thalamic-formed-images-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Реакция в беседе",
        "rows": [
          "По отчёту внимание пациента можно было легко переключить."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Response in conversation",
        "rows": [
          "The report says the patient was easily redirected."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Әңгімедегі реакция",
        "rows": [
          "Есепте пациенттің зейінін оңай басқаға бұруға болатыны айтылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-memory-formats-r32": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Одна это история или несколько?\nСопровождающий: Все записи относятся к одному наблюдению.\nВрач: Какие материалы в нём есть?\nСопровождающий: Результаты нескольких заданий и снимок.",
      "EN": "Clinician: Is this one case or several?\nCompanion: All the records come from a single observation.\nClinician: What material does it contain?\nCompanion: Results from several tasks and an image.",
      "KZ": "Дәрігер: Бұл бір оқиға ма, әлде бірнешеу ме?\nЕріп келген адам: Барлық жазба бір бақылауға қатысты.\nДәрігер: Онда қандай материалдар бар?\nЕріп келген адам: Бірнеше тапсырманың нәтижелері мен түсірілім бар."
    },
    "stageId": "vp-14-thalamic-memory-formats-r32-recall",
    "file": "m14-thalamic-memory-formats-r32-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два формата ответа",
        "rows": [
          "В отсроченном свободном воспроизведении через 10 минут названо 1 из 10 слов. При выборе узнаны 8 из 10 изученных слов; все 10 новых определены как новые."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two response formats",
        "rows": [
          "At 10-minute free recall, 1 of 10 words was recalled. With choices, 8 of 10 studied words were recognized; all 10 foils were identified as new."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жауаптың екі түрі",
        "rows": [
          "10 минуттан кейін еркін еске түсіруде 10 сөздің 1-еуі айтылды. Нұсқалар берілгенде бұрынғы 10 сөздің 8-і танылды, ал 10 бөгде сөздің бәрі жаңа деп белгіленді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-semantic-selection-published": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая трудность стала заметна в беседе?\nСопровождающий: Человеку было труднее находить нужные слова.\nВрач: Кроме беседы, что есть в материалах?\nСопровождающий: Есть и записи отдельных заданий.",
      "EN": "Clinician: What difficulty became apparent in conversation?\nCompanion: The person had more trouble finding the words they wanted.\nClinician: What is available besides the conversation?\nCompanion: There are records of separate tasks, too.",
      "KZ": "Дәрігер: Әңгіме кезінде қандай қиындық байқалған?\nЕріп келген адам: Керек сөзді табуы қиындаған.\nДәрігер: Әңгімеден бөлек тағы не бар?\nЕріп келген адам: Бөлек берілген тапсырмалардың жазбалары да бар."
    },
    "stageId": "vp-14-thalamic-semantic-selection-published-competition",
    "file": "m14-thalamic-semantic-selection-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Если не нужно произносить слово",
        "rows": [
          "В невербальной задаче выбора лишнего предмета труднее было различать близкие по смыслу варианты."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "When no word must be spoken",
        "rows": [
          "On a nonverbal odd-one-out task, closely related alternatives were particularly difficult."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сөз айтудың қажеті болмаса",
        "rows": [
          "Сөзсіз артық нысанды таңдау тапсырмасында мағынасы жақын нұсқаларды ажырату ерекше қиын болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-upright-balance-r30": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём сообщил пациент?\nСопровождающий: Ему стало трудно удерживать своё положение.\nВрач: Это затруднение было новым?\nСопровождающий: Да. В истории оно описано как новое.",
      "EN": "Clinician: What did the patient report?\nCompanion: He had trouble holding his posture.\nClinician: Was this a new difficulty?\nCompanion: Yes. The history describes it as new.",
      "KZ": "Дәрігер: Пациент не туралы айтқан?\nЕріп келген адам: Дене қалпын сақтап тұру қиындаған.\nДәрігер: Бұл бұрын болмаған қиындық па?\nЕріп келген адам: Иә. Анамнезде ол жаңа қиындық деп сипатталған."
    },
    "stageId": "vp-14-thalamic-upright-balance-r30-posture",
    "file": "m14-thalamic-upright-balance-r30-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что именно затруднено?",
        "rows": [
          "Нужно отделить ведущее затруднение от его возможной причины."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What is impaired?",
        "rows": [
          "Separate the main difficulty from its possible cause."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Нақты не қиын?",
        "rows": [
          "Негізгі қиындығын ықтимал себептен ажыратыңыз."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "14/thalamic-wake-episodes-r33": {
    "moduleId": 14,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какую часть истории нужно уточнить?\nСопровождающий: Что происходило со сном и бодрствованием.\nВрач: С чего стоит начать?\nСопровождающий: Разобраться, когда человек спал, а когда бодрствовал.",
      "EN": "Clinician: Which part of the history needs clarifying?\nCompanion: What was happening with sleep and wakefulness.\nClinician: Where should we start?\nCompanion: By finding out when the person was asleep and when they were awake.",
      "KZ": "Дәрігер: Анамнездің қай тұсын нақтылау керек?\nЕріп келген адам: Ұйқы мен сергектікке қатысты тұсын.\nДәрігер: Неден бастаған жөн?\nЕріп келген адам: Адамның қай кезде ұйықтап, қай кезде сергек болғанын ажыратудан."
    },
    "stageId": "vp-14-thalamic-wake-episodes-r33-timing",
    "file": "m14-thalamic-wake-episodes-r33-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как распределялись состояния?",
        "rows": [
          "На ЭЭГ отмечены повторяющиеся нерегулярные эпизоды и сна, и бодрствования в дневное и ночное время."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How were states distributed?",
        "rows": [
          "EEG showed irregularly recurring episodes of both sleep and wakefulness during the day and at night."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Күйлер қалай таралды?",
        "rows": [
          "ЭЭГ-де күндіз де, түнде де ұйқы мен сергектік эпизодтары ретсіз қайталанды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "15/cortisol-signal-pair": {
    "moduleId": 15,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: После чего пациентка поступила на обследование?\nСопровождающий: Она поступила после потери сознания.\nВрач: О каких ощущениях до этого сообщалось?\nСопровождающий: В описании упоминаются сердцебиение, сонливость и холодный пот.",
      "EN": "Clinician: What happened before the patient came in?\nCompanion: She was admitted after losing consciousness.\nClinician: What symptoms were reported before that?\nCompanion: The report mentions a racing heart, drowsiness and cold sweating.",
      "KZ": "Дәрігер: Пациент тексеруге не себептен түскен?\nЕріп келген адам: Есінен танып қалғаннан кейін түскен.\nДәрігер: Оның алдында не байқалған?\nЕріп келген адам: Сипаттамада жүрек қағуы, ұйқышылдық және суық тер аталған."
    },
    "stageId": "vp-15-cortisol-signal-pair-mineral",
    "file": "m15-cortisol-signal-pair-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Другие показатели",
        "rows": [
          "Активность ренина и альдостерон были описаны как нормальные."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Other markers",
        "rows": [
          "Renin activity and aldosterone were reported as normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Басқа көрсеткіштер",
        "rows": [
          "Ренин белсенділігі мен альдостерон қалыпты деп сипатталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "15/cycle-and-central-signals": {
    "moduleId": 15,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось с циклом?\nПациент: Раньше месячные были регулярными, а теперь прекратились.\nВрач: Что изменилось в вашей жизни за несколько месяцев до этого?\nПациент: Нагрузка выросла, и я стала питаться менее регулярно.",
      "EN": "Clinician: What changed with your cycle?\nPatient: My periods used to be regular, but now they have stopped.\nClinician: What changed in the preceding months?\nPatient: I was training more, and my meals became less regular.",
      "KZ": "Дәрігер: Етеккір цикліңізде не өзгерді?\nПациент: Бұрын етеккірім тұрақты болатын, қазір тоқтап қалды.\nДәрігер: Оған дейінгі бірнеше айда не өзгерді?\nПациент: Жүктемем артты, тамақтану тәртібім бұзылды."
    },
    "stageId": "vp-15-cycle-and-central-signals-context",
    "file": "m15-cycle-and-central-signals-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Нагрузка и питание",
        "rows": [
          "В её дневнике рост тренировок совпал с нерегулярными приёмами пищи; масса тела почти не менялась."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Activity and intake",
        "rows": [
          "Her diary shows increased training alongside irregular meals, with little change in body weight."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жүктеме мен тамақтану",
        "rows": [
          "Күнделікте жаттығу көбейіп, тамақтану ретсіз болған; дене массасы аз өзгерген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "15/spontaneous-temperature-episodes-r34": {
    "moduleId": 15,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что заметили во время этих эпизодов?\nСопровождающий: Менялась температура, и человек иногда путался.\nВрач: Наблюдения записывали в разное время?\nСопровождающий: Да. Есть записи из разных периодов.",
      "EN": "Clinician: What was noticed during these spells?\nCompanion: The person’s temperature changed, and they seemed confused.\nClinician: Were the observations recorded at different times?\nCompanion: Yes. There are records from separate periods.",
      "KZ": "Дәрігер: Бұл жағдайлар кезінде не байқалған?\nЕріп келген адам: Дене қызуы өзгеріп, санасы шатасқан.\nДәрігер: Бақылаулар әртүрлі уақытта жазылды ма?\nЕріп келген адам: Иә, әр кезеңнен жазбалар бар."
    },
    "stageId": "vp-15-spontaneous-temperature-episodes-r34-episode",
    "file": "m15-spontaneous-temperature-episodes-r34-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что значат 30–34 °C?",
        "rows": [
          "При пяти поступлениях периферическая температура была 30–34 °C; при эпизодах отмечалась спутанность сознания."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What does 30–34 °C mean?",
        "rows": [
          "Across five admissions, peripheral temperature ranged from 30 to 34 °C; confusion accompanied the episodes."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "30–34 °C нені білдіреді?",
        "rows": [
          "Бес рет ауруханаға түскенде шеткі температура 30–34 °C болды; эпизодтарда сана шатасуы байқалды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "15/stalk-axis-pairs-r29": {
    "moduleId": 15,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какие материалы будут в этом случае?\nСопровождающий: Авторы представили лабораторные данные.\nВрач: Можем ли мы заранее назвать их значения?\nСопровождающий: Нет. Откроем данные по ходу разбора.",
      "EN": "Clinician: What material will we use in this case?\nCompanion: The authors presented laboratory data.\nClinician: Should we state the values beforehand?\nCompanion: No. The data will be opened during the case.",
      "KZ": "Дәрігер: Бұл жағдайда қандай материалдар қолданылады?\nЕріп келген адам: Авторлар зертханалық деректерді ұсынған.\nДәрігер: Мәндерін алдын ала айту керек пе?\nЕріп келген адам: Жоқ. Деректерді талдау барысында ашамыз."
    },
    "stageId": "vp-15-stalk-axis-pairs-r29-thyroid",
    "file": "m15-stalk-axis-pairs-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сочетание показателей",
        "rows": [
          "В таблице отдельно приведены тиреоидный гормон и тропный сигнал."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Reading the pair",
        "rows": [
          "The table lists a thyroid hormone and a tropic signal separately."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көрсеткіштерді жұппен оқу",
        "rows": [
          "Кестеде қалқанша без гормоны мен троптық сигнал бөлек берілген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "15/thirst-and-avp-r31": {
    "moduleId": 15,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что в истории отмечено о жажде?\nСопровождающий: Человек жажды не ощущал.\nВрач: Это то, что он сам чувствовал?\nСопровождающий: Да, речь именно об ощущении жажды.",
      "EN": "Clinician: What does the history say about thirst?\nCompanion: The person did not feel thirsty.\nClinician: Is that what the person felt?\nCompanion: Yes, it is about the sensation of thirst itself.",
      "KZ": "Дәрігер: Анамнезде шөл туралы не айтылған?\nЕріп келген адам: Адам шөлдемеген.\nДәрігер: Бұл оның өз сезімі ме?\nЕріп келген адам: Иә, сөз адамның шөлді сезінуі туралы."
    },
    "stageId": "vp-15-thirst-and-avp-r31-thirst",
    "file": "m15-thirst-and-avp-r31-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Ощущение и кровь",
        "rows": [
          "Осмоляльность плазмы была повышена, но человек не ощущал жажды."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Sensation and blood",
        "rows": [
          "Plasma osmolality was elevated, but the person did not feel thirsty."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сезім және қан",
        "rows": [
          "Плазма осмоляльдығы жоғары болғанымен, адам шөл сезбеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "16/memory-around-a-spell": {
    "moduleId": 16,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Почему человека начали обследовать?\nСопровождающий: В описании говорится о проблемах с памятью.\nВрач: Что случилось во время повторной оценки?\nСопровождающий: Возник короткий эпизод спутанности. Затем обычная речь вернулась.",
      "EN": "Clinician: Why was the person being assessed?\nCompanion: The report describes memory difficulties.\nClinician: What happened at the follow-up assessment?\nCompanion: There was a brief spell of confusion. The person’s usual speech then returned.",
      "KZ": "Дәрігер: Пациент неліктен тексерілген?\nЕріп келген адам: Сипаттамада есте сақтау қиындағаны айтылған.\nДәрігер: Қайта бағалау кезінде не болған?\nЕріп келген адам: Қысқа уақыт санасы шатасқан. Кейін сөйлеуі қалпына келген."
    },
    "stageId": "vp-16-memory-around-a-spell-spell",
    "file": "m16-memory-around-a-spell-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сам эпизод",
        "rows": [
          "В наблюдавшемся эпизоде отмечены бледность, повторное глотание, дезориентация и нарушение понимания."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "The observed spell",
        "rows": [
          "The observed episode included pallor, repetitive swallowing, disorientation, and impaired comprehension."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бақыланған эпизод",
        "rows": [
          "Бақыланған эпизодта бозару, қайталама жұтыну, бағдарсыздық және түсіну қиындығы болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "16/oral-exploration-after-illness": {
    "moduleId": 16,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что происходило до обследования?\nСопровождающий: У него были высокая температура и головная боль.\nВрач: Что ещё отмечено в истории до обследования?\nСопровождающий: Он был спутан. После этого его обследовали.",
      "EN": "Clinician: What happened before the assessment?\nCompanion: He had a fever and a headache.\nClinician: What else is noted before the assessment?\nCompanion: He was confused. He was assessed after this.",
      "KZ": "Дәрігер: Тексеруге дейін не болды?\nЕріп келген адам: Оның дене қызуы көтеріліп, басы ауырды.\nДәрігер: Тексеруге дейін тағы не байқалған?\nЕріп келген адам: Санасы шатасқан. Содан кейін тексерілген."
    },
    "stageId": "vp-16-oral-exploration-after-illness-objects",
    "file": "m16-oral-exploration-after-illness-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Предметы и еда",
        "rows": [
          "После улучшения бодрствования описаны усиленное пищевое поведение и кусание непищевых предметов."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Objects and food",
        "rows": [
          "After alertness improved, the report describes increased eating and biting nonfood objects."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Заттар мен тағам",
        "rows": [
          "Сергектік артқаннан кейін тамақтану күшейіп, тағам емес заттарды тістеу сипатталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "16/recent-event-tract": {
    "moduleId": 16,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какие трудности вас беспокоят?\nСопровождающий: Трудности с памятью о недавних событиях.\nВрач: Есть записи только об одном визите?\nСопровождающий: Нет. В истории есть наблюдения в разные сроки.",
      "EN": "Clinician: What difficulty are you concerned about?\nCompanion: Trouble remembering recent events.\nClinician: Are there notes from only one visit?\nCompanion: No. The case includes observations from different times.",
      "KZ": "Дәрігер: Қандай қиындық сізді алаңдатады?\nЕріп келген адам: Жақында болған оқиғаларды есінде сақтау қиын.\nДәрігер: Бір ғана қабылдаудың жазбасы бар ма?\nЕріп келген адам: Жоқ, бірнеше кезеңдегі бақылаулар бар."
    },
    "stageId": "vp-16-recent-event-tract-scan",
    "file": "m16-recent-event-tract-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Первое изображение",
        "rows": [
          "Ранняя МРТ выявила небольшую область ограничения диффузии в обеих колоннах переднего свода."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Initial imaging",
        "rows": [
          "Early MRI showed a small focus of restricted diffusion involving both columns of the anterior fornix."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Алғашқы бейнелеу",
        "rows": [
          "Ерте МРТ алдыңғы күмбездің екі бағанында диффузия шектеуінің шағын ошағын көрсетті."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "17/knowing-without-conditioning": {
    "moduleId": 17,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём это опубликованное наблюдение?\nСопровождающий: Авторы разбирали, что для человека означали предъявленные сигналы.\nВрач: Результат сейчас уже известен студенту?\nСопровождающий: Нет. Записи будем разбирать позднее.",
      "EN": "Clinician: What is this published case about?\nCompanion: The authors considered what the presented signals meant to the person.\nClinician: Will the learner see the result now?\nCompanion: No. We will look at the records later.",
      "KZ": "Дәрігер: Бұл жарияланған жағдай не туралы?\nЕріп келген адам: Авторлар көрсетілген сигналдардың адам үшін нені білдіргенін қарастырған.\nДәрігер: Студент нәтижені қазір көре ме?\nЕріп келген адам: Жоқ. Жазбаларды кейін талдаймыз."
    },
    "stageId": "vp-17-knowing-without-conditioning-contrast",
    "file": "m17-knowing-without-conditioning-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Знание есть, условный ответ не выявлен",
        "rows": [
          "Пациент усвоил явные сведения о сочетании зрительных или звуковых сигналов. Условные автономные ответы не выработались."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Knowledge without the measured conditioned response",
        "rows": [
          "The patient learned the explicit visual or auditory cue pairings but did not acquire conditioned autonomic responses."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Білім бар, шартты жауап анықталмаған",
        "rows": [
          "Пациент көру не есту белгілерінің жұптарын айқын меңгерген, бірақ шартты автономдық жауап қалыптаспаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "17/laugh-without-joy-r38": {
    "moduleId": 17,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чем пациентка обратилась?\nСопровождающий: У неё повторялись приступы смеха.\nВрач: Получалось их остановить?\nСопровождающий: Нет, она не могла остановиться.",
      "EN": "Clinician: What brought the patient in?\nCompanion: She kept having bouts of laughter.\nClinician: Could she stop them?\nCompanion: No, she could not stop laughing.",
      "KZ": "Дәрігер: Пациент дәрігерге қандай шағыммен келді?\nЕріп келген адам: Ол қайта-қайта күліп кететін.\nДәрігер: Күлкісін тоқтата алған ба?\nЕріп келген адам: Жоқ, күліп кеткенде тоқтай алмаған."
    },
    "stageId": "vp-17-laugh-without-joy-r38-functional",
    "file": "m17-laugh-without-joy-r38-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Функциональная запись",
        "rows": [
          "При исходной фМРТ авторы описали усиленный сигнал в области моста в трёх разных заданиях."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Functional imaging",
        "rows": [
          "During the initial fMRI session, the authors reported an enhanced pontine response across three different tasks."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Функционалдық кескін",
        "rows": [
          "Алғашқы фМРТ-да авторлар үш түрлі тапсырмада ми көпірі аймағының жауабы күшейгенін сипаттаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "17/listening-and-feeling-r36": {
    "moduleId": 17,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Почему пациентка проходила обследование?\nСопровождающий: В описании сказано, что приступы продолжались на фоне лечения.\nВрач: Что врачи записывали во время наблюдения?\nСопровождающий: Отдельно записали её ответы на звуки и электрическую активность.",
      "EN": "Clinician: Why was the patient being evaluated?\nCompanion: The report says the episodes continued despite treatment.\nClinician: What did the clinicians record during observation?\nCompanion: They recorded her responses to sounds and electrical activity separately.",
      "KZ": "Дәрігер: Пациент неліктен тексеруден өткен?\nЕріп келген адам: Сипаттамада емге қарамастан ұстамалар жалғасқаны айтылған.\nДәрігер: Бақылау кезінде дәрігерлер нені тіркеген?\nЕріп келген адам: Оның дыбысқа берген жауаптары мен электрлік белсенділігін бөлек тіркеген."
    },
    "stageId": "vp-17-listening-and-feeling-r36-ratings",
    "file": "m17-listening-and-feeling-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Категория и предпочтение",
        "rows": [
          "Категории совпали с опубликованной сравнительной группой для 37 из 40 фрагментов. Фрагменты, отмеченные как гневные, пациентке не нравились."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Category and preference",
        "rows": [
          "Her categories matched the published reference for 37 of 40 excerpts. She disliked those she rated as angry."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Санат пен ұнату",
        "rows": [
          "40 үзіндінің 37-сінде пациент атаған санат жарияланған салыстыру тобымен сәйкес болды. Ашу сезімін білдіреді деп бағалаған үзінділерді ұнатпаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "17/tone-expression-gap": {
    "moduleId": 17,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какое изменение стало поводом для наблюдения?\nСопровождающий: У человека изменилась речь.\nВрач: Как это началось, постепенно или внезапно?\nСопровождающий: Внезапно.",
      "EN": "Clinician: What change prompted the observation?\nCompanion: The person’s speech changed.\nClinician: Did the change come on gradually or suddenly?\nCompanion: It happened suddenly.",
      "KZ": "Дәрігер: Қандай өзгеріс назар аудартты?\nЕріп келген адам: Адамның сөйлеуі өзгерді.\nДәрігер: Бұл біртіндеп пе, әлде кенет пе?\nЕріп келген адам: Кенеттен."
    },
    "stageId": "vp-17-tone-expression-gap-contrast",
    "file": "m17-tone-expression-gap-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Свой голос и чужой",
        "rows": [
          "Пациент не мог менять эмоциональную интонацию повторяемых предложений, но распознавал эмоциональное намерение в речи обследующего."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "One's voice and another’s",
        "rows": [
          "The patient could not alter emotional tone in repeated sentences but accurately interpreted the examiner’s emotional intent."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Өз дауысы мен өзгенің дауысы",
        "rows": [
          "Пациент қайталаған сөйлемнің эмоциялық үнін өзгерте алмаған, бірақ тексеруші сөзінің эмоциялық ниетін таныған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/exact-and-approximate-number": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чем возникла трудность?\nСопровождающий: С заданиями, в которых есть числа.\nВрач: В записи приведено одно задание?\nСопровождающий: Нет, в ней несколько разных заданий с числами.",
      "EN": "Clinician: What was causing difficulty?\nCompanion: Tasks that involve numbers.\nClinician: Does the report describe just one task?\nCompanion: No. It includes several different number tasks.",
      "KZ": "Дәрігер: Қандай нәрсе қиындық туғызған?\nЕріп келген адам: Сандар қолданылатын тапсырмалар.\nДәрігер: Жазбада бір ғана тапсырма сипатталған ба?\nЕріп келген адам: Жоқ, сандармен берілген бірнеше түрлі тапсырма бар."
    },
    "stageId": "vp-18-exact-and-approximate-number-contrast",
    "file": "m18-exact-and-approximate-number-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сопоставление двух задач",
        "rows": [
          "При одинаковых слагаемых ответ 5 приняли, а ответ 9 отвергли."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Comparing the two judgments",
        "rows": [
          "With the same operands, five was accepted and nine rejected."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі бағалауды салыстыру",
        "rows": [
          "Қосылғыштар бірдей болғанда бес қабылданып, тоғыз теріске шығарылды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/handwriting-output": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём опубликованный случай?\nСопровождающий: Авторы разбирали несколько заданий со словами.\nВрач: Посмотрим результаты сразу?\nСопровождающий: Нет. Сначала рассмотрим задания по отдельности.",
      "EN": "Clinician: What is the published case about?\nCompanion: The authors considered several tasks involving words.\nClinician: Do we look at the results right away?\nCompanion: No. First we consider the tasks separately.",
      "KZ": "Дәрігер: Жарияланған жағдай не туралы?\nЕріп келген адам: Авторлар сөздермен орындалатын бірнеше тапсырманы қарастырған.\nДәрігер: Нәтижелерді бірден көреміз бе?\nЕріп келген адам: Жоқ. Алдымен тапсырмаларды жеке-жеке қараймыз."
    },
    "stageId": "vp-18-handwriting-output-copy",
    "file": "m18-handwriting-output-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Копирование",
        "rows": [
          "Копирование также было нарушено; образец письма был доступен."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Copying",
        "rows": [
          "Copying was impaired even with a written model available."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көшіру",
        "rows": [
          "Жазу үлгісі болғанымен, көшіру де бұзылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/letter-word-dissociation-r24": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Из-за чего человек обратился?\nСопровождающий: Стало трудно читать.\nВрач: Это было привычной трудностью?\nСопровождающий: Нет, трудность появилась недавно.",
      "EN": "Clinician: What prompted the visit?\nCompanion: Reading had become difficult.\nClinician: Had reading always been a problem?\nCompanion: No, the difficulty was new.",
      "KZ": "Дәрігер: Адам не үшін дәрігерге жүгінді?\nЕріп келген адам: Оқу қиындай бастаған.\nДәрігер: Бұрын да оқу қиын болған ба?\nЕріп келген адам: Жоқ, бұл қиындығы жаңадан пайда болған."
    },
    "stageId": "vp-18-letter-word-dissociation-r24-reading",
    "file": "m18-letter-word-dissociation-r24-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что именно нарушено?",
        "rows": [
          "В публикации описаны пробы с буквами, словами и письмом."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What specifically is impaired?",
        "rows": [
          "The publication describes tests involving letters, words, and writing."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Нақты не бұзылған?",
        "rows": [
          "Мақалада әріп, сөз және жазу сынақтары сипатталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/object-width-two-actions-r29": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что сопоставляли в опубликованном наблюдении?\nСопровождающий: Авторы сравнивали условия выполнения заданий у одной участницы.\nВрач: Что ей предлагали сделать в одном из условий?\nСопровождающий: Развести пальцы на расстояние, которое, по её мнению, соответствовало ширине.",
      "EN": "Clinician: What did the published report compare?\nCompanion: The authors compared how one participant performed tasks under different conditions.\nClinician: What was she asked to do in one condition?\nCompanion: To spread her fingers by the distance she thought matched the width.",
      "KZ": "Дәрігер: Жарияланған бақылауда нені салыстырған?\nЕріп келген адам: Бір қатысушының тапсырманы әртүрлі жағдайда орындауын салыстырған.\nДәрігер: Бір жағдайда одан не істеуді сұраған?\nЕріп келген адам: Саусақтарының арасын өзі болжаған енге тең етіп ашуды сұраған."
    },
    "stageId": "vp-18-object-width-two-actions-r29-no-vision",
    "file": "m18-object-width-two-actions-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Зрение во время движения",
        "rows": [
          "Ширина продолжала влиять на захват, даже когда зрение было полностью исключено во время самого движения."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Vision during movement",
        "rows": [
          "Width still scaled grasp when vision was fully suppressed during the movement itself."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қимыл кезіндегі көру",
        "rows": [
          "Қимылдың өзінде көру толық шектелсе де, ен ұстау аралығына әсер еткен."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/scene-integration-posterior-r40": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что стало поводом для направления?\nСопровождающий: У человека возникли выраженные трудности со зрением.\nВрач: Почему здесь рассматривают отдельное обследование?\nСопровождающий: Именно из-за этих трудностей его и направили на обследование.",
      "EN": "Clinician: What prompted the referral?\nCompanion: The person had marked visual difficulties.\nClinician: Why was this separate assessment arranged?\nCompanion: The visual difficulties were the reason for the referral.",
      "KZ": "Дәрігер: Тексеруге жіберуге не себеп болды?\nЕріп келген адам: Көруде айқын қиындықтар пайда болған.\nДәрігер: Бұл адам неге арнайы тексеруге жіберілді?\nЕріп келген адам: Дәл сол көру қиындығына байланысты жіберілген."
    },
    "stageId": "vp-18-scene-integration-posterior-r40-imaging",
    "file": "m18-scene-integration-posterior-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Структура и обмен",
        "rows": [
          "МРТ выявила заднюю корковую атрофию, ФДГ-ПЭТ — задний гипометаболизм."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Structure and metabolism",
        "rows": [
          "MRI showed posterior cortical atrophy and FDG-PET showed posterior hypometabolism."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Құрылым мен алмасу",
        "rows": [
          "МРТ артқы қыртыс атрофиясын, ФДГ-ПЭТ артқы гипометаболизмді анықтаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/spoken-signal-access-r34": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Откуда возникла жалоба?\nСопровождающий: Человеку было трудно воспринимать устные слова.\nВрач: Это возникло ненадолго?\nСопровождающий: Нет. Такая трудность сохранялась долго.",
      "EN": "Clinician: What difficulty was reported?\nCompanion: The person had trouble picking out spoken words.\nClinician: Was it only temporary?\nCompanion: No. The difficulty persisted for a long time.",
      "KZ": "Дәрігер: Қандай шағым айтылған?\nЕріп келген адам: Ауызша айтылған сөздерді қабылдау қиын болған.\nДәрігер: Бұл қысқа уақытқа ғана созылған ба?\nЕріп келген адам: Жоқ, бұл қиындық ұзақ сақталған."
    },
    "stageId": "vp-18-spoken-signal-access-r34-contrast",
    "file": "m18-spoken-signal-access-r34-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Речь и прочие звуки",
        "rows": [
          "Узнавание музыки и окружающих звуков было нормальным в описанной оценке."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Speech and other sounds",
        "rows": [
          "Recognition of music and environmental sounds was normal in the reported assessment."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сөйлеу мен басқа дыбыстар",
        "rows": [
          "Музыка мен орта дыбыстарын тану сипатталған бағалауда қалыпты болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "18/two-hands-praxis": {
    "moduleId": 18,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что сравнивали в опубликованном случае?\nСопровождающий: Авторы сопоставляли выполнение знакомых действий.\nВрач: Сделаем вывод до просмотра записи?\nСопровождающий: Нет. Сначала познакомимся с отдельными заданиями.",
      "EN": "Clinician: What was compared in the published case?\nCompanion: The authors compared performance of familiar actions.\nClinician: Should we draw a conclusion before seeing the record?\nCompanion: No. First we will look at the individual tasks.",
      "KZ": "Дәрігер: Жарияланған жағдайда нені салыстырған?\nЕріп келген адам: Авторлар таныс әрекеттердің орындалуын салыстырған.\nДәрігер: Жазбаны көрместен қорытынды жасаймыз ба?\nЕріп келген адам: Жоқ. Алдымен тапсырмаларды жеке қараймыз."
    },
    "stageId": "vp-18-two-hands-praxis-disconnect",
    "file": "m18-two-hands-praxis-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Связи полушарий",
        "rows": [
          "В начале наблюдения авторы описали функционально полное разобщение полушарий через мозолистое тело."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Interhemispheric connections",
        "rows": [
          "Early in the case, the authors described functionally complete callosal disconnection."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ми сыңарларының байланысы",
        "rows": [
          "Бастапқыда авторлар сүйелді дене арқылы ми сыңарларының қызметтік толық ажырауын сипаттады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/exertional-throat-sensation-r40": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что беспокоило пациента?\nСопровождающий: Жжение в горле.\nВрач: Когда оно появлялось?\nСопровождающий: При физической нагрузке. Это повторялось.",
      "EN": "Clinician: What was bothering the patient?\nCompanion: A burning feeling in the throat.\nClinician: When did it come on?\nCompanion: During physical exertion. It happened repeatedly.",
      "KZ": "Дәрігер: Пациентті не мазалаған?\nЕріп келген адам: Тамағы ашыған.\nДәрігер: Бұл қай кезде болған?\nЕріп келген адам: Дене жүктемесі кезінде. Бірнеше рет қайталанған."
    },
    "stageId": "vp-19-exertional-throat-sensation-r40-vessel",
    "file": "m19-exertional-throat-sensation-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сопутствующая анатомическая находка",
        "rows": [
          "В отчёте описано сужение 99% в средней части передней межжелудочковой ветви левой коронарной артерии."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "An accompanying anatomical finding",
        "rows": [
          "The report found 99% narrowing in the mid left anterior descending coronary artery."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қосымша анатомиялық дерек",
        "rows": [
          "Мақалада сол алдыңғы төмендейтін тәж артериясының орта бөлігінде 99% тарылу анықталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/forearm-sensory-profile": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какой осмотр описан в публикации?\nСопровождающий: Это осмотр чувствительности руки.\nВрач: Какие её участки рассматривали?\nСопровождающий: Речь идёт о предплечье и кисти.",
      "EN": "Clinician: What kind of examination does the report describe?\nCompanion: A sensory examination of the arm.\nClinician: Which areas does the report focus on?\nCompanion: The forearm and the hand.",
      "KZ": "Дәрігер: Мақалада қандай тексеру сипатталған?\nЕріп келген адам: Қолдың сезімталдығын тексеру.\nДәрігер: Қолдың қай бөліктері қарастырылған?\nЕріп келген адам: Білек пен қол басы туралы айтылған."
    },
    "stageId": "vp-19-forearm-sensory-profile-symbols",
    "file": "m19-forearm-sensory-profile-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Различение",
        "rows": [
          "Двухточечное различение и графестезия были сохранены."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Discrimination",
        "rows": [
          "Two-point discrimination and graphesthesia were preserved."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ажырату",
        "rows": [
          "Екі нүктені ажырату мен графестезия сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/itch-with-sensory-loss": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вас сейчас беспокоит?\nПациент: Сильный зуд.\nВрач: Где именно вы его чувствуете?\nПациент: В той же области, которая была поражена во время болезни.",
      "EN": "Clinician: What is bothering you now?\nPatient: Intense itching.\nClinician: Where do you feel it?\nPatient: In the same area that was affected during the illness.",
      "KZ": "Дәрігер: Қазір не мазалайды?\nПациент: Қатты қышиды.\nДәрігер: Нақты қай жеріңіз қышиды?\nПациент: Ауру кезінде зақымданған сол жерім қышиды."
    },
    "stageId": "vp-19-itch-with-sensory-loss-coexist",
    "file": "m19-itch-with-sensory-loss-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сосуществование положительного и отрицательного признаков",
        "rows": [
          "В зудящей зоне потеря эпидермальной иннервации оценена примерно в 96%; количественная оценка показала выраженное нарушение большинства других сенсорных функций."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Positive and negative findings together",
        "rows": [
          "The itchy area showed about 96% loss of epidermal innervation; quantitative sensory findings showed severe impairment of most other modalities."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Оң және теріс белгілер қатар",
        "rows": [
          "Қышыған аймақта эпидермис жүйкеленуі шамамен 96% азайған; сандық сезім бағалауы басқа модальдіктердің көбі айқын төмендегенін көрсетті."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/pain-response-dissociation-r25": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что в этой истории стоит уточнить?\nСопровождающий: Что человек чувствовал и как он реагировал.\nВрач: Описано только то, что он ощущал?\nСопровождающий: Нет. В отчёте есть и рассказ об ощущениях, и наблюдения за реакциями.",
      "EN": "Clinician: What do we need to clarify about this case?\nCompanion: What the person felt and how they responded.\nClinician: Is the report only about what they felt?\nCompanion: No. It records their sensations and describes their reactions.",
      "KZ": "Дәрігер: Осы жағдайда нені нақтылау қажет?\nЕріп келген адам: Адамның не сезгенін және қалай жауап бергенін.\nДәрігер: Есепте тек сезгені жазылған ба?\nЕріп келген адам: Жоқ. Сезгені де, жауап реакциялары да сипатталған."
    },
    "stageId": "vp-19-pain-response-dissociation-r25-detection",
    "file": "m19-pain-response-dissociation-r25-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Ощущение и видимая реакция",
        "rows": [
          "Авторы отдельно описали восприятие воздействий и защитные движения."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Sensation and visible response",
        "rows": [
          "The authors described perception and defensive movements separately."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сезіну және байқалған жауап",
        "rows": [
          "Авторлар әсерді сезіну мен қорғаныш қимылдарын бөлек сипаттаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/shape-and-object-r36": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Почему пациентка снова пришла на обследование?\nСопровождающий: В её истории отмечены временные симптомы.\nВрач: С какой стороны они возникали?\nСопровождающий: С левой.",
      "EN": "Clinician: Why did the patient return for assessment?\nCompanion: Her history includes temporary symptoms.\nClinician: On which side did they occur?\nCompanion: On the left.",
      "KZ": "Дәрігер: Пациент неліктен қайта тексерілуге келген?\nЕріп келген адам: Анамнезінде уақытша белгілер болғаны айтылған.\nДәрігер: Олар қай жақта болған?\nЕріп келген адам: Сол жақта."
    },
    "stageId": "vp-19-shape-and-object-r36-objects",
    "file": "m19-shape-and-object-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Формы и предметы",
        "rows": [
          "Плоские формы: 3/10 левой рукой, 10/10 правой. Бытовые предметы: 15/15 каждой рукой, но левой рукой распознавание было медленнее."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Shapes and objects",
        "rows": [
          "Flat shapes: 3/10 left, 10/10 right. Everyday objects: 15/15 with either hand, but slower with the left hand."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Пішіндер мен заттар",
        "rows": [
          "Жазық пішіндер: сол қол 3/10, оң қол 10/10. Тұрмыстық заттар: екі қолмен де 15/15, бірақ сол қолмен баяуырақ."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/tactile-extinction-pair-r29": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какую сторону ощущений рассматривает эта история?\nСопровождающий: То, как человек чувствует прикосновения.\nВрач: Что лучше уточнить сначала?\nСопровождающий: Что именно человек замечает при касании.",
      "EN": "Clinician: Which kind of sensation is this case about?\nCompanion: How the person feels touch.\nClinician: What should be clarified first?\nCompanion: What the person notices when they are touched.",
      "KZ": "Дәрігер: Бұл жағдайда сезімнің қай түрі қарастырылады?\nЕріп келген адам: Адамның жанасуды қалай сезетіні.\nДәрігер: Алдымен нені нақтылаған дұрыс?\nЕріп келген адам: Қол тигенде адамның нені байқайтынын."
    },
    "stageId": "vp-19-tactile-extinction-pair-r29-compare",
    "file": "m19-tactile-extinction-pair-r29-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Две доли",
        "rows": [
          "Слева: 90% при одиночном касании, 29% при двустороннем."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two proportions",
        "rows": [
          "Left detection was 90% alone and 29% during bilateral touch."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі үлес",
        "rows": [
          "Сол жақ жеке 90%, екіжақтыда 29% анықталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "19/weight-and-feedback-r35": {
    "moduleId": 19,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что решили сопоставить авторы наблюдения?\nСопровождающий: Они сопоставили сенсорный осмотр с выполнением заданий.\nВрач: Какие сведения входят в эту часть наблюдения?\nСопровождающий: В описании есть оценка прикосновения и чувства положения тела. В заданиях сравнили два условия.",
      "EN": "Clinician: What did the authors compare in this report?\nCompanion: They compared a sensory examination with how the person performed the tasks.\nClinician: What information is included?\nCompanion: The report covers touch and the sense of body position. The tasks were compared under two conditions.",
      "KZ": "Дәрігер: Бақылау авторлары нені салыстырған?\nЕріп келген адам: Сезімталдықты тексеру мен тапсырмалардың орындалуын салыстырған.\nДәрігер: Бұл сипаттамаға не кірген?\nЕріп келген адам: Жанасу мен дене қалпын сезу бағаланған. Тапсырмаларды екі жағдайда салыстырған."
    },
    "stageId": "vp-19-weight-and-feedback-r35-vision",
    "file": "m19-weight-and-feedback-r35-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Если зрение исключено",
        "rows": [
          "При закрытых глазах участник различал 200 г и 400 г; сопоставимой тонкой оценки авторы не наблюдали."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Without visual inspection",
        "rows": [
          "With eyes closed, the participant could distinguish 200 g from 400 g; similarly fine discrimination was not reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көру мүмкін болмағанда",
        "rows": [
          "Көз жұмулы кезде қатысушы 200 г бен 400 г-ды ажыратқан; бұрынғыдай кіші айырманы ажыратуы байқалмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/chromatic-edge": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что происходило в этом наблюдении?\nСопровождающий: Один участник выполнял задания со зрительными образцами.\nВрач: Это было одно задание?\nСопровождающий: Нет, в публикации описано несколько заданий.",
      "EN": "Clinician: What happened in this observation?\nCompanion: One participant worked on tasks with visual samples.\nClinician: Was it a single task?\nCompanion: No. The published report describes several tasks.",
      "KZ": "Дәрігер: Бұл бақылауда не болған?\nЕріп келген адам: Бір қатысушы көру үлгілерімен тапсырмалар орындаған.\nДәрігер: Бұл бір ғана тапсырма ма?\nЕріп келген адам: Жоқ, жарияланымда бірнеше тапсырма сипатталған."
    },
    "stageId": "vp-20-chromatic-edge-contact",
    "file": "m20-chromatic-edge-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Условие соприкосновения",
        "rows": [
          "В исследовании не удавалось идентифицировать отдельные цвета, но лишний цветовой участок находили при соприкосновении полей даже при одинаковой яркости."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "When patches touch",
        "rows": [
          "Individual colors could not be identified, but the odd patch could be selected when patches abutted, even at matched luminance."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Өрістер түйіскенде",
        "rows": [
          "Жеке түстер анықталмады, бірақ өрістер түйіскенде жарықтығы тең болса да артық түс өрісі табылды."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/face-presentation-r36": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая трудность привела человека на приём?\nСопровождающий: Лица стали выглядеть для него непривычно.\nВрач: Это был краткий эпизод?\nСопровождающий: Нет, такое восприятие сохранялось долго.",
      "EN": "Clinician: What brought the person in?\nCompanion: People’s faces started looking unusual to them.\nClinician: Was it just a brief episode?\nCompanion: No, the change in how faces looked persisted.",
      "KZ": "Дәрігер: Адам қабылдауға не себепті келген?\nЕріп келген адам: Адамдардың бет-әлпеті оған бұрынғыдан өзгеше көріне бастаған.\nДәрігер: Бұл қысқа уақыттық жағдай болған ба?\nЕріп келген адам: Жоқ, бет-әлпеттің өзгеше көрінуі ұзақ сақталған."
    },
    "stageId": "vp-20-face-presentation-r36-contrast",
    "file": "m20-face-presentation-r36-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Лицо и изображение",
        "rows": [
          "Лица при личной встрече казались искажёнными, но изображения лиц на экране и бумаге и обычные предметы не казались искажёнными."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Faces and images",
        "rows": [
          "Faces appeared distorted in person, but the patient did not report distortions in facial images on screens or paper, or in ordinary objects."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бет пен сурет",
        "rows": [
          "Бетпе-бет кездескенде беттер бұрмаланып көрінген, бірақ экран мен қағаздағы бет суреттері және кәдімгі заттар бұрмаланбаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/hemifield-size-distortion": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что человек заметил в повседневной жизни?\nСопровождающий: Он рассказал, что иногда предметы кажутся меньше.\nВрач: Это заметно в определённой части поля зрения?\nСопровождающий: По его словам, слева.",
      "EN": "Clinician: What did the person notice in daily life?\nCompanion: They reported that objects sometimes looked smaller.\nClinician: Did this happen in a particular part of their visual field?\nCompanion: They described it on the left.",
      "KZ": "Дәрігер: Адам күнделікті өмірде нені байқаған?\nЕріп келген адам: Кейде заттар кішірек көрінетінін айтқан.\nДәрігер: Бұл көру өрісінің белгілі бір жағында байқалған ба?\nЕріп келген адам: Өзінің айтуынша, сол жақта."
    },
    "stageId": "vp-20-hemifield-size-distortion-field",
    "file": "m20-hemifield-size-distortion-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Видно, но не того размера",
        "rows": [
          "Авторы описали изменение оценки размера и расстояния слева без гемианопсии."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Visible, but the wrong size",
        "rows": [
          "The authors reported altered perception of size and distance in the left hemifield without hemianopia."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көрінеді, бірақ өлшемі бөлек",
        "rows": [
          "Авторлар гемианопсиясыз сол көру өрісінде өлшем мен қашықтық қабылдауы өзгергенін сипаттаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/monocular-static-retinal-r40": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как пациентка описывала жалобу?\nСопровождающий: Она видела серый участок с непрерывной рябью.\nВрач: В одном глазу или в обоих?\nСопровождающий: Только в левом.",
      "EN": "Clinician: How did the patient describe the problem?\nCompanion: She saw a gray area with constant visual static.\nClinician: In one eye or both?\nCompanion: Only in the left eye.",
      "KZ": "Дәрігер: Пациент шағымын қалай сипаттады?\nЕріп келген адам: Үнемі жыбырлап тұратын сұр аймақ көрген.\nДәрігер: Бір көзінен бе, әлде екі көзінен бе?\nЕріп келген адам: Тек сол көзінен."
    },
    "stageId": "vp-20-monocular-static-retinal-r40-field",
    "file": "m20-monocular-static-retinal-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Поле зрения",
        "rows": [
          "Проверка поля выявила увеличение слепого пятна слева."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Visual field",
        "rows": [
          "Visual-field testing showed enlargement of the left blind spot."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Көру өрісі",
        "rows": [
          "Өріс сынамасы сол көздің соқыр дағының ұлғайғанын көрсеткен."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/two-temporal-fields": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как был устроен разбор в статье?\nСопровождающий: Авторы сопоставили два вида данных одного клинического случая.\nВрач: Что именно они сопоставляли?\nСопровождающий: Карту поля зрения и МРТ.",
      "EN": "Clinician: How did the paper approach the case?\nCompanion: The authors compared two kinds of information from the same clinical case.\nClinician: What exactly did they compare?\nCompanion: A visual field map and an MRI scan.",
      "KZ": "Дәрігер: Мақалада жағдай қалай талданған?\nЕріп келген адам: Авторлар бір клиникалық жағдайдың екі түрлі дерегін салыстырған.\nДәрігер: Нақты қандай деректерді салыстырған?\nЕріп келген адам: Көру өрісінің картасы мен МРТ-ны."
    },
    "stageId": "vp-20-two-temporal-fields-compare",
    "file": "m20-two-temporal-fields-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Выраженность",
        "rows": [
          "Индекс поля зрения: справа 44%, слева 34%."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Severity comparison",
        "rows": [
          "Visual field index: right 44%, left 34%."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Айқындықты салыстыру",
        "rows": [
          "Көру өрісінің индексі: оң жақта 44%, сол жақта 34%."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "20/visual-motion-selectivity-published": {
    "moduleId": 20,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какие материалы сейчас рассматриваем?\nСопровождающий: Наблюдение, описанное в опубликованной истории.\nВрач: В ней была одна зрительная проба?\nСопровождающий: Нет, несколько проб. Подробности появятся на этапах случая.",
      "EN": "Clinician: What material are we reviewing now?\nCompanion: An observation from a published case.\nClinician: Was there just one visual test?\nCompanion: No, there were several. The case will reveal their details step by step.",
      "KZ": "Дәрігер: Қазір қандай материалды қарап жатырмыз?\nЕріп келген адам: Жарияланған оқиғада сипатталған бақылауды.\nДәрігер: Онда көруді тексеретін бір ғана сынақ болды ма?\nЕріп келген адам: Жоқ, бірнеше сынақ болған. Толығы кезеңдер бойынша беріледі."
    },
    "stageId": "vp-20-visual-motion-selectivity-published-speed",
    "file": "m20-visual-motion-selectivity-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Скорость и область поля зрения",
        "rows": [
          "В центральной части поля некоторое восприятие движения наблюдалось при угловой скорости мишени не выше 10°/с в условиях опыта."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Speed and visual-field location",
        "rows": [
          "In the center of the field, some motion perception was present at target speeds no greater than 10°/s under the reported conditions."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жылдамдық пен көру өрісінің аймағы",
        "rows": [
          "Сынама жағдайында көру өрісінің орталығында нысанның бұрыштық жылдамдығы 10°/с-тан аспағанда қозғалысты ішінара қабылдаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/gaze-stability-moving-head-r37": {
    "moduleId": 21,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что привело пациента на приём?\nСопровождающий: Стало трудно сохранять устойчивость.\nВрач: Что происходило, когда он двигал головой?\nСопровождающий: Предметы вокруг казались размытыми.",
      "EN": "Clinician: What brought the patient in?\nCompanion: It had become hard to stay steady.\nClinician: What happened when they moved their head?\nCompanion: Things around them looked blurred.",
      "KZ": "Дәрігер: Пациент қабылдауға не себепті келген?\nЕріп келген адам: Тепе-теңдігін сақтау қиындаған.\nДәрігер: Басын қозғалтқанда не болған?\nЕріп келген адам: Айналасындағы заттар бұлдырап көрінген."
    },
    "stageId": "vp-21-gaze-stability-moving-head-r37-stabilization",
    "file": "m21-gaze-stability-moving-head-r37-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Глаза при движении головы",
        "rows": [
          "Горизонтальный вестибулоокулярный рефлекс был резко снижен с обеих сторон; зарегистрированы догоняющие саккады."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Eye response during head motion",
        "rows": [
          "Horizontal vestibulo-ocular reflex gain was severely reduced bilaterally, with catch-up saccades."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бас қимылдағандағы көз жауабы",
        "rows": [
          "Көлденең вестибулоокулярлық рефлекс екі жақта қатты төмендеген; қуып жетуші саккадалар тіркелген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/odor-quality-change": {
    "moduleId": 21,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что изменилось в вашем обонянии?\nПациент: Привычные запахи вернулись после болезни, но кофе теперь пахнет иначе.\nВрач: Когда вы заметили эту перемену?\nПациент: После недавней респираторной инфекции.",
      "EN": "Clinician: What changed about your sense of smell?\nPatient: Familiar smells came back after I was ill, but coffee smells different now.\nClinician: When did you notice the change?\nPatient: After a recent respiratory infection.",
      "KZ": "Дәрігер: Иіс сезуіңізде не өзгерді?\nПациент: Ауырғаннан кейін таныс иістер қайта сезіле бастады, бірақ кофенің иісі басқаша.\nДәрігер: Бұл өзгерісті қашан байқадыңыз?\nПациент: Жақында тыныс жолы инфекциясымен ауырғаннан кейін."
    },
    "stageId": "vp-21-odor-quality-change-taste",
    "file": "m21-odor-quality-change-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Вкус отдельно",
        "rows": [
          "В учебной карте сладкое и солёное распознаются, но аромат кофе остаётся искажённым."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Taste separately",
        "rows": [
          "In the teaching chart, sweet and salty tastes are recognized, but coffee aroma remains distorted."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Дәмді бөлек бағалау",
        "rows": [
          "Оқу картасында тәтті мен тұзды ажырату сақталған, бірақ кофе хош иісі бұрмаланған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/pitch-between-ears-r40": {
    "moduleId": 21,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы замечаете, когда звучит одна и та же нота?\nПациент: Для меня она звучит по-разному в разных ушах.\nВрач: Что именно меняется в звучании?\nПациент: Справа нота кажется выше, чем слева.",
      "EN": "Clinician: What do you notice when the same note is played?\nPatient: It sounds different in each ear.\nClinician: How does it sound different?\nPatient: The note seems higher on the right than on the left.",
      "KZ": "Дәрігер: Бір нота ойнағанда не байқайсыз?\nПациент: Ол екі құлағыма екі түрлі естіледі.\nДәрігер: Нақты не өзгереді?\nПациент: Оң құлағыма сол құлағыма қарағанда жіңішкелеу естіледі."
    },
    "stageId": "vp-21-pitch-between-ears-r40-matched",
    "file": "m21-pitch-between-ears-r40-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Контроль громкости",
        "rows": [
          "В вымышленной записи субъективная громкость сопоставлена; тон всё равно оценивается выше справа."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Loudness control",
        "rows": [
          "The fictional record matches perceived loudness; the right tone is still judged higher in pitch."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қаттылықты бақылау",
        "rows": [
          "Шартты жазбада сезілген қаттылық теңестірілген; оң құлақтағы тон әлі биігірек бағаланған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/sound-pressure-window": {
    "moduleId": 21,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая жалоба описана в статье?\nСопровождающий: У человека повторялись короткие приступы, когда казалось, что всё вращается.\nВрач: Были ли ситуации, с которыми они совпадали?\nСопровождающий: Некоторые эпизоды были связаны со звуком или изменением давления.",
      "EN": "Clinician: What complaint does the paper describe?\nCompanion: The person had repeated short spells of a spinning sensation.\nClinician: Were they linked to any particular circumstances?\nCompanion: Some episodes were associated with sound or a change in pressure.",
      "KZ": "Дәрігер: Мақалада қандай шағым сипатталған?\nЕріп келген адам: Айналасы шыр айналғандай сезілетін қысқа эпизодтар қайталанған.\nДәрігер: Олар белгілі бір жағдайлармен байланысты болған ба?\nЕріп келген адам: Кейбір эпизодтар дыбысқа не қысымның өзгеруіне байланысты болған."
    },
    "stageId": "vp-21-sound-pressure-window-anatomy",
    "file": "m21-sound-pressure-window-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Функция и структура",
        "rows": [
          "Авторы соотнесли движение глаз с плоскостью верхнего канала. На КТ описан дефект костной крыши правого верхнего полукружного канала."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Function and structure",
        "rows": [
          "The authors related the eye movement to the superior canal plane. CT showed a defect in the right superior canal roof."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қызмет пен құрылым",
        "rows": [
          "Авторлар көз қимылын жоғарғы өзек жазықтығымен байланыстырды. КТ оң жақ жоғарғы жартылай шеңберлі өзек төбесінің ақауын көрсетті."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "21/spoken-written-dissociation": {
    "moduleId": 21,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: К чему относится этот материал?\nСопровождающий: Это одно наблюдение из опубликованной истории.\nВрач: Какие задания в ней описаны?\nСопровождающий: Несколько заданий, связанных с речью и слухом.",
      "EN": "Clinician: What does this material come from?\nCompanion: It is one observation from a published case.\nClinician: What kind of tasks does it describe?\nCompanion: Several tasks involving language and hearing.",
      "KZ": "Дәрігер: Бұл материал қайдан алынған?\nЕріп келген адам: Жарияланған оқиғадан алынған бір бақылау.\nДәрігер: Онда қандай тапсырмалар сипатталған?\nЕріп келген адам: Сөйлеу мен естуге қатысты бірнеше тапсырма."
    },
    "stageId": "vp-21-spoken-written-dissociation-voice",
    "file": "m21-spoken-written-dissociation-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Самостоятельная речь",
        "rows": [
          "Некоторые компоненты спонтанной речи сохранялись."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Spontaneous speech",
        "rows": [
          "Some aspects of spontaneous speech were preserved."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Өздігінен сөйлеу",
        "rows": [
          "Өздігінен сөйлеудің кейбір құрамдастары сақталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/afferent-pressure-coupling-published": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что беспокоило этого человека?\nСопровождающий: Бывали эпизоды, когда казалось, что он вот-вот потеряет сознание.\nВрач: В какой ситуации это происходило?\nСопровождающий: Такие эпизоды описаны в положении стоя.",
      "EN": "Clinician: What had been bothering the person?\nCompanion: There were spells when they felt they might faint.\nClinician: When did that happen?\nCompanion: Those spells were reported while they were standing.",
      "KZ": "Дәрігер: Бұл адамды не мазалаған?\nЕріп келген адам: Кейде есінен танып қалатындай сезінген.\nДәрігер: Ол қандай жағдайда болған?\nЕріп келген адам: Бұл сезім тік тұрған кезде байқалған."
    },
    "stageId": "vp-22-afferent-pressure-coupling-published-contrast",
    "file": "m22-afferent-pressure-coupling-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "По другому сигналу ответ возможен",
        "rows": [
          "При отдельном холодовом стимуле систолическое давление выросло на 46 мм рт. ст., а пульс — на 21 уд/мин."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "A different signal can still evoke a response",
        "rows": [
          "With a separate cold stimulus, systolic pressure rose by 46 mm Hg and heart rate by 21 beats per minute."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Басқа сигнал әлі де жауап туғыза алады",
        "rows": [
          "Бөлек суық тітіркендіргіште систолалық қысым 46 мм сын. бағ., жүрек соғу жиілігі минутына 21 соғуға артқан."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/gustatory-skin-output-r34": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что рассмотрели авторы в опубликованном случае?\nСопровождающий: Они описали кожную реакцию.\nВрач: Откроем её характеристики сейчас?\nСопровождающий: Нет, они появятся в ходе разбора.",
      "EN": "Clinician: What did the authors consider in this published case?\nCompanion: They described a skin response.\nClinician: Will we reveal its characteristics now?\nCompanion: No, they will be introduced during the case.",
      "KZ": "Дәрігер: Жарияланған жағдайда авторлар нені қарастырған?\nЕріп келген адам: Олар тері реакциясын сипаттаған.\nДәрігер: Оның ерекшеліктерін қазір ашамыз ба?\nЕріп келген адам: Жоқ, олар талдау барысында беріледі."
    },
    "stageId": "vp-22-gustatory-skin-output-r34-side",
    "file": "m22-gustatory-skin-output-r34-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Совпадение сторон",
        "rows": [
          "В анамнезе была операция слева в околоушной области. МРТ показала отсутствие левой околоушной железы без других заметных очагов в описании."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Side alignment",
        "rows": [
          "The history included a left parotid-region operation. MRI showed the left parotid gland was absent, without another notable lesion reported."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жақтардың сәйкестігі",
        "rows": [
          "Анамнезде сол жақ шықшыт аймағында операция болған. МРТ сол жақ шықшыт безінің жоқтығын көрсеткен, басқа елеулі ошақ сипатталмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/meal-pressure-fall": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что повторялось у пациента?\nСопровождающий: Он несколько раз терял сознание.\nВрач: С чем по времени совпадали эти эпизоды?\nСопровождающий: Это происходило после еды.",
      "EN": "Clinician: What kept happening to the patient?\nCompanion: They fainted on several occasions.\nClinician: When did these episodes tend to happen?\nCompanion: After meals.",
      "KZ": "Дәрігер: Пациентте қандай жағдай қайталанған?\nЕріп келген адам: Бірнеше рет есінен танып қалған.\nДәрігер: Бұл қай кезде болған?\nЕріп келген адам: Тамақтанғаннан кейін."
    },
    "stageId": "vp-22-meal-pressure-fall-position",
    "file": "m22-meal-pressure-fall-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Нужно ли вставать?",
        "rows": [
          "В публикации значительное падение давления наблюдалось в покое лёжа. Пульс при нём существенно не изменился."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Is standing required?",
        "rows": [
          "The report documented a marked pressure fall while resting supine, without a substantial pulse change."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тұру міндетті ме?",
        "rows": [
          "Мақалада жатқан тыныштықта қысым айқын төмендеген, тамыр соғуы көп өзгермеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/one-sided-heat-response": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: В какой ситуации человек замечал изменение на лице?\nСопровождающий: По его словам, это становилось заметным при согревании или физической нагрузке.\nВрач: Что именно он замечал?\nСопровождающий: Одна сторона лица краснела и потела заметнее другой.",
      "EN": "Clinician: When did the person notice a change in the face?\nCompanion: They reported it on warming up or during exertion.\nClinician: What did they notice?\nCompanion: One side flushed and sweated more noticeably than the other.",
      "KZ": "Дәрігер: Беттегі өзгеріс қай кезде байқалған?\nЕріп келген адам: Пациенттің айтуынша, жылынғанда немесе денеге күш түскенде байқалған.\nДәрігер: Нақты нені байқаған?\nЕріп келген адам: Беттің бір жағы екінші жағына қарағанда көбірек қызарып, терлеген."
    },
    "stageId": "vp-22-one-sided-heat-response-side",
    "file": "m22-one-sided-heat-response-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Покрасневшая и менее активная стороны",
        "rows": [
          "В анамнезе при нагрузке и согревании краснела и потела левая половина лица. Авторы заподозрили уменьшение правого симпатического ответа."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Flushed versus less responsive side",
        "rows": [
          "History described left flushing and sweating with exertion or warming. The authors suspected reduced right sympathetic response."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қызарған және әлсіз жауап жағы",
        "rows": [
          "Күш түсу не жылынуда беттің сол жағы қызарып, терлеген. Авторлар оң симпатикалық жауап төмен болуы мүмкін деп болжаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/spinal-pressure-pulse-r32": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какой материал мы разбираем?\nСопровождающий: Одно наблюдение из опубликованной истории.\nВрач: Какие записи в нём можно сопоставить?\nСопровождающий: В этом наблюдении записывали давление и пульс.",
      "EN": "Clinician: What material are we reviewing?\nCompanion: One observation from a published case.\nClinician: Which records can we compare in it?\nCompanion: Blood pressure and pulse were recorded in that observation.",
      "KZ": "Дәрігер: Қандай материалды талдаймыз?\nЕріп келген адам: Жарияланған оқиғадан алынған бір бақылауды.\nДәрігер: Ондағы қандай жазбаларды салыстыруға болады?\nЕріп келген адам: Бұл бақылауда қан қысымы мен тамыр соғуы жазылған."
    },
    "stageId": "vp-22-spinal-pressure-pulse-r32-paired",
    "file": "m22-spinal-pressure-pulse-r32-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Давление и пульс",
        "rows": [
          "После этого давление было 194/125 мм рт. ст., пульс — 30 уд/мин."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Pressure and pulse",
        "rows": [
          "Pressure then reached 194/125 mm Hg and pulse 30 bpm."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қысым және пульс",
        "rows": [
          "Одан кейін қысым 194/125 мм сын. бағ., пульс минутына 30 болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "22/upright-pulse-wave-r27": {
    "moduleId": 22,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: С чем связано это обращение к карте?\nСопровождающий: Хочется понять, как влияет положение тела.\nВрач: В карте только одна запись?\nСопровождающий: Нет, там есть записи для разных положений.",
      "EN": "Clinician: What are we looking at in this chart?\nCompanion: Whether body position makes a difference.\nClinician: Is there only one recording?\nCompanion: No. The chart includes recordings from different positions.",
      "KZ": "Дәрігер: Бұл картадан нені қарастырамыз?\nЕріп келген адам: Дене қалпының әсерін түсінгіміз келеді.\nДәрігер: Картада бір ғана жазба бар ма?\nЕріп келген адам: Жоқ, әртүрлі дене қалпындағы жазбалар бар."
    },
    "stageId": "vp-22-upright-pulse-wave-r27-posture",
    "file": "m22-upright-pulse-wave-r27-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Как изменились ЧСС и давление?",
        "rows": [
          "Монитор регистрировал частоту пульса и АД отдельно."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "How did rate and pressure change?",
        "rows": [
          "The monitor recorded heart rate and BP separately."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Жиілік пен қысым қалай өзгерді?",
        "rows": [
          "Монитор жүрек соғу жиілігі мен артериялық қысымды бөлек тіркеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/kanji-kana-reading": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Какая трудность описана в публикации?\nСопровождающий: У пациента появилась трудность с чтением.\nВрач: На каком языке он читал?\nСопровождающий: На японском.",
      "EN": "Clinician: What difficulty does the published case describe?\nCompanion: The patient developed difficulty reading.\nClinician: What language was he reading?\nCompanion: Japanese.",
      "KZ": "Дәрігер: Жарияланымда қандай қиындық сипатталған?\nЕріп келген адам: Пациентке оқу қиындай түскен.\nДәрігер: Ол қай тілде оқыған?\nЕріп келген адам: Жапон тілінде."
    },
    "stageId": "vp-23-kanji-kana-reading-script",
    "file": "m23-kanji-kana-reading-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Кандзи и кана",
        "rows": [
          "Двузнаковые псевдослова кандзи читались с трудом. Чтение слов и псевдослов кана и проверенных слов кандзи было возможно."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Kanji and Kana",
        "rows": [
          "Two-character Kanji nonwords were difficult. Kana words and nonwords and the tested Kanji words could be read."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Кандзи және кана",
        "rows": [
          "Екі таңбалы кандзи жалған сөздері қиын оқылған. Кана сөздері мен жалған сөздері және тексерілген кандзи сөздері оқылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/landmark-and-heading-r34": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О какой трудности идёт речь?\nСопровождающий: Человеку было трудно сориентироваться.\nВрач: Речь о новом месте для него?\nСопровождающий: Нет, речь о знакомом месте.",
      "EN": "Clinician: What difficulty does this case concern?\nCompanion: The person had trouble finding their bearings.\nClinician: Was it somewhere unfamiliar?\nCompanion: No, it was a familiar place.",
      "KZ": "Дәрігер: Қандай қиындық туралы айтылып тұр?\nЕріп келген адам: Адамға бағыт-бағдар табу қиын болған.\nДәрігер: Бұл оған бейтаныс жер ме еді?\nЕріп келген адам: Жоқ, таныс жер болған."
    },
    "stageId": "vp-23-landmark-and-heading-r34-turn",
    "file": "m23-landmark-and-heading-r34-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Обновить положение",
        "rows": [
          "При смене направления тела результат другой части составил 4/30."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Updating locations",
        "rows": [
          "With body-direction changes, performance on the other part was 4/30."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Орналасуды жаңарту",
        "rows": [
          "Дене бағыты өзгерген басқа бөлімде нәтиже 4/30 болған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/life-facts-and-episodes": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём спрашивали участника в исследовании?\nСопровождающий: Ему задавали вопросы о собственном прошлом.\nВрач: Что авторы различали в этих вопросах?\nСопровождающий: В одном случае спрашивали о фактах биографии, в другом — о лично пережитых событиях.",
      "EN": "Clinician: What was the participant asked about in the study?\nCompanion: They were asked about their own past.\nClinician: How did the authors distinguish those questions?\nCompanion: Some asked for biographical facts; others asked about events the participant had personally experienced.",
      "KZ": "Дәрігер: Зерттеуде қатысушыдан не туралы сұраған?\nЕріп келген адам: Өзінің өткен өмірі туралы сұрақтар қойылған.\nДәрігер: Авторлар сұрақтардың қандай түрлерін ажыратқан?\nЕріп келген адам: Бірінде өмірбаян деректері, екіншісінде өзі бастан кешкен оқиғалар сұралған."
    },
    "stageId": "vp-23-life-facts-and-episodes-personal",
    "file": "m23-life-facts-and-episodes-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два результата одного человека",
        "rows": [
          "Описано знание части сведений о прожитой жизни при глубокой утрате возможности вспомнить отдельные лично пережитые события."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two findings in one person",
        "rows": [
          "Some knowledge of personal history was preserved despite profound loss of recollection of personally experienced events."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бір адамның екі нәтижесі",
        "rows": [
          "Өмір тарихы туралы кей білім сақталған, ал бастан кешкен нақты оқиғаларды еске түсіру айқын жоғалған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/medial-temporal-new-events-published": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Сколько пациентов описано в этом материале?\nСопровождающий: Для разбора взята одна опубликованная история.\nВрач: Что в ней будем сопоставлять?\nСопровождающий: Несколько наблюдений по этой же истории.",
      "EN": "Clinician: How many patients does this material cover?\nCompanion: The lesson uses one published case.\nClinician: What will we compare in it?\nCompanion: Several observations from that same case.",
      "KZ": "Дәрігер: Бұл материалда қанша пациент сипатталған?\nЕріп келген адам: Талдауға жарияланған бір оқиға алынған.\nДәрігер: Онда нені салыстырамыз?\nЕріп келген адам: Осы оқиғадағы бірнеше бақылауды."
    },
    "stageId": "vp-23-medial-temporal-new-events-published-contrast",
    "file": "m23-medial-temporal-new-events-published-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "До и после поражения",
        "rows": [
          "Ряд ранних воспоминаний был сохранён, но описано и частичное выпадение событий, произошедших до поражения."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Before and after injury",
        "rows": [
          "Some early memories remained accessible, but the report also described gaps for events preceding the injury."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Зақымға дейін және кейін",
        "rows": [
          "Кейбір ертеректегі естеліктер сақталған, бірақ зақымға дейінгі кей оқиғалар еске түспеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/numbers-across-codes": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О какой перемене идёт речь?\nСопровождающий: Пациенту стало трудно работать с числами.\nВрач: Эта трудность была у него и раньше?\nСопровождающий: Нет, она появилась после неврологического поражения.",
      "EN": "Clinician: What change are we talking about?\nCompanion: Working with numbers became harder for the patient.\nClinician: Had they always had this difficulty?\nCompanion: No. It appeared after a neurological injury.",
      "KZ": "Дәрігер: Қандай өзгеріс туралы сөз болып тұр?\nЕріп келген адам: Пациент үшін сандармен жұмыс істеу қиындаған.\nДәрігер: Бұрын да осындай қиындық болған ба?\nЕріп келген адам: Жоқ, ол жүйке жүйесі зақымданғаннан кейін пайда болған."
    },
    "stageId": "vp-23-numbers-across-codes-codes",
    "file": "m23-numbers-across-codes-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Число в разных формах",
        "rows": [
          "Нарушены и арабский, и словесный код, а также понимание и порождение чисел."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Numbers in different forms",
        "rows": [
          "Both Arabic and verbal codes were impaired, including comprehension and production of numbers."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Санның әртүрлі пішіні",
        "rows": [
          "Араб және сөздік кодтар, санды түсіну мен шығару бұзылған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/verbal-span-dissociation": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём это наблюдение?\nСопровождающий: В статье описано, как один участник работал со словами.\nВрач: Это было одно и то же задание?\nСопровождающий: Нет. Авторы рассматривают несколько разных заданий.",
      "EN": "Clinician: What is this case about?\nCompanion: The paper describes how one participant worked with words.\nClinician: Was it the same task throughout?\nCompanion: No. The authors considered several different tasks.",
      "KZ": "Дәрігер: Бұл бақылау не туралы?\nЕріп келген адам: Мақалада бір қатысушының сөздермен қалай жұмыс істегені сипатталған.\nДәрігер: Бәрі бірдей тапсырма болған ба?\nЕріп келген адам: Жоқ. Авторлар бірнеше түрлі тапсырманы қарастырған."
    },
    "stageId": "vp-23-verbal-span-dissociation-dissociation",
    "file": "m23-verbal-span-dissociation-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Сопоставление двух результатов",
        "rows": [
          "Словесный кратковременный объём резко снижен, а результаты проверенных задач на долговременную память описаны как нормальные."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Compare two outcomes",
        "rows": [
          "Immediate verbal span was markedly reduced, while performance on the long-term memory tasks administered was described as normal."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Екі нәтижені салыстыру",
        "rows": [
          "Қысқа мерзімді сөздік жад көлемі айқын төмендеген, ал тексерілген ұзақ мерзімді жад нәтижелері қалыпты деп сипатталған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "23/words-and-meaning-course": {
    "moduleId": 23,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Из-за чего пациентка обратилась?\nСопровождающий: Её беспокоили изменения памяти.\nВрач: Это было разовое обращение?\nСопровождающий: Нет, наблюдение продолжалось несколько лет.",
      "EN": "Clinician: What brought the patient in?\nCompanion: She was concerned about changes in her memory.\nClinician: Was this just one appointment?\nCompanion: No, the case was followed for several years.",
      "KZ": "Дәрігер: Пациент не үшін дәрігерге жүгінді?\nЕріп келген адам: Есте сақтау қабілетінің өзгергені мазалаған.\nДәрігер: Бір рет қана қаралған ба?\nЕріп келген адам: Жоқ, бақылау бірнеше жыл жалғасқан."
    },
    "stageId": "vp-23-words-and-meaning-course-meaning",
    "file": "m23-words-and-meaning-course-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Значение слова",
        "rows": [
          "Авторы отмечали утрату значения слов наряду с аномией."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Word meaning",
        "rows": [
          "The authors noted loss of word meaning in addition to anomia."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Сөз мағынасы",
        "rows": [
          "Авторлар аномиямен қатар сөз мағынасының жоғалғанын байқаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/awake-before-moving": {
    "moduleId": 24,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что с вами происходило после пробуждения?\nПациент: Я узнавала свою спальню, но ненадолго не могла пошевелиться.\nВрач: Как вы двигались между такими эпизодами?\nПациент: Как обычно. Трудность возникала только ненадолго после пробуждения.",
      "EN": "Clinician: What happened after you woke up?\nPatient: I recognised my bedroom, but for a short while I couldn’t move.\nClinician: How did you move between those episodes?\nPatient: Normally. The problem only lasted briefly after waking.",
      "KZ": "Дәрігер: Оянғаннан кейін не болды?\nПациент: Бөлмемді таныдым, бірақ біразға дейін қимылдай алмадым.\nДәрігер: Мұндай сәттер аралығында қалай қимылдадыңыз?\nПациент: Әдеттегідей. Қиындық оянғаннан кейін аз уақытқа ғана болды."
    },
    "stageId": "vp-24-awake-before-moving-window",
    "file": "m24-awake-before-moving-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Две дорожки сна",
        "rows": [
          "После REM рисунок ЭЭГ стал похож на бодрствование. Низкий тонус подбородка сохранялся ещё 18 с; пациентка узнала этот эпизод."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two sleep traces",
        "rows": [
          "After REM, EEG became wake-like. Low chin tone persisted another 18 s; the patient recognized the episode."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Ұйқының екі ізі",
        "rows": [
          "REM-нен кейін ЭЭГ сергектікке ұқсады. Иек тонусы тағы 18 с төмен болды; пациент осы эпизодты таныған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/cycling-insomnia-phase": {
    "moduleId": 24,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что происходит с вашим сном?\nПациент: Уже много лет у меня время от времени возвращается бессонница.\nВрач: Время, когда вы ложитесь, при этом меняется?\nПациент: Нет, я по-прежнему ложусь в одно и то же время.",
      "EN": "Clinician: What has been happening with your sleep?\nPatient: For years, periods of insomnia have kept coming back.\nClinician: Does the time you go to bed change?\nPatient: No, I still go to bed at the same time.",
      "KZ": "Дәрігер: Ұйқыңызда не өзгеріп жүр?\nПациент: Көп жылдан бері ұйқысыздық ара-тұра қайта басталады.\nДәрігер: Сонда ұйықтауға жататын уақытыңыз өзгере ме?\nПациент: Жоқ, бір уақытта жатамын."
    },
    "stageId": "vp-24-cycling-insomnia-phase-drift",
    "file": "m24-cycling-insomnia-phase-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Фиксированные часы и свободная фаза",
        "rows": [
          "Температура, кортизол и другие измеренные маркеры показывали периоды 24,22–24,27 часа при фиксированном расписании в 24 часа."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Fixed clock time and free-running phase",
        "rows": [
          "Temperature, cortisol, and other measured markers had periods of 24.22–24.27 hours on a fixed 24-hour schedule."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Тұрақты сағат және еркін фаза",
        "rows": [
          "Температура, кортизол және басқа өлшенген белгілер тұрақты 24 сағаттық кестеде 24,22–24,27 сағаттық кезең көрсеткен."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/night-arousal-record": {
    "moduleId": 24,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что беспокоило пациентку по ночам?\nСопровождающий: У неё повторялись необычные ночные эпизоды.\nВрач: А что замечали раньше во сне?\nСопровождающий: Раньше она и разговаривала, и ходила во сне.",
      "EN": "Clinician: What was bothering her at night?\nCompanion: She had recurrent unusual episodes at night.\nClinician: What had been noticed during sleep before?\nCompanion: She had talked and walked in her sleep before.",
      "KZ": "Дәрігер: Пациентті түнде не мазалаған?\nЕріп келген адам: Түнде әдеттен тыс жағдайлар қайталанып тұрған.\nДәрігер: Бұрын ұйқы кезінде не байқалған?\nЕріп келген адам: Бұрын ұйықтап жатып сөйлейтін және жүретін."
    },
    "stageId": "vp-24-night-arousal-record-eeg",
    "file": "m24-night-arousal-record-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "ЭЭГ",
        "rows": [
          "При начале показанных событий эпилептиформных разрядов не выявлялось."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "EEG",
        "rows": [
          "No epileptiform discharges were seen at onset of the illustrated events."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "ЭЭГ",
        "rows": [
          "Көрсетілген оқиғалар басталғанда эпилептиформалық разряд анықталмады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "24/rem-breathing-effort": {
    "moduleId": 24,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: О чём сообщал пациент?\nСопровождающий: Он говорил о дневной сонливости и храпе.\nВрач: Что заметили близкие ночью?\nСопровождающий: Паузы в дыхании.",
      "EN": "Clinician: What did the patient report?\nCompanion: Daytime sleepiness and snoring.\nClinician: What did people close to him notice at night?\nCompanion: Pauses in his breathing.",
      "KZ": "Дәрігер: Пациент не туралы айтқан?\nЕріп келген адам: Күндіз ұйқышыл болып, түнде қорылдайтынын айтқан.\nДәрігер: Жақындары түнде нені байқаған?\nЕріп келген адам: Дем алысы кідіріп қалатынын."
    },
    "stageId": "vp-24-rem-breathing-effort-effort",
    "file": "m24-rem-breathing-effort-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Усилие во время паузы",
        "rows": [
          "Исходная полисомнография показала оба типа событий. При отчётливо центральных паузах в REM поток и дыхательное усилие отсутствовали."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Effort during the pause",
        "rows": [
          "Baseline polysomnography contained both event types. During clear central REM pauses, airflow and breathing effort were absent."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Үзіліс кезіндегі тыныс күші",
        "rows": [
          "Бастапқы полисомнографияда екі түр де болған. REM-дегі айқын орталық үзілістерде ағын мен тыныс күші болмаған."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "25/braille-cortical-recruitment-r39": {
    "moduleId": 25,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Когда вам легче читать рельефные знаки?\nПациент: Когда формат привычный.\nВрач: А что происходит с недавно освоенным форматом?\nПациент: Его мне читать труднее.",
      "EN": "Clinician: When is it easier for you to read raised signs?\nPatient: When it is a format I know well.\nClinician: What about the format you started learning recently?\nPatient: That one is harder for me to read.",
      "KZ": "Дәрігер: Бедерлі таңбаларды қай кезде оқу оңайырақ?\nПациент: Үйреншікті үлгіде жазылса.\nДәрігер: Ал жақында меңгерген үлгі ше?\nПациент: Ол үлгідегі таңбаларды оқу қиынырақ."
    },
    "stageId": "vp-25-braille-cortical-recruitment-r39-signal",
    "file": "m25-braille-cortical-recruitment-r39-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Активность при чтении",
        "rows": [
          "В условной функциональной записи модель показывает затылочный сигнал, связанный с чтением."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Activity during reading",
        "rows": [
          "The simulated functional record shows an occipital response associated with reading."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Оқу кезіндегі белсенділік",
        "rows": [
          "Модельдің қызметтік жазбасында оқуға байланысты шүйде сигналы көрінеді."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "25/phantom-motion-feedback-r37": {
    "moduleId": 25,
    "expectedKind": "published-case",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что человек описывал после ампутации руки?\nСопровождающий: По его словам, рука всё ещё ощущалась, словно была на месте.\nВрач: Он сообщал, что может ею двигать?\nСопровождающий: Нет. Он ощущал её присутствие, но не чувствовал, что может ею двигать.",
      "EN": "Clinician: What did the person describe after losing an arm?\nCompanion: They said they could still feel it as if it were there.\nClinician: Did they report being able to move it?\nCompanion: No. They felt its presence but did not feel they could move it.",
      "KZ": "Дәрігер: Қолынан айырылғаннан кейін адам не айтқан?\nЕріп келген адам: Қолы әлі орнында тұрғандай сезілетінін айтқан.\nДәрігер: Сол қолын қозғалта алатынын айтты ма?\nЕріп келген адам: Жоқ. Қолы бардай сезілген, бірақ оны қозғалта алатындай сезім болмаған."
    },
    "stageId": "vp-25-phantom-motion-feedback-r37-withdraw",
    "file": "m25-phantom-motion-feedback-r37-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Без зрительного образа снова",
        "rows": [
          "После удаления зрительного образа попытка движения снова не давала ощущения движения фантома."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Without the image again",
        "rows": [
          "After the visual image was removed, attempted movement no longer produced a sensation of phantom motion."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қайтадан көру бейнесінсіз",
        "rows": [
          "Көру бейнесін алып тастағанда қимыл талпынысы қайтадан фантом қимылы сезімін бермеген."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "25/reach-history-two-biases-r41": {
    "moduleId": 25,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Что вы заметили после периода ограниченных движений?\nПациент: Когда тянусь за предметом, рука сначала идёт по привычному пути.\nВрач: В какой момент вы особенно это замечаете?\nПациент: В самом начале движения, когда только тянусь к предмету.",
      "EN": "Clinician: What did you notice after a period of restricted movement?\nPatient: When I reach for an object, my arm starts along its familiar route.\nClinician: At what point do you notice it most?\nPatient: At the very start, when I first reach toward the object.",
      "KZ": "Дәрігер: Қимылыңыз шектелген кезеңнен кейін не байқадыңыз?\nПациент: Бір затқа қол созсам, қолым әуелде үйреншікті жолмен қозғалады.\nДәрігер: Мұны қимылдың қай сәтінде байқайсыз?\nПациент: Ең басында, затқа енді қол созған сәтте."
    },
    "stageId": "vp-25-reach-history-two-biases-r41-reverse",
    "file": "m25-reach-history-two-biases-r41-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Два следствия одной серии",
        "rows": [
          "В отдельной модельной серии после исчезновения направленной помехи короткая поправка идёт против неё, а позже остаётся слабый сдвиг к повторявшемуся пути."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "Two consequences of a run",
        "rows": [
          "In a separate modeled run, after a directional perturbation ends, a brief correction opposes it, followed by a weaker bias toward the repeated path."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Бір топтаманың екі салдары",
        "rows": [
          "Бөлек модельдік топтамада бағыттық кедергі алынғанда, алғашқы қысқа түзету оған қарсы жүреді; кейін қайталанған жолға қарай әлсіз бейімдік қалады."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  },
  "25/reaching-with-trunk": {
    "moduleId": 25,
    "expectedKind": "simulation",
    "burnedCaptions": true,
    "intro": {
      "RU": "Врач: Как изменились обычные действия после того случая?\nПациент: Мне теперь чаще удаётся дотянуться до чашки.\nВрач: С чем можно сравнить то, как получается сейчас?\nПациент: Есть запись того, как я дотягивался на прошлом приёме.",
      "EN": "Clinician: How have everyday activities changed since that episode?\nPatient: I manage to reach the cup more often now.\nClinician: What could we compare that with?\nPatient: There’s a record of how I reached for it at the earlier visit.",
      "KZ": "Дәрігер: Сол жағдайдан кейін күнделікті әрекеттеріңіз қалай өзгерді?\nПациент: Қазір кесеге қолым жиірек жетеді.\nДәрігер: Қазіргі әрекетіңізді немен салыстыруға болады?\nПациент: Алдыңғы қабылдауда кесеге қалай қол созғаным жазылған."
    },
    "stageId": "vp-25-reaching-with-trunk-paired",
    "file": "m25-reaching-with-trunk-early-clinic-v1",
    "kind": "sequence",
    "copy": {
      "RU": {
        "label": "Что изменилось между визитами?",
        "rows": [
          "При той же цели успех 4/10 → 9/10. Разгибание локтя 24° → 25°, смещение туловища 3 → 10 см. Вымышленные данные."
        ],
        "note": "Учебная реконструкция. Видеокадры не являются документальной записью пациента."
      },
      "EN": {
        "label": "What changed between visits?",
        "rows": [
          "At the same target, success 4/10 → 9/10; elbow extension 24° → 25°; trunk displacement 3 → 10 cm. Fictional data."
        ],
        "note": "Teaching reconstruction; this footage is not an actual recording of the patient."
      },
      "KZ": {
        "label": "Қабылдаулар арасында не өзгерді?",
        "rows": [
          "Бір нысанада табыс 4/10 → 9/10, шынтақ жазылуы 24° → 25°, тұлға ығысуы 3 → 10 см. Деректер шартты."
        ],
        "note": "Оқу реконструкциясы. Бұл бейне нақты пациенттің бейнежазбасы емес."
      }
    }
  }
};
