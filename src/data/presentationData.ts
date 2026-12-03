import closingHorizonImg from '../assets/images/closing_horizon_1796296155828.jpg';

export type AgentId =
  | 'prototype'
  | 'layouts'
  | 'components'
  | 'edge_cases'
  | 'review'
  | 'ux_copy'
  | 'motion'
  | 'handoff_qa';

export interface AgentSpec {
  id: AgentId;
  index: string;
  name: string;
  tagline: string;
  speedSummary: string;
  humanRole: string;
  description: string;
  inputLabel: string;
  outputLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_ai_atelier_1796296153825.jpg';
export const PROTO_SCULPT_IMAGE = '/src/assets/images/agent_sculpt_proto_1796296154434.jpg';
export const REVIEW_SCULPT_IMAGE = '/src/assets/images/agent_sculpt_review_1796296154763.jpg';
export const CLOSING_IMAGE = closingHorizonImg;

export const HERO_METRICS = [
  {
    value: '×2',
    numericTarget: 2,
    prefix: '×',
    suffix: '',
    label: 'Скорость работы',
    detail: 'Вдвое быстрее от постановки задачи до готового решения',
  },
  {
    value: '×4',
    numericTarget: 4,
    prefix: '×',
    suffix: '',
    label: 'Детализация макетов',
    detail: 'Время на сборку переиспользуемых блоков для всех продуктов',
  },
  {
    value: '8',
    numericTarget: 8,
    prefix: '',
    suffix: ' агентов',
    label: 'Закрывают черновую рутину',
    detail: 'Прототип, экраны, компоненты, состояния, тексты, ревью, анимации, QA',
  },
  {
    value: '24',
    numericTarget: 24,
    prefix: '',
    suffix: ' часа',
    label: 'От брифа до живого демо',
    detail: 'Команда тестирует реальный сценарий, а не статичные картинки',
  },
];

export const AGENTS: AgentSpec[] = [
  {
    id: 'prototype',
    index: '01',
    name: 'Прототип в коде',
    tagline: 'Живой интерактивный сценарий вместо кликабельных картинок',
    speedSummary: '×2 быстрее',
    humanRole: 'Формулирует сценарий, проверяет переходы и логику данных',
    description:
      'Команда на первом показе проверяет реальную механику: фильтры, ввод данных, расчёты и состояния прямо в браузере.',
    inputLabel: 'Бриф + правила расчёта',
    outputLabel: 'Рабочий React-прототип',
  },
  {
    id: 'layouts',
    index: '02',
    name: 'Наброски экранов',
    tagline: 'Полная ветка из 10–12 экранов на единой сетке',
    speedSummary: '×3,5 быстрее',
    humanRole: 'Задаёт композицию, иерархию и выбирает 1–2 сильных варианта',
    description:
      'Агент разворачивает всю ветку пользовательского пути на токенах дизайн-системы, убирая механическую сборку типовых форм.',
    inputLabel: 'Ключевой экран + токены',
    outputLabel: 'Полная ветка флоу',
  },
  {
    id: 'components',
    index: '03',
    name: 'Компоненты и блоки',
    tagline: 'Сборка переиспользуемых модулей для нескольких продуктов',
    speedSummary: 'Детализация ×4',
    humanRole: 'Проектирует API компонента, варианты и правила масштабирования',
    description:
      'Освободившееся время идёт в глубину: каждый удачный блок сразу оформляется как переиспользуемый компонент с вариантами для других продуктов.',
    inputLabel: 'Локальный экран',
    outputLabel: 'Библиотечный модуль',
  },
  {
    id: 'edge_cases',
    index: '04',
    name: 'Краевые случаи',
    tagline: 'Матрица состояний, ошибок и длинных данных за один проход',
    speedSummary: '6+ состояний',
    humanRole: 'Определяет приоритет сценариев и утверждает логику восстановления',
    description:
      'Автоматический прогон нештатных ситуаций: пустые списки, потеря сети, таймаут API, конфликт версий, переполнение текста.',
    inputLabel: 'Штатный сценарий',
    outputLabel: 'Полная матрица состояний',
  },
  {
    id: 'review',
    index: '05',
    name: 'Ревью персонами',
    tagline: 'Стресс-тест интерфейса глазами разных типов пользователей',
    speedSummary: 'До первого синка',
    humanRole: 'Отделяет реальные UX-барьеры от шума и принимает финальные правки',
    description:
      'Три независимые AI-персоны (новичок, скептик, пользователь на бегу) проверяют экран до показа продакту и разработке.',
    inputLabel: 'Собранный экран',
    outputLabel: 'Отчёт + точные правки',
  },
  {
    id: 'ux_copy',
    index: '06',
    name: 'UX-тексты и микрокопи',
    tagline: 'Чистый человеческий язык без канцелярита и жаргона',
    speedSummary: '3 тональности',
    humanRole: 'Фиксирует смысл действия и точность продуктовых терминов',
    description:
      'Агент проверяет заголовки, кнопки, пустые состояния и подсказки на понятность, длину строки и согласованность по всему флоу.',
    inputLabel: 'Черновые подписи',
    outputLabel: 'Выверенные тексты UI',
  },
  {
    id: 'motion',
    index: '07',
    name: 'Микроанимации и спека',
    tagline: 'Готовые кривые, длительности и Motion-параметры для кода',
    speedSummary: '180–420 мс',
    humanRole: 'Настраивает характер движения и отсекает лишний визуальный шум',
    description:
      'Разработка получает не абстрактный референс, а точные параметры переходов и готовый фрагмент кода с поддержкой reduced-motion.',
    inputLabel: 'Целевой переход',
    outputLabel: 'Motion-спецификация',
  },
  {
    id: 'handoff_qa',
    index: '08',
    name: 'Аудит перед передачей',
    tagline: 'Автопроверка контраста, тач-зон, отступов и доступности',
    speedSummary: '0 белых пятен',
    humanRole: 'Ставит финальную подпись качества перед открытием PR в разработку',
    description:
      'Финальный фильтр перед хэндоффом: проверяет WCAG-контраст, кликабельные зоны ≥44px, фокус-состояния и связность токенов.',
    inputLabel: 'Готовый экран в коде',
    outputLabel: 'Чистый релизный артефакт',
  },
];

export type EdgeStateKey = 'happy' | 'empty' | 'offline' | 'timeout' | 'conflict' | 'overflow';

export interface EdgeStateMock {
  key: EdgeStateKey;
  label: string;
  badgeText: string;
  title: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
}

export const EDGE_STATES: EdgeStateMock[] = [
  {
    key: 'happy',
    label: 'Штатный сценарий',
    badgeText: 'Данные актуальны · 14 слотов',
    title: 'Согласование запуска витрины',
    body: 'Все компоненты прошли проверку библиотеки. Сборка готова к передаче в разработку на вторник.',
    primaryCta: 'Отправить в разработку',
    secondaryCta: 'Открыть предпросмотр',
  },
  {
    key: 'empty',
    label: 'Пустой список',
    badgeText: 'Первое открытие · 0 записей',
    title: 'Пока нет активных сценариев',
    body: 'Подключите первый блок из общей библиотеки или создайте шаблон из готового примера за 2 минуты.',
    primaryCta: 'Создать сценарий',
    secondaryCta: 'Импорт из библиотеки',
  },
  {
    key: 'offline',
    label: 'Нет сети',
    badgeText: 'Офлайн-режим · Черновик сохранён',
    title: 'Связь с сервером прервалась',
    body: 'Последние 3 правки сохранены локально. Синхронизация запустится автоматически при восстановлении сети.',
    primaryCta: 'Повторить отправку',
    secondaryCta: 'Продолжить локально',
  },
  {
    key: 'timeout',
    label: 'Таймаут API',
    badgeText: 'Превышено ожидание · 12 сек',
    title: 'Сервис расчёта отвечает дольше обычного',
    body: 'Параметры фильтра сохранены. Повторите запрос или переключитесь на последний сохранённый снимок.',
    primaryCta: 'Обновить запрос',
    secondaryCta: 'Открыть снимок',
  },
  {
    key: 'conflict',
    label: 'Конфликт версий',
    badgeText: 'Параллельная правка · 3 мин назад',
    title: 'Блок обновил другой участник',
    body: 'Мария К. изменила сетку тарифов, пока вы редактировали карточку. Сравните отличия перед сохранением.',
    primaryCta: 'Сравнить версии',
    secondaryCta: 'Сохранить копией',
  },
  {
    key: 'overflow',
    label: 'Длинный текст',
    badgeText: 'Стресс-тест · 140+ символов',
    title: 'Региональная программа обновления корпоративной витрины с расширенной гарантией на четвёртый квартал',
    body: 'Проверка переноса строк, ограничения высоты заголовка и сохранения выравнивания кнопок в карточке.',
    primaryCta: 'Подтвердить перенос',
    secondaryCta: 'Сбросить текст',
  },
];

export interface PersonaReview {
  id: 'newcomer' | 'skeptic' | 'rusher';
  name: string;
  role: string;
  focus: string;
  finding: string;
  fix: string;
  beforeBtn: string;
  afterBtn: string;
  impact: string;
}

export const PERSONA_REVIEWS: PersonaReview[] = [
  {
    id: 'newcomer',
    name: 'Новичок в продукте',
    role: 'Первый визит, не знает внутренних терминов',
    focus: 'Понятность формулировок и первого шага',
    finding: 'Кнопка «Инициализировать флоу» звучит как системная команда — непонятно, спишутся ли деньги.',
    fix: 'Заменить на прямое действие «Проверить условия за 2 минуты».',
    beforeBtn: 'Инициализировать флоу',
    afterBtn: 'Проверить условия за 2 минуты',
    impact: 'Снижает отвал на 1-м экране',
  },
  {
    id: 'skeptic',
    name: 'Скептик-руководитель',
    role: 'Ищет подвох, скрытые условия и цифры',
    focus: 'Прозрачность расчётов и опора на факты',
    finding: 'Не указано, за счёт чего достигается ускорение и как переиспользуются блоки.',
    fix: 'Показать формулу расчёта и метрику переиспользования прямо в карточке.',
    beforeBtn: 'Ускорить работу',
    afterBtn: 'Сравнить расчёт (×2 скорость)',
    impact: 'Ускоряет согласование на ревью',
  },
  {
    id: 'rusher',
    name: 'Пользователь на бегу',
    role: 'С телефона, одной рукой, 40 секунд внимания',
    focus: 'Размер кликабельных зон и иерархия',
    finding: 'Две равнозначные кнопки спорят за внимание, главный шаг уехал вниз экрана.',
    fix: 'Оставить один главный CTA в зоне большого пальца и сжать подписи.',
    beforeBtn: 'Перейти к расширенной настройке параметров',
    afterBtn: 'Запустить шаг 1',
    impact: 'Читаемость с мобильного за 5 секунд',
  },
];

export interface ComponentProductPreview {
  id: 'core' | 'b2b' | 'partner';
  label: string;
  accentHex: string;
  surfaceClass: string;
  cardTitle: string;
  cardMetric: string;
  cardSub: string;
}

export const CROSS_PRODUCT_PREVIEWS: ComponentProductPreview[] = [
  {
    id: 'core',
    label: 'Основной продукт',
    accentHex: '#059669',
    surfaceClass: 'bg-zinc-900 border-emerald-500/40',
    cardTitle: 'Блок выбора условий',
    cardMetric: '42 800 ₽ / мес',
    cardSub: 'Токен: core-brand · Обновляется централизованно',
  },
  {
    id: 'b2b',
    label: 'B2B-кабинет',
    accentHex: '#0284C7',
    surfaceClass: 'bg-slate-900 border-sky-500/40',
    cardTitle: 'Блок выбора условий',
    cardMetric: '18 заявок · 1,4 млн ₽',
    cardSub: 'Токен: enterprise-slate · Тот же JSX-компонент',
  },
  {
    id: 'partner',
    label: 'Партнёрская витрина',
    accentHex: '#D97706',
    surfaceClass: 'bg-stone-900 border-amber-500/40',
    cardTitle: 'Блок выбора условий',
    cardMetric: '+18% конверсия блока',
    cardSub: 'Токен: partner-amber · Ноль повторной вёрстки',
  },
];

export interface UxCopyTone {
  id: 'clear' | 'compact' | 'b2b';
  label: string;
  headline: string;
  body: string;
  cta: string;
}

export const UX_COPY_TONES: UxCopyTone[] = [
  {
    id: 'clear',
    label: 'Ясный язык',
    headline: 'Заявка почти готова — проверьте контакты',
    body: 'Мы сохранили ваши параметры. Подтвердите номер телефона, чтобы получить готовый расчёт за минуту.',
    cta: 'Получить расчёт',
  },
  {
    id: 'compact',
    label: 'Короткий (Mobile)',
    headline: 'Проверьте номер для расчёта',
    body: 'Параметры сохранены. Подтвердите телефон — ответ придёт за 1 минуту.',
    cta: 'Подтвердить',
  },
  {
    id: 'b2b',
    label: 'Деловой B2B',
    headline: 'Финальная проверка параметров сделки',
    body: 'Черновик спецификации зафиксирован. Укажите контактное лицо для формирования счёта и графика.',
    cta: 'Сформировать счёт',
  },
];

export type BenchmarkTaskKey = 'prototype' | 'layouts' | 'components' | 'edge' | 'full_task';
export type ComplexityLevel = 'standard' | 'medium' | 'novel';

export interface BenchmarkPreset {
  key: BenchmarkTaskKey;
  label: string;
  shortDesc: string;
  manualHours: Record<ComplexityLevel, number>;
  agentHours: Record<ComplexityLevel, number>;
  detailGain: string;
  deliverable: string;
  reinvestNote: string;
}

export const BENCHMARK_PRESETS: BenchmarkPreset[] = [
  {
    key: 'full_task',
    label: 'Задача целиком (×2)',
    shortDesc: 'Полный цикл от брифа до готовых экранов и компонентов в продукте',
    manualHours: { standard: 12.0, medium: 16.0, novel: 24.0 },
    agentHours: { standard: 6.0, medium: 8.0, novel: 12.0 },
    detailGain: 'Детализация макетов ×4',
    deliverable: 'Живой прототип + состояния + переиспользуемые блоки',
    reinvestNote: 'Скорость цикла ×2 и в 4 раза выше проработка компонентов для соседних продуктов',
  },
  {
    key: 'layouts',
    label: 'Наброски и флоу',
    shortDesc: 'Разворачивание ветки из 10–12 экранов на токенах дизайн-системы',
    manualHours: { standard: 6.0, medium: 8.0, novel: 12.0 },
    agentHours: { standard: 1.8, medium: 2.4, novel: 3.6 },
    detailGain: 'Все 12 экранов за утро',
    deliverable: 'Полная серия экранов без ручного копирования фреймов',
    reinvestNote: 'Сэкономленные часы уходят в сборку универсальных модулей',
  },
  {
    key: 'components',
    label: 'Сборка компонентов',
    shortDesc: 'Упаковка удачных блоков в библиотеку для переиспользования в продуктах',
    manualHours: { standard: 4.0, medium: 6.0, novel: 8.0 },
    agentHours: { standard: 1.0, medium: 1.5, novel: 2.0 },
    detailGain: 'Детализация ×4',
    deliverable: 'Компонент с вариантами, токенами и документацией для других команд',
    reinvestNote: 'Один раз собрали хорошо — переиспользуют 3–4 команды без перерисовки',
  },
  {
    key: 'prototype',
    label: 'Прототип сценария',
    shortDesc: 'Интерактивный сценарий с фильтрами и расчётами для живого демо',
    manualHours: { standard: 4.0, medium: 5.0, novel: 7.0 },
    agentHours: { standard: 2.0, medium: 2.5, novel: 3.5 },
    detailGain: 'Живой код за 2 часа',
    deliverable: 'Рабочий прототип вместо статичных слайдов',
    reinvestNote: 'Гипотеза проверяется до старта дорогостоящей бэкенд-разработки',
  },
  {
    key: 'edge',
    label: 'Краевые случаи и QA',
    shortDesc: 'Состояния ошибок, пустые экраны, аудит контраста и персон',
    manualHours: { standard: 3.0, medium: 4.0, novel: 6.0 },
    agentHours: { standard: 1.0, medium: 1.2, novel: 1.8 },
    detailGain: '0 забытых состояний',
    deliverable: 'Матрица из 6+ состояний и проверенный чек-лист перед PR',
    reinvestNote: 'Разработка не стопорится вопросами «а что показать при ошибке?»',
  },
];

export interface TimelineStep {
  step: string;
  day: string;
  actor: 'Дизайнер' | 'Агенты' | 'Дизайнер + Агенты';
  duration: string;
  title: string;
  summary: string;
  artifact: string;
  humanDecision: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: '01',
    day: 'День 1 · Утро',
    actor: 'Дизайнер',
    duration: '1 час',
    title: 'Разбор задачи и постановка рамок',
    summary: 'Уточняю бизнес-цель, ограничения данных и проверяю, какие блоки уже можно взять или отдать в общую библиотеку.',
    artifact: 'Короткий бриф с критериями успеха и списком ограничений',
    humanDecision: 'Отсечь лишние экраны до начала генерации',
  },
  {
    step: '02',
    day: 'День 1 · День',
    actor: 'Агенты',
    duration: '2 часа',
    title: 'Сборка живого прототипа и первых экранов',
    summary: 'Агенты собирают интерактивный сценарий и базовую ветку экранов, которую можно кликать в браузере.',
    artifact: 'Ссылка на рабочий прототип с реальными переходами',
    humanDecision: 'Отбор сильного UX-ритма и проверка логики',
  },
  {
    step: '03',
    day: 'День 2 · Утро',
    actor: 'Дизайнер + Агенты',
    duration: '40 минут',
    title: 'Показ команде живого сценария',
    summary: 'Продакт и разработка тестируют живую механику вместо обсуждения статичных картинок.',
    artifact: 'Зафиксированные решения по логике и крайним случаям',
    humanDecision: 'Финальное согласование направления фичи',
  },
  {
    step: '04',
    day: 'День 2 · День',
    actor: 'Агенты',
    duration: '2,5 часа',
    title: 'Детализация ×4: компоненты, состояния, тексты',
    summary: 'Агенты разворачивают краевые случаи, микрокопи и упаковывают блоки в переиспользуемые компоненты с токенами.',
    artifact: 'Модульные блоки + 6 состояний + отчёт ревью персонами',
    humanDecision: 'Контроль архитектуры компонентов для масштабирования в другие продукты',
  },
  {
    step: '05',
    day: 'День 2 · Вечер',
    actor: 'Дизайнер',
    duration: '1,5 часа',
    title: 'Арт-дирекшен, QA-аудит и передача в код',
    summary: 'Довожу типографику, иерархию, запускаю финальный аудит доступности и передаю чистый экран на компонентах.',
    artifact: 'Готовый PR / библиотека блоков без белых пятен',
    humanDecision: 'Персональная подпись качества на каждом экране',
  },
];

export const HUMAN_PILLARS = [
  {
    index: '01',
    title: 'Арт-дирекшен и вкус',
    problem: 'Агенты штампуют визуальный шум: лишние рамки, перегруженные карточки, слабая типографика.',
    role: 'Дизайнер вычищает визуальный мусор, выстраивает воздух, контраст и соответствие языку бренда.',
  },
  {
    index: '02',
    title: 'Системность компонентов',
    problem: 'Модель решает локальный экран, но не думает, как этот блок переиспользуют в соседнем продукте через месяц.',
    role: 'При детализации ×4 дизайнер проектирует гибкие блоки, которые экономят недели работы другим командам.',
  },
  {
    index: '03',
    title: 'Логика и отбор решений',
    problem: 'Агент выдаёт 10 вариантов за 15 минут — восемь из них окажутся поверхностными при реальных данных.',
    role: 'Дизайнер держит сквозную логику продукта и отвечает за то, что доходит до продакшена.',
  },
];

export const RISK_ITEMS = [
  {
    id: 'ui-errors',
    risk: 'Огрехи агентов в деталях интерфейса',
    severity: 'Высокий фокус',
    mitigation: 'Жёсткий арт-дирекшен и 8-й агент аудита перед передачей. Агент даёт скорость ×2, но финал всегда проверяет человек.',
  },
  {
    id: 'timing',
    risk: 'Цифры основаны на оценках, нужен точный хронометраж',
    severity: 'Методология',
    mitigation: 'В рамках пилота фиксируем реальное время на 3 последовательных задачах и проверяем переиспользование собранных блоков.',
  },
  {
    id: 'access',
    risk: 'Нет доступа к библиотеке компонентов в коде',
    severity: 'Инфраструктура',
    mitigation: 'Выдаём read-access к UI-киту для 1 пилотной фичи, чтобы детализация ×4 сразу превращалась в готовый переиспользуемый код.',
  },
  {
    id: 'security',
    risk: 'Безопасность данных и правила для ИИ',
    severity: 'Комплаенс',
    mitigation: 'Утверждённый список разрешённых инструментов и работа только на обезличенных данных в закрытом контуре.',
  },
];

export const PILOT_CHECKLIST = [
  {
    id: 'kit',
    title: 'Доступ к коду библиотеки компонентов',
    detail: 'Чтобы собирать блоки с детализацией ×4 сразу на токенах продукта и переиспользовать их в соседних продуктах.',
  },
  {
    id: 'feature',
    title: 'Один пилот: фича в коде вместо статичного макета',
    detail: 'Проходим полный цикл со скоростью ×2 от живого прототипа до готовых компонентов для подключения логики.',
  },
  {
    id: 'rules',
    title: 'Согласованные инструменты и честный хронометраж',
    detail: 'Фиксируем стек из 8 агентов и замеряем реальное время на 3 задачах.',
  },
];
