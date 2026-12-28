import type { Language } from "../course";
import type { ReadingLesson, StudyLink } from "../study";

type Source = NonNullable<ReadingLesson["sources"]>[number];
type Text = Record<Language, string>;
const t = (RU: string, EN: string, KZ: string): Text => ({ RU, EN, KZ });
const theory = (anchor?: string, label?: string): StudyLink => ({ section: "theory", anchor, label });
const savedSource = "https://lib.kaznmu.edu.kz/wp-content/uploads/2022/10/katalog-gjeotar-2021-2022-gg-5.pdf";

// Regional reading pointers are not used as substitutes for the module-specific
// evidence. A catalogue or a publisher's book page is not a full-text link.
const regional = [
  {
    title: "Қалыпты физиология · К. В. Судаков (ред.), Ф. А. Миндубаева (қазақша ауд.), 2015",
    href: "https://webirbis.qmu.kz/catalog/",
    description: t("Казахстан · электронный каталог Карагандинского медицинского университета. Казахское издание, ISBN 978-5-9704-3200-6. Для терминологии и дополнительного чтения. По ссылке каталог: найдите издание по указанному ISBN. Полная книга не открыта по этой ссылке.", "Kazakhstan · Karaganda Medical University library catalogue. Kazakh-language edition, ISBN 978-5-9704-3200-6. For terminology and supplementary reading. Use the ISBN above in the linked catalogue; the link is not open full text.", "Қазақстан · Қарағанды медицина университетінің электрондық каталогы. Қазақша басылым, ISBN 978-5-9704-3200-6. Терминология мен қосымша оқу үшін. Сілтемедегі каталогтан осы ISBN бойынша іздеңіз; сілтеме кітаптың толық мәтінін ашпайды."),
  },
  {
    title: "А. Д. Ноздрачев, П. М. Маслюков · Нормальная физиология (2023)",
    href: "https://www.geotar.ru/lots/NF0023620.html",
    description: t("Россия · учебник медицинской физиологии, ISBN 978-5-9704-7492-1. Отдельная опора по возбудимым тканям и интеграции функций. Открыта карточка издателя с примером страниц, не полная книга.", "Russia · medical physiology textbook, ISBN 978-5-9704-7492-1. Supplementary coverage of excitable tissues and functional integration. Publisher listing and sample pages, not the full book.", "Ресей · медициналық физиология оқулығы, ISBN 978-5-9704-7492-1. Қозғыш тіндер мен қызметтердің бірігуін қосымша оқуға арналған. Баспа сипаттамасы мен бет үлгісі ашық, кітап толық берілмеген."),
  },
  {
    title: "OpenStax · Anatomy and Physiology 2e · The Central Nervous System",
    href: "https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system",
    description: t("США · открытый раздел учебника. Базовые структуры ЦНС и связи строения с функцией.", "United States · open textbook section on CNS structures and their relationship to function.", "АҚШ · ОЖЖ құрылымдары мен олардың қызметтік байланыстары туралы ашық оқулық бөлімі."),
  },
] as const;

const reflexSource = {
  title: "Purves et al. (eds.). Neuroscience, 2nd ed. · The Spinal Cord Circuitry Underlying Muscle Stretch Reflexes",
  href: "https://www.ncbi.nlm.nih.gov/books/NBK10809/",
  description: t("США · открытый фрагмент главы. Сопоставьте прямой контакт Ia-афферента с мотонейроном и непрямое торможение антагониста; это разные ветви цепи.", "United States · open chapter section. Compare the direct Ia-to-motoneuron connection with indirect antagonist inhibition: the two are distinct circuit branches.", "АҚШ · тараудың ашық бөлімі. Ia-афференттің мотонейронмен тікелей байланысын және антагонистің жанама тежелуін салыстырыңыз: бұлар тізбектің бөлек тармақтары."),
};
const neuralCentreSources = [
  {
    title: "OpenStax · Anatomy and Physiology 2e · Communication Between Neurons",
    href: "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons",
    anchor: "neural-centres-integration",
    description: t("США · открытый раздел учебника. Различия химических и электрических синапсов, пространственная и временная суммация.", "United States · open textbook section. Chemical versus electrical synapses and spatial versus temporal summation.", "АҚШ · ашық оқулық бөлімі. Химиялық және электрлік синапстар, кеңістіктік және уақыттық суммация."),
  },
  {
    title: "РНИМУ им. Н. И. Пирогова · Нормальная физиология · рабочая программа",
    href: "https://rsmu.ru/fileadmin/templates/DOC/Discipliny/Pediatria/RP/RP_Normalnaja_fiziologija_2024.pdf#page=10",
    anchor: "neural-centres-dynamics",
    description: t("Россия · открытый PDF рабочей программы, раздел физиологии ЦНС. Уточняет учебный охват нервных центров: тонус, ритм, координация. Не заменяет учебник или исследование.", "Russia · open syllabus PDF, CNS physiology section. A curriculum benchmark for tone, rhythm and coordination, not a textbook or research paper.", "Ресей · ОЖЖ физиологиясы бойынша ашық жұмыс бағдарламасы. Тонус, ырғақ пен үйлесім тақырыптарының оқу ауқымын тексеруге арналған; оқулықты не зерттеуді алмастырмайды."),
  },
  {
    title: "М. Өтемісов атындағы БҚМУ · Физиология человека и животных (2011)",
    href: "https://library.wku.edu.kz/index.php?Itemid=2&gid=9613&lang=ru&option=com_docman&task=doc_download#page=42",
    anchor: "neural-centres",
    description: t("Казахстан · архивный учебно-методический комплекс, лекция «Физиология нервной системы». Доступность PDF зависит от сервера библиотеки. Исторический ориентир по учебной терминологии, не источник современных клеточных механизмов.", "Kazakhstan · archived teaching pack, lecture on nervous-system physiology. PDF availability depends on the library server. A historical terminology and syllabus reference, not an authority on current cellular mechanisms.", "Қазақстан · мұрағаттағы оқу-әдістемелік кешен, «Жүйке жүйесінің физиологиясы» дәрісі. PDF қолжетімділігі кітапхана серверіне тәуелді. Оқу терминологиясы бойынша тарихи бағдар; қазіргі жасушалық механизмдерді тексеру үшін қолданылмайды."),
  },
  {
    title: "Физиология · силлабус по сестринскому делу · раздел «Физиология нервной системы» (Казахстан)",
    href: "https://komeco.edu.kz/uploads/files/Silabusi/Sestrinskoe_delo/fiziologiya_-_sestrinskoe_delo_-_2016_rus.pdf#page=6",
    anchor: "neural-centres",
    description: t("Казахстан · открытый PDF, раздел 10. Пример включения нервных центров и рефлексов в учебную программу; не источник клеточных механизмов.", "Kazakhstan · open PDF, section 10. Shows how neural centres and reflexes are covered in a nursing curriculum; not evidence for cellular mechanisms.", "Қазақстан · ашық PDF, 10-бөлім. Жүйке орталықтары мен рефлекстердің мейіргерлік оқу бағдарламасына енгізілу үлгісі; жасушалық механизмдердің дереккөзі емес."),
  },
  {
    title: "OpenStax · Anatomy and Physiology 2e · The Sensory and Motor Exams",
    href: "https://openstax.org/books/anatomy-and-physiology-2e/pages/16-4-the-sensory-and-motor-exams",
    anchor: "neural-centres-interpretation",
    description: t("США · открытый раздел учебника. Для связи рефлексов, силы и чувствительности при проверке двигательных и чувствительных функций.", "United States · open textbook section on interpreting reflexes together with strength and sensory examination.", "АҚШ · күш, сезімталдық және рефлекстерді бірге түсіндіру туралы ашық оқулық бөлімі."),
  },
] as const;

export function revisedReadingSources(lesson: ReadingLesson, moduleId: number, language: Language): ReadingLesson {
  const sourceList = (lesson.sources ?? []).filter(item => item.href !== savedSource);
  const source = (item: { title: string; href: string; description: Text }, links: StudyLink[]): Source =>
    ({ title: item.title, href: item.href, description: item.description[language], links });
  const anchor = moduleId === 7 ? "neural-centres" : undefined;
  for (const item of regional) {
    // Foundation modules already have more specific international selections.
    if (item === regional[2] && moduleId !== 1 && moduleId !== 7) continue;
    if (!sourceList.some(s => s.href === item.href)) sourceList.push(source(item, [theory(anchor)]));
  }
  if (moduleId === 7 || moduleId === 9)
    sourceList.push(source(reflexSource, [theory(moduleId === 7 ? "reflex-arc-physiology" : undefined)]));
  if (moduleId !== 7) return { ...lesson, sources: sourceList };

  for (const item of neuralCentreSources) {
    if (!sourceList.some(s => s.href === item.href))
      sourceList.push(source(item, [theory(item.anchor)]));
  }
  const title = t("Как читать источники о нервных центрах", "Reading about neural centres", "Жүйке орталықтары туралы дереккөздерді оқу");
  const guidance = t(
    "Сначала разберите строение цепи по открытому фрагменту Purves, затем проверьте механизм суммации в OpenStax и примените его к примеру слабого коленного рефлекса. Казахстанский и российский учебно-методические материалы сверяют терминологию и программу. Каталоги и страницы издателей не обещают доступа к полной книге.",
    "Start with the circuit in the open Purves section, then use OpenStax to check summation and apply it to the weak knee-jerk example. Kazakhstani and Russian teaching materials provide terminology and curriculum context. Catalogues and publisher pages do not imply full-book access.",
    "Алдымен Purves ашық бөлімінен тізбек құрылымын талдаңыз. Содан кейін OpenStax арқылы суммация механизмін тексеріп, оны әлсіз тізе рефлексі мысалында қолданыңыз. Қазақстан мен Ресейдің оқу-әдістемелік материалдары терминдер мен оқу бағдарламасын салыстыруға көмектеседі. Каталог пен баспа беті кітапқа толық қолжетімділік бермеуі мүмкін.");
  return { ...lesson, sources: sourceList, cards: [...lesson.cards, {
    id: "neural-centres-reading",
    title: title[language],
    paragraphs: [guidance[language]],
    links: [
      theory("neural-centres", t("Определение центра", "What a centre is", "Орталық анықтамасы")[language]),
      theory("neural-centres-integration", t("Суммация и торможение", "Summation and inhibition", "Суммация және тежелу")[language]),
      theory("neural-centres-interpretation", t("Разбор слабого рефлекса", "Interpreting a weak reflex", "Әлсіз рефлексті талдау")[language]),
    ],
  }] };
}
