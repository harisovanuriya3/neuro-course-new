import type { Language, Lesson } from "../types";

const copy = {
  RU: {
    title: "Нервные центры: как ЦНС формирует ответ",
    definition: "Нервный центр — группа связанных нейронов ЦНС, которая объединяет входные сигналы и участвует в формировании определённого ответа. Центр не обязательно занимает одну точку. Анатомическое ядро — скопление тел нейронов, а функциональный центр может включать клетки нескольких ядер, сегментов или областей.",
    example: "Пример: при ударе по сухожилию надколенника растягивается четырёхглавая мышца. Мышечные веретёна передают сигнал в поясничные сегменты спинного мозга. Там Ia-афференты возбуждают мотонейроны этой мышцы, и голень разгибается. Торможение антагониста идёт по отдельному пути через интернейрон. Это пример координации, а не действия одного «центрального» нейрона.",
    levels: "Другие центры расположены выше. Вестибулярные ядра ствола мозга помогают стабилизировать взгляд при движении головы; гипоталамические сети участвуют в терморегуляции. Чтобы описать работу центра, назовите вход, ключевые связи, выход и наблюдаемый результат.",
    more: "М7: строение и свойства нервных центров",
    figure: "М7: рисунок рефлекторной дуги",
    source: "Источники: нейронные цепи и рефлексы",
  },
  EN: {
    title: "Neural centres: how the CNS produces a response",
    definition: "A neural centre is a connected group of CNS neurons that integrates inputs and helps produce a particular response. A centre need not occupy one location. An anatomical nucleus is a group of neuronal cell bodies; a functional centre can draw on cells across nuclei, segments or regions.",
    example: "Example: tapping the patellar tendon stretches the quadriceps. Muscle spindles send input to lumbar spinal segments. Ia afferents excite the motor neurons of the quadriceps and the lower leg extends. A separate pathway through an interneuron inhibits the antagonist. This is a coordinated circuit response, not the action of one “central” neuron.",
    levels: "Other centres lie at higher levels. Vestibular nuclei in the brainstem help stabilize gaze during head movement; hypothalamic circuits contribute to thermoregulation. To describe a centre, identify its input, key connections, output and observable result.",
    more: "M7: organization and properties of neural centres",
    figure: "M7: reflex-arc figure",
    source: "Sources: neural circuits and reflexes",
  },
  KZ: {
    title: "Жүйке орталықтары: ОЖЖ жауапты қалай қалыптастырады",
    definition: "Жүйке орталығы — кіріс сигналдарын біріктіріп, белгілі бір жауапты қалыптастыруға қатысатын өзара байланысқан ОЖЖ нейрондарының тобы. Орталық міндетті түрде бір нүктеде орналаспауы мүмкін. Анатомиялық ядро — нейрон денелерінің жиынтығы, ал қызметтік орталық бірнеше ядроның, сегменттің немесе аймақтың жасушаларын қамтуы мүмкін.",
    example: "Мысал: тізе тобығының сіңірін соққанда төртбасты бұлшықет созылады. Бұлшықет ұршықтарынан сигнал жұлынның бел сегменттеріне барады. Ia-афференттер төртбасты бұлшықеттің мотонейрондарын қоздырады да, сирақ жазылады. Антагонистің тежелуі интернейрон арқылы өтетін бөлек жолмен іске асады. Бұл бір «орталық» нейронның әрекеті емес, үйлескен тізбектің жауабы.",
    levels: "Басқа орталықтар жоғары деңгейлерде орналасқан. Ми бағанының вестибулярлық ядролары бас қимылдағанда көзқарасты тұрақтандыруға көмектеседі, ал гипоталамус желілері жылу реттелуіне қатысады. Орталықтың қызметін түсіндіру үшін кіріс сигналын, негізгі байланыстарын, шығысын және байқалатын нәтижесін атаңыз.",
    more: "М7: жүйке орталықтарының құрылысы мен қасиеттері",
    figure: "М7: рефлекс доғасының суреті",
    source: "Дереккөздер: нейрондық тізбектер және рефлекстер",
  },
} satisfies Record<Language, Record<string, string>>;

export function applyModuleOneCentresPrimer<T extends Lesson>(lesson: T, language: Language): T {
  const current = copy[language];
  const primer: Lesson["sections"][number] = {
    id: "neural-centres-intro",
    title: current.title,
    blocks: [
      { type: "paragraph", text: current.definition },
      { type: "paragraph", text: current.example },
      { type: "paragraph", text: current.levels },
      { type: "theory-links", items: [
        { href: `/modules/7/theory?lang=${language}#neural-centres`, label: current.more },
        { href: `/modules/7/theory?lang=${language}#m07-reflex-arc`, label: current.figure },
        { href: `/modules/7/references?lang=${language}#neural-centres-reading`, label: current.source },
      ] },
    ],
  };
  const index = lesson.sections.findIndex(section => section.id === "cns-pns");
  return {
    ...lesson,
    sections: [...lesson.sections.slice(0, index + 1), primer, ...lesson.sections.slice(index + 1)],
  };
}
