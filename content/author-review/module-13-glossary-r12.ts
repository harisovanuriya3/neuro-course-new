import type { Language, SectionLesson } from "../types";

const m13Terms = [
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Мозжечок",
      "definition": "Структура заднего мозга, участвующая в координации, адаптации и временной организации действий через связи с другими двигательными системами."
    },
    "EN": {
      "term": "Cerebellum",
      "definition": "A hindbrain structure contributing to coordination, adaptation and timing through its connections with other motor systems."
    },
    "KZ": {
      "term": "Мишық",
      "definition": "Басқа қозғалтқыш жүйелермен байланысы арқылы қимылды үйлестіруге, бейімдеуге және оның уақытын реттеуге қатысатын артқы ми құрылымы."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Червь мозжечка",
      "definition": "Срединная часть мозжечковой коры, важная для согласования движений туловища и управления позой."
    },
    "EN": {
      "term": "Cerebellar vermis",
      "definition": "The midline cerebellar cortex, important for coordinating axial movements and posture."
    },
    "KZ": {
      "term": "Мишық құрты",
      "definition": "Тұлға қимылдарын үйлестіру мен дене қалпын реттеуде маңызды мишық қыртысының ортаңғы бөлігі."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Промежуточная зона мозжечка",
      "definition": "Область между червём и латеральным полушарием; участвует в текущей коррекции движений конечностей."
    },
    "EN": {
      "term": "Intermediate cerebellar zone",
      "definition": "The region between vermis and lateral hemisphere, contributing to ongoing adjustment of limb movements."
    },
    "KZ": {
      "term": "Мишықтың аралық аймағы",
      "definition": "Құрт пен бүйір сыңар арасындағы, аяқ-қол қозғалысын орындау барысында түзетуге қатысатын аймақ."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Латеральное полушарие мозжечка",
      "definition": "Боковая область мозжечка с выраженными связями с корой больших полушарий через мост и таламус."
    },
    "EN": {
      "term": "Lateral cerebellar hemisphere",
      "definition": "The lateral cerebellar region with strong links to cerebral cortex through the pons and thalamus."
    },
    "KZ": {
      "term": "Мишықтың бүйір сыңары",
      "definition": "Көпір және таламус арқылы үлкен ми қыртысымен тығыз байланысқан мишықтың бүйір аймағы."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Клочково-узелковая доля",
      "definition": "Часть мозжечка, тесно связанная с вестибулярными цепями, стабилизацией взгляда и равновесием."
    },
    "EN": {
      "term": "Flocculonodular lobe",
      "definition": "A cerebellar lobe closely linked to vestibular circuits, gaze stabilization and balance."
    },
    "KZ": {
      "term": "Түйінше-үлпек бөлігі",
      "definition": "Вестибулярлық тізбекпен, көзқарасты тұрақтандырумен және тепе-теңдікпен тығыз байланысты мишық бөлігі."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Мозжечковые ножки",
      "definition": "Три пары пучков, по которым мозжечок обменивается сигналами со стволом мозга; состав входов и выходов различен."
    },
    "EN": {
      "term": "Cerebellar peduncles",
      "definition": "Three paired fiber bundles linking the cerebellum to the brainstem, with different mixtures of inputs and outputs."
    },
    "KZ": {
      "term": "Мишық аяқшалары",
      "definition": "Мишықты ми бағанымен байланыстыратын үш жұп талшық будасы; олардың кірістері мен шығыстары әртүрлі."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Средняя мозжечковая ножка",
      "definition": "Крупный путь входящих мосто-мозжечковых волокон, передающих сигнал из ядер моста."
    },
    "EN": {
      "term": "Middle cerebellar peduncle",
      "definition": "A major route for incoming pontocerebellar fibers from the pontine nuclei."
    },
    "KZ": {
      "term": "Мишықтың ортаңғы аяқшасы",
      "definition": "Көпір ядроларынан келетін көпірлік-мишықтық талшықтардың ірі кіріс жолы."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Верхняя мозжечковая ножка",
      "definition": "Основной путь многих выходов глубоких ядер к среднему мозгу и таламусу; содержит и некоторые входящие волокна."
    },
    "EN": {
      "term": "Superior cerebellar peduncle",
      "definition": "A major route of deep nuclear output to midbrain and thalamus that also contains some afferent fibers."
    },
    "KZ": {
      "term": "Мишықтың жоғарғы аяқшасы",
      "definition": "Терең ядро шығыстарының ортаңғы ми мен таламусқа негізгі бағыттарының бірі; кейбір кіріс талшықтары да өтеді."
    }
  },
  {
    "anchor": "cerebellar-macroanatomy",
    "RU": {
      "term": "Нижняя мозжечковая ножка",
      "definition": "Проводник ряда входов из спинного мозга, продолговатого мозга и вестибулярной системы; по нему идут также отдельные выходы."
    },
    "EN": {
      "term": "Inferior cerebellar peduncle",
      "definition": "A route for spinal, medullary and vestibular inputs that also carries some outputs."
    },
    "KZ": {
      "term": "Мишықтың төменгі аяқшасы",
      "definition": "Жұлын, сопақша ми және вестибулярлық жүйеден келетін кірістердің жолы; кейбір шығыстар да өтеді."
    }
  },
  {
    "anchor": "cerebellar-functional-divisions",
    "RU": {
      "term": "Вестибулоцеребеллум",
      "definition": "Функциональная система, тесно связанная с вестибулярными ядрами и управляющая равновесием и стабилизацией взгляда."
    },
    "EN": {
      "term": "Vestibulocerebellum",
      "definition": "A functional system linked to vestibular nuclei that contributes to balance and gaze stabilization."
    },
    "KZ": {
      "term": "Вестибулоцеребеллум",
      "definition": "Вестибулярлық ядролармен байланысып, тепе-теңдік пен көзқарасты тұрақтандыруға қатысатын жүйе."
    }
  },
  {
    "anchor": "cerebellar-functional-divisions",
    "RU": {
      "term": "Спиноцеребеллум",
      "definition": "Функциональная система червя и промежуточной зоны, использующая в том числе спинальные сигналы для управления позой и движением."
    },
    "EN": {
      "term": "Spinocerebellum",
      "definition": "A functional system involving vermis and intermediate cortex that uses spinal information in posture and movement control."
    },
    "KZ": {
      "term": "Спиноцеребеллум",
      "definition": "Дене қалпы мен қимылды реттеу үшін жұлын ақпаратын пайдаланатын құрт пен аралық қыртыстың қызметтік жүйесі."
    }
  },
  {
    "anchor": "cerebellar-functional-divisions",
    "RU": {
      "term": "Цереброцеребеллум",
      "definition": "Латеральные области и их контуры с корой больших полушарий, важные для планирования и согласования сложных последовательностей."
    },
    "EN": {
      "term": "Cerebrocerebellum",
      "definition": "Lateral regions and their circuits with cerebral cortex, important for planning and coordinating complex sequences."
    },
    "KZ": {
      "term": "Цереброцеребеллум",
      "definition": "Күрделі қимыл реттерін жоспарлау мен үйлестіруге маңызды мишықтың бүйір аймақтары және олардың үлкен ми қыртысымен тізбектері."
    }
  },
  {
    "anchor": "cerebellar-afferents-and-efference-copy",
    "RU": {
      "term": "Мосто-мозжечковые волокна",
      "definition": "Волокна из ядер моста, приносящие в мозжечок информацию, связанную с деятельностью больших полушарий."
    },
    "EN": {
      "term": "Pontocerebellar fibers",
      "definition": "Fibers from pontine nuclei carrying information related to cerebral cortical activity to the cerebellum."
    },
    "KZ": {
      "term": "Көпірлік-мишықтық талшықтар",
      "definition": "Үлкен ми қыртысының белсенділігіне қатысты ақпаратты көпір ядроларынан мишыққа жеткізетін талшықтар."
    }
  },
  {
    "anchor": "cerebellar-afferents-and-efference-copy",
    "RU": {
      "term": "Спино-мозжечковый вход",
      "definition": "Сигналы от спинальных систем, информирующие мозжечок о состоянии тела и работе спинальных сетей."
    },
    "EN": {
      "term": "Spinocerebellar input",
      "definition": "Signals from spinal systems informing the cerebellum about body state and spinal circuit activity."
    },
    "KZ": {
      "term": "Жұлын-мишық кірісі",
      "definition": "Дене күйі мен жұлын желілерінің белсенділігі туралы мишыққа келетін сигналдар."
    }
  },
  {
    "anchor": "cerebellar-afferents-and-efference-copy",
    "RU": {
      "term": "Нижняя олива",
      "definition": "Ядерный комплекс продолговатого мозга, аксоны которого образуют лазящие волокна мозжечка."
    },
    "EN": {
      "term": "Inferior olive",
      "definition": "A medullary nuclear complex whose axons form cerebellar climbing fibers."
    },
    "KZ": {
      "term": "Төменгі олива",
      "definition": "Аксондары мишықтың өрмелеуші талшықтарын түзетін сопақша ми ядроларының кешені."
    }
  },
  {
    "anchor": "cerebellar-afferents-and-efference-copy",
    "RU": {
      "term": "Копия двигательной команды",
      "definition": "Внутренний сигнал о выданной команде, который можно использовать для предсказания её сенсорных последствий."
    },
    "EN": {
      "term": "Efference copy",
      "definition": "An internal copy of an issued motor command that can be used to predict its sensory consequences."
    },
    "KZ": {
      "term": "Қозғалтқыш пәрменнің көшірмесі",
      "definition": "Берілген пәрменнің сезімдік салдарын болжауға қолданылатын ішкі сигнал."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Клетка Пуркинье",
      "definition": "ГАМКергический нейрон, составляющий выход мозжечковой коры и тормозящий нейроны глубоких либо вестибулярных ядер."
    },
    "EN": {
      "term": "Purkinje cell",
      "definition": "A GABAergic neuron providing cerebellar cortical output and inhibiting deep or vestibular nuclear neurons."
    },
    "KZ": {
      "term": "Пуркинье жасушасы",
      "definition": "Мишық қыртысының шығысын құрайтын, терең не вестибулярлық ядро нейрондарын тежейтін ГАМҚ-ергиялық нейрон."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Мшистое волокно",
      "definition": "Возбуждающий вход, который в коре действует прежде всего через зернистые клетки, а не напрямую на клетки Пуркинье."
    },
    "EN": {
      "term": "Mossy fiber",
      "definition": "An excitatory input acting in the cortex primarily via granule cells rather than directly on Purkinje cells."
    },
    "KZ": {
      "term": "Мүк тәрізді талшық",
      "definition": "Қыртыста Пуркинье жасушаларына тікелей емес, негізінен түйіршікті жасушалар арқылы әсер ететін қоздырғыш кіріс."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Лазящее волокно",
      "definition": "Аксон нейрона нижней оливы, сильно возбуждающий клетку Пуркинье и вызывающий сложный спайк."
    },
    "EN": {
      "term": "Climbing fiber",
      "definition": "An inferior olivary axon that strongly excites a Purkinje cell and evokes a complex spike."
    },
    "KZ": {
      "term": "Өрмелеуші талшық",
      "definition": "Пуркинье жасушасын күшті қоздырып, күрделі импульс туғызатын төменгі олива нейронының аксоны."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Зернистая клетка",
      "definition": "Возбуждающий нейрон мозжечковой коры, получающий мшистый вход; его аксон формирует параллельные волокна."
    },
    "EN": {
      "term": "Granule cell",
      "definition": "An excitatory cortical neuron receiving mossy fiber input; its axon gives rise to parallel fibers."
    },
    "KZ": {
      "term": "Түйіршікті жасуша",
      "definition": "Мүк тәрізді кірісті қабылдайтын мишық қыртысының қоздырғыш нейроны; аксоны параллель талшықтарды түзеді."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Параллельное волокно",
      "definition": "Ветвь аксона зернистой клетки, проходящая в молекулярном слое и возбуждающая клетки Пуркинье и интернейроны."
    },
    "EN": {
      "term": "Parallel fiber",
      "definition": "A granule cell axon branch running in the molecular layer and exciting Purkinje cells and interneurons."
    },
    "KZ": {
      "term": "Параллель талшық",
      "definition": "Молекулалық қабатта өтетін, Пуркинье жасушалары мен аралық нейрондарды қоздыратын түйіршікті жасуша аксонының тармағы."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Клетка Гольджи",
      "definition": "Тормозный интернейрон зернистого слоя, уменьшающий ответ зернистых клеток на возбуждающие входы."
    },
    "EN": {
      "term": "Golgi cell",
      "definition": "An inhibitory interneuron of the granular layer that limits granule cell responses to excitation."
    },
    "KZ": {
      "term": "Гольджи жасушасы",
      "definition": "Түйіршікті жасушалардың қоздырғыш кіріске жауабын шектейтін түйіршікті қабаттың тежеуші аралық нейроны."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Корзинчатая клетка",
      "definition": "Тормозный интернейрон молекулярного слоя, воздействующий преимущественно на тело клетки Пуркинье и близкие к нему области."
    },
    "EN": {
      "term": "Basket cell",
      "definition": "An inhibitory molecular layer interneuron targeting mainly the Purkinje cell body and nearby regions."
    },
    "KZ": {
      "term": "Себет тәрізді жасуша",
      "definition": "Негізінен Пуркинье жасушасының денесі мен жақын аймақтарына әсер ететін молекулалық қабаттың тежеуші аралық нейроны."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Звёздчатая клетка",
      "definition": "Тормозный интернейрон молекулярного слоя, действующий преимущественно на дендриты клеток Пуркинье."
    },
    "EN": {
      "term": "Stellate cell",
      "definition": "An inhibitory molecular layer interneuron acting mainly on Purkinje cell dendrites."
    },
    "KZ": {
      "term": "Жұлдыз тәрізді жасуша",
      "definition": "Негізінен Пуркинье жасушаларының дендриттерін тежейтін молекулалық қабаттың аралық нейроны."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Простой спайк",
      "definition": "Обычный потенциал действия клетки Пуркинье, частота которого зависит от её собственной активности и синаптических входов."
    },
    "EN": {
      "term": "Simple spike",
      "definition": "A regular Purkinje cell action potential whose rate depends on intrinsic activity and synaptic inputs."
    },
    "KZ": {
      "term": "Қарапайым импульс",
      "definition": "Жиілігі меншікті белсенділік пен синапстық кірістерге тәуелді Пуркинье жасушасының кәдімгі әрекет потенциалы."
    }
  },
  {
    "anchor": "purkinje-deep-nuclei-microcircuit",
    "RU": {
      "term": "Сложный спайк",
      "definition": "Характерный ответ клетки Пуркинье на активацию лазящего волокна, содержащий начальный спайк и последующие малые компоненты."
    },
    "EN": {
      "term": "Complex spike",
      "definition": "The characteristic Purkinje response to climbing fiber activation, with an initial spike and subsequent smaller components."
    },
    "KZ": {
      "term": "Күрделі импульс",
      "definition": "Өрмелеуші талшық белсенгенде Пуркинье жасушасында пайда болатын, бастапқы импульсі мен кейінгі ұсақ құраушылары бар жауап."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Глубокие ядра мозжечка",
      "definition": "Группы нейронов, которые объединяют тормозный выход коры с возбуждающими входами и передают большую часть мозжечкового выхода."
    },
    "EN": {
      "term": "Deep cerebellar nuclei",
      "definition": "Neuronal groups integrating inhibitory cortical output with excitatory inputs and providing most cerebellar output."
    },
    "KZ": {
      "term": "Мишықтың терең ядролары",
      "definition": "Қыртыстың тежеуші шығысын қоздырғыш кірістермен біріктіріп, мишық шығысының негізгі бөлігін жеткізетін нейрондар топтары."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Ядро шатра",
      "definition": "Медиальное глубокое ядро, тесно связанное с червём и системами контроля позы и туловища."
    },
    "EN": {
      "term": "Fastigial nucleus",
      "definition": "The medial deep nucleus strongly associated with vermis and control of posture and the body axis."
    },
    "KZ": {
      "term": "Шатыр ядросы",
      "definition": "Құртпен, дене қалпы мен тұлғаны реттеу жүйелерімен тығыз байланысты медиалды терең ядро."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Промежуточные ядра",
      "definition": "Шаровидное и пробковидное ядра, связанные с промежуточной зоной и управлением движением конечностей."
    },
    "EN": {
      "term": "Interposed nuclei",
      "definition": "The globose and emboliform nuclei, linked to the intermediate cortex and limb movement control."
    },
    "KZ": {
      "term": "Аралық ядролар",
      "definition": "Аралық қыртыспен және аяқ-қол қозғалысын басқарумен байланысты шар тәрізді және тығын тәрізді ядролар."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Зубчатое ядро",
      "definition": "Самое латеральное глубокое ядро, связанное с латеральным полушарием и таламо-корковыми двигательными контурами."
    },
    "EN": {
      "term": "Dentate nucleus",
      "definition": "The most lateral deep nucleus, linked to the lateral hemisphere and thalamocortical motor circuits."
    },
    "KZ": {
      "term": "Тісті ядро",
      "definition": "Мишықтың бүйір сыңары мен таламус-қыртыстық қозғалтқыш тізбектеріне байланысты ең бүйірдегі терең ядро."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Вестибулярные ядра как мишень выхода",
      "definition": "Некоторые клетки Пуркинье посылают тормозные аксоны непосредственно в вестибулярные ядра, не переключаясь в глубоком ядре мозжечка."
    },
    "EN": {
      "term": "Vestibular nuclei as output targets",
      "definition": "Some Purkinje cells send inhibitory axons directly to vestibular nuclei, bypassing the deep cerebellar nuclei."
    },
    "KZ": {
      "term": "Вестибулярлық ядролар шығыс нысанасы ретінде",
      "definition": "Кейбір Пуркинье жасушалары тежеуші аксондарын мишықтың терең ядроларында ауыспай, тікелей вестибулярлық ядроларға жібереді."
    }
  },
  {
    "anchor": "deep-nuclei-and-motor-output",
    "RU": {
      "term": "Мозжечково-таламический выход",
      "definition": "Передача сигналов глубоких ядер к моторным областям коры через таламус; это не прямой выход к мышце."
    },
    "EN": {
      "term": "Cerebellothalamic output",
      "definition": "Transmission from deep nuclei to cortical motor areas via the thalamus; not direct output to muscle."
    },
    "KZ": {
      "term": "Мишық-таламус шығысы",
      "definition": "Терең ядролардан таламус арқылы қыртыстың қозғалтқыш аймақтарына сигнал берілуі; бұлшықетке тікелей шықпайды."
    }
  },
  {
    "anchor": "cerebellar-control-learning",
    "RU": {
      "term": "Внутренняя прямая модель",
      "definition": "Упрощённое описание вычисления, при котором нервная система по текущему состоянию и команде предсказывает будущий результат."
    },
    "EN": {
      "term": "Internal forward model",
      "definition": "A model of computation in which current state and command are used to predict a future outcome."
    },
    "KZ": {
      "term": "Ішкі тікелей модель",
      "definition": "Қазіргі күй мен пәрмен арқылы болашақ нәтижені болжауды сипаттайтын есептеу үлгісі."
    }
  },
  {
    "anchor": "cerebellar-control-learning",
    "RU": {
      "term": "Ошибка сенсорного предсказания",
      "definition": "Различие между ожидаемым от собственной команды и реально полученным сенсорным сигналом; не обязательно совпадает с промахом по цели."
    },
    "EN": {
      "term": "Sensory prediction error",
      "definition": "The difference between predicted and observed sensory consequences of a command; not necessarily a target miss."
    },
    "KZ": {
      "term": "Сезімдік болжам қатесі",
      "definition": "Пәрменнің болжанған және нақты сезімдік салдарының айырмасы; нысанаға дәл тимеумен міндетті түрде бірдей емес."
    }
  },
  {
    "anchor": "cerebellar-control-learning",
    "RU": {
      "term": "Коррекция по обратной связи",
      "definition": "Изменение текущего движения на основании уже поступившей информации о достигнутом результате."
    },
    "EN": {
      "term": "Feedback correction",
      "definition": "Adjustment of the ongoing movement in response to information about its actual result."
    },
    "KZ": {
      "term": "Кері байланыспен түзету",
      "definition": "Нақты нәтиже туралы түскен ақпаратқа сүйеніп, орындалып жатқан қимылды өзгерту."
    }
  },
  {
    "anchor": "timing-adaptation-and-experiment",
    "RU": {
      "term": "Сенсомоторная адаптация",
      "definition": "Калибровка уже доступного движения при устойчивом изменении условий, которую часто выявляют по остаточному изменению ответа после устранения возмущения."
    },
    "EN": {
      "term": "Sensorimotor adaptation",
      "definition": "Recalibration of an existing movement under changed conditions, often revealed by an aftereffect when the perturbation is removed."
    },
    "KZ": {
      "term": "Сезімдік-қозғалтқыш бейімделу",
      "definition": "Жағдай өзгергенде қолда бар қимылды қайта калибрлеу; өзгерткен әсер алынып тасталса, кейінгі әсер арқылы байқалуы мүмкін."
    }
  },
  {
    "anchor": "timing-adaptation-and-experiment",
    "RU": {
      "term": "Послеэффект адаптации",
      "definition": "Сдвиг ответа после возвращения исходных условий, показывающий, что настройка движения не исчезла сразу."
    },
    "EN": {
      "term": "Adaptation aftereffect",
      "definition": "A residual response shift after original conditions return, showing that recalibration has not immediately vanished."
    },
    "KZ": {
      "term": "Бейімделудің кейінгі әсері",
      "definition": "Бастапқы жағдай қайтқаннан кейін жауаптың ығысуы; қимыл бапталуы бірден жоғалмағанын көрсетеді."
    }
  },
  {
    "anchor": "timing-adaptation-and-experiment",
    "RU": {
      "term": "Сохранение усвоенного навыка",
      "definition": "Воспроизведение достигнутого изменения после паузы. Его отличают от временного улучшения во время тренировки."
    },
    "EN": {
      "term": "Retention",
      "definition": "Persistence of an acquired change after a delay, distinguished from temporary improvement during practice."
    },
    "KZ": {
      "term": "Үйренген дағдының сақталуы",
      "definition": "Үзілістен кейін меңгерілген өзгерістің сақталуы; жаттығу кезіндегі уақытша жақсарудан бөлек."
    }
  },
  {
    "anchor": "timing-adaptation-and-experiment",
    "RU": {
      "term": "Временная координация",
      "definition": "Соотнесение начала, продолжительности и последовательности мышечных действий с требованиями задачи."
    },
    "EN": {
      "term": "Temporal coordination",
      "definition": "Matching the onset, duration and sequence of muscle actions to task demands."
    },
    "KZ": {
      "term": "Уақыттық үйлестіру",
      "definition": "Бұлшықет әрекетінің басталуын, ұзақтығын және ретін тапсырма талабына сәйкестендіру."
    }
  },
  {
    "anchor": "timing-adaptation-and-experiment",
    "RU": {
      "term": "Призматическая адаптация",
      "definition": "Изменение двигательных ответов при зрительном сдвиге, вызванном призмами; снятие призм позволяет проверить послеэффект."
    },
    "EN": {
      "term": "Prism adaptation",
      "definition": "Adjustment to the visual shift caused by prisms; removing the prisms allows an aftereffect to be tested."
    },
    "KZ": {
      "term": "Призмалық бейімделу",
      "definition": "Призма тудыратын көру ығысуына қимылды бейімдеу; призманы алғанда кейінгі әсерді тексеруге болады."
    }
  },
  {
    "anchor": "cerebellar-functional-divisions",
    "RU": {
      "term": "Вестибулоокулярный рефлекс",
      "definition": "Движение глаз, противоположное вращению головы, помогающее удерживать изображение на сетчатке."
    },
    "EN": {
      "term": "Vestibulo-ocular reflex",
      "definition": "Eye movement opposite head rotation, helping stabilize the retinal image."
    },
    "KZ": {
      "term": "Вестибулоокулярлық рефлекс",
      "definition": "Бас айналысына қарсы бағытталған, торлы қабықтағы бейнені тұрақтандыратын көз қозғалысы."
    }
  },
  {
    "anchor": "cerebellar-functional-divisions",
    "RU": {
      "term": "Калибровка вестибулоокулярного рефлекса",
      "definition": "Адаптивная настройка отношения скорости глаз к скорости головы при изменении зрительных условий."
    },
    "EN": {
      "term": "Vestibulo-ocular reflex calibration",
      "definition": "Adaptive adjustment of the ratio of eye to head velocity as visual conditions change."
    },
    "KZ": {
      "term": "Вестибулоокулярлық рефлексті калибрлеу",
      "definition": "Көру жағдайы өзгергенде көз жылдамдығының бас жылдамдығына қатынасын бейімдеп баптау."
    }
  },
  {
    "anchor": "clinical-signs-and-evidence-limits",
    "RU": {
      "term": "Атаксия",
      "definition": "Нарушение координации при движении или удержании позы. Атаксия может иметь мозжечковую, сенсорную или другую причину."
    },
    "EN": {
      "term": "Ataxia",
      "definition": "Impaired coordination during movement or posture; it may arise from cerebellar, sensory or other causes."
    },
    "KZ": {
      "term": "Атаксия",
      "definition": "Қимылда не дене қалпын ұстауда үйлесімділіктің бұзылуы; себебі мишықтық, сезімдік немесе басқа болуы мүмкін."
    }
  },
  {
    "anchor": "clinical-signs-and-evidence-limits",
    "RU": {
      "term": "Дисдиадохокинез",
      "definition": "Нарушение ритма или скорости быстрых чередующихся движений, оцениваемое с учётом слабости и других факторов."
    },
    "EN": {
      "term": "Dysdiadochokinesia",
      "definition": "Disruption of rhythm or speed during rapid alternating movements, interpreted alongside weakness and other factors."
    },
    "KZ": {
      "term": "Дисдиадохокинез",
      "definition": "Жылдам кезектесетін қимылдардың ырғағы не жылдамдығы бұзылады; әлсіздік пен өзге факторлар бірге ескеріледі."
    }
  },
  {
    "anchor": "clinical-signs-and-evidence-limits",
    "RU": {
      "term": "Интенционный тремор",
      "definition": "Тремор при направленном движении, обычно усиливающийся по мере приближения к цели; сам по себе не является диагнозом."
    },
    "EN": {
      "term": "Intention tremor",
      "definition": "Tremor in goal-directed motion that typically increases near the target; not a diagnosis by itself."
    },
    "KZ": {
      "term": "Интенциялық тремор",
      "definition": "Нысанаға бағытталған қимылда мақсатқа жақындағанда жиі күшейетін тремор; жеке өзі диагноз емес."
    }
  },
  {
    "anchor": "cerebellar-clinical-localization",
    "RU": {
      "term": "Туловищная атаксия",
      "definition": "Нарушение устойчивости туловища при сидении, стоянии или ходьбе; оценивается вместе с другими признаками."
    },
    "EN": {
      "term": "Truncal ataxia",
      "definition": "Poor axial stability during sitting, standing or walking, interpreted in combination with other findings."
    },
    "KZ": {
      "term": "Тұлғалық атаксия",
      "definition": "Отырғанда, тұрғанда не жүргенде тұлға тұрақтылығының бұзылуы; басқа белгілермен бірге бағаланады."
    }
  },
  {
    "anchor": "cerebellar-clinical-localization",
    "RU": {
      "term": "Атаксия конечности",
      "definition": "Нарушение точности или плавности произвольных движений руки либо ноги при проверке координации."
    },
    "EN": {
      "term": "Limb ataxia",
      "definition": "Impaired accuracy or smoothness of voluntary arm or leg movements on coordination testing."
    },
    "KZ": {
      "term": "Аяқ-қол атаксиясы",
      "definition": "Үйлесімділікті тексергенде қол не аяқтың ерікті қимылы дәлдігінің немесе бірқалыптылығының бұзылуы."
    }
  },
  {
    "anchor": "clinical-signs-and-evidence-limits",
    "RU": {
      "term": "Пальце-носовая проба",
      "definition": "Наблюдение за направленным движением руки к цели; интерпретация учитывает точность, тремор, силу и чувствительность."
    },
    "EN": {
      "term": "Finger-to-nose test",
      "definition": "Observation of a targeted arm movement, interpreted with accuracy, tremor, strength and sensation in mind."
    },
    "KZ": {
      "term": "Саусақ-мұрын сынамасы",
      "definition": "Қолды нысанаға бағыттап қозғалтуын бақылау; дәлдік, тремор, күш және сезімталдық ескеріледі."
    }
  }
] as const;

export function applyR12CerebellumGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 13 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 2) throw new Error("R12 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m13Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R12 term: " + item.term);
    existing.add(key);
    return {id: "r12-m13-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  return {...lesson, terms: [...lesson.terms, ...append]};
}
