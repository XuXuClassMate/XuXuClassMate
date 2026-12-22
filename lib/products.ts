import type { Localized } from "@/components/i18n";
import { loc } from "@/lib/notes/shared";

export type ProductGroup =
  | "Quality Engineering"
  | "Developer Infrastructure"
  | "AI / Agent";

export const GROUP_LABEL: Record<ProductGroup, Localized> = {
  "Quality Engineering": {
    en: "Quality Engineering",
    zh: "质量工程",
    ar: "هندسة الجودة",
    fr: "Ingénierie qualité",
    ru: "Инженерия качества",
    es: "Ingeniería de calidad",
  },
  "Developer Infrastructure": {
    en: "Developer Infrastructure",
    zh: "开发者基础设施",
    ar: "البنية التحتية للمطوّرين",
    fr: "Infrastructure développeur",
    ru: "Инфраструктура разработки",
    es: "Infraestructura para desarrolladores",
  },
  "AI / Agent": {
    en: "AI / Agent",
    zh: "AI / 智能体",
    ar: "ذكاء اصطناعي / وكيل",
    fr: "IA / agent",
    ru: "ИИ / агент",
    es: "IA / agente",
  },
};

export const GROUP_COLOR: Record<ProductGroup, string> = {
  "Quality Engineering": "var(--c-blue)",
  "Developer Infrastructure": "var(--c-teal)",
  "AI / Agent": "var(--c-purple)",
};

/** Section ids on the products page. */
export const GROUP_ID: Record<ProductGroup, string> = {
  "Quality Engineering": "quality",
  "Developer Infrastructure": "infrastructure",
  "AI / Agent": "agents",
};

export type Product = {
  slug: string;
  name: Localized;
  group: ProductGroup;
  /** Last day the page's content changed; goes into the sitemap. */
  updated: string;
  /** Search result title and description, where the name or summary alone says too little or runs too long. */
  seo: { title: string; description?: string };
  tagline: Localized;
  summary: Localized;
  specs: { label: Localized; value: Localized }[];
  cta: { label: Localized; note: Localized; href: string };
  live?: { label: Localized; href: string };
  /** Public source repository. */
  repo?: string;
};

const RUNTIME: Localized = {
  en: "Runtime",
  zh: "运行时",
  ar: "بيئة التشغيل",
  fr: "Runtime",
  ru: "Среда выполнения",
  es: "Runtime",
};

export const PRODUCTS: Product[] = [
  {
    slug: "relay",
    name: {
      en: "relay",
      zh: "relay",
      ar: "relay",
      fr: "relay",
      ru: "relay",
      es: "relay",
    },
    group: "AI / Agent",
    updated: "2026-12-22",
    seo: {
      title: "relay: a multi-agent dev and test workflow",
      description: "A model-agnostic multi-agent workflow for development and testing: a supervisor dispatches, specialists each own one write channel, a scoring gate checks it.",
    },
    tagline: {
      en: "One engineer, a team of AI assistants, one enforced workflow.",
      zh: "一个人，一队 AI 助手，一套强制执行的流程。",
      ar: "مهندس واحد، فريق من مساعدي الذكاء الاصطناعي، وسير عمل مُلزَم.",
      fr: "Un ingénieur, une équipe d'assistants IA, un workflow imposé.",
      ru: "Один инженер, команда ИИ-ассистентов, один обязательный процесс.",
      es: "Un ingeniero, un equipo de asistentes de IA, un flujo obligatorio.",
    },
    summary: {
      en: "A model-agnostic multi-agent workflow for the whole dev and test lifecycle: a supervisor dispatches, specialists each own one write channel, and parallel helpers scale out — with a scoring gate that checks the flow was actually followed and re-runs until it passes.",
      zh: "一套模型无关的多智能体开发与测试全流程：主管派单、专员各管一个写出口、临时助手按需并行——并用打分门禁核验流程是否被真正遵循，不达标就重跑。",
      ar: "سير عمل متعدد الوكلاء ومستقل عن النموذج يغطي دورة التطوير والاختبار كاملة: مشرف يوزّع المهام، ومتخصّصون يملك كلٌّ منهم قناة كتابة واحدة، ومساعدون متوازون للتوسّع — مع بوابة تقييم تتحقّق من اتّباع المسار وتعيد التشغيل حتى النجاح.",
      fr: "Un workflow multi-agents indépendant du modèle pour tout le cycle dev et test : un superviseur répartit, chaque spécialiste possède un seul canal d'écriture et des renforts parallèles montent en charge — avec une porte de notation qui vérifie que le flux a bien été suivi et relance jusqu'à réussite.",
      ru: "Модель-независимый мультиагентный процесс для всего цикла разработки и тестирования: супервизор распределяет задачи, у каждого специалиста один канал записи, параллельные помощники масштабируются — со шлюзом оценки, который проверяет соблюдение процесса и перезапускает до прохождения.",
      es: "Un flujo multiagente independiente del modelo para todo el ciclo de desarrollo y pruebas: un supervisor reparte, cada especialista posee un único canal de escritura y los ayudantes paralelos escalan — con una puerta de puntuación que verifica que se siguió el flujo y repite hasta aprobar.",
    },
    specs: [
      {
        label: { en: "Runtime", zh: "运行时", ar: "بيئة التشغيل", fr: "Runtime", ru: "Среда", es: "Runtime" },
        value: {
          en: "MCP · CLI · Docker",
          zh: "MCP · CLI · Docker",
          ar: "MCP · CLI · Docker",
          fr: "MCP · CLI · Docker",
          ru: "MCP · CLI · Docker",
          es: "MCP · CLI · Docker",
        },
      },
      {
        label: { en: "Skills", zh: "技能", ar: "المهارات", fr: "Skills", ru: "Навыки", es: "Skills" },
        value: {
          en: "24 · Markdown",
          zh: "24 个 · Markdown",
          ar: "24 · Markdown",
          fr: "24 · Markdown",
          ru: "24 · Markdown",
          es: "24 · Markdown",
        },
      },
      {
        label: {
          en: "Pass score",
          zh: "通过线",
          ar: "درجة النجاح",
          fr: "Score de passage",
          ru: "Порог",
          es: "Umbral",
        },
        value: {
          en: "80, configurable",
          zh: "80，可配置",
          ar: "80، قابل للضبط",
          fr: "80, configurable",
          ru: "80, настраивается",
          es: "80, configurable",
        },
      },
      {
        label: {
          en: "Works with",
          zh: "兼容",
          ar: "يعمل مع",
          fr: "Compatible",
          ru: "Работает с",
          es: "Compatible con",
        },
        value: {
          en: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
          zh: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
          ar: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
          fr: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
          ru: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
          es: "Claude Code · GPT · Gemini · Cursor · Muse · DeepSeek",
        },
      },
    ],
    repo: "https://github.com/InnoNestX/Relay",
    cta: {
      label: {
        en: "Install relay — all methods",
        zh: "安装 relay — 所有方式",
        ar: "ثبّت relay — كل الطرق",
        fr: "Installer relay — toutes les méthodes",
        ru: "Установить relay — все способы",
        es: "Instalar relay — todos los métodos",
      },
      note: {
        en: "Jump straight to Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker. MIT · source & docs linked there.",
        zh: "一键直达 Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker 各安装方式。MIT · 源码与文档都在那里。",
        ar: "انتقل مباشرة إلى Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker. MIT · المصدر والتوثيق هناك.",
        fr: "Accédez directement à Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker. MIT · source et docs liées.",
        ru: "Сразу к Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker. MIT · исходники и доки там.",
        es: "Ve directo a Claude Code · Cursor · ChatGPT · Gemini · Grok · ClawHub · Docker. MIT · código y docs ahí.",
      },
      href: "https://innonestx.github.io/Relay/#install",
    },
  },
  {
    slug: "testcase-generator",
    name: {
      en: "AI Test Case Generator",
      zh: "AI 测试用例生成器",
      ar: "مولّد حالات الاختبار بالذكاء الاصطناعي",
      fr: "Générateur de cas de test IA",
      ru: "ИИ-генератор тест-кейсов",
      es: "Generador de casos de prueba con IA",
    },
    group: "Quality Engineering",
    updated: "2026-12-22",
    seo: { title: "AI Test Case Generator from requirements" },
    tagline: {
      en: "Requirements in. Reviewable test cases out.",
      zh: "输入需求，产出可评审的测试用例。",
      ar: "متطلبات تدخل، وحالات اختبار قابلة للمراجعة تخرج.",
      fr: "Des exigences en entrée. Des cas de test relisables en sortie.",
      ru: "На входе требования. На выходе проверяемые тест-кейсы.",
      es: "Entran requisitos. Salen casos de prueba revisables.",
    },
    summary: { en: "Turn a PRD, a screenshot or a screen recording into structured test cases with steps, expected results and priorities. Three AI reviewers score the set and send it back until it is good enough for you to read.", zh: "把需求文档、截图或录屏变成结构化测试用例，含步骤、预期结果与优先级。三个 AI 评审角色会打分并退回修改，直到值得你花时间看。", ar: "حوّل وثيقة متطلبات أو لقطة أو تسجيل شاشة إلى حالات اختبار منظّمة بخطوات ونتائج متوقعة وأولويات. ويقيّمها ثلاثة مراجعين بالذكاء الاصطناعي ويعيدونها حتى تستحق قراءتك.", fr: "Transformez un cahier des charges, une capture ou un enregistrement d'écran en cas de test structurés, avec étapes, résultats attendus et priorités. Trois relecteurs IA notent l'ensemble et le renvoient jusqu'à ce qu'il mérite votre lecture.", ru: "Превратите требования, скриншот или запись экрана в структурированные тест-кейсы с шагами, ожидаемыми результатами и приоритетами. Три ИИ-рецензента оценивают набор и возвращают на доработку, пока его не стоит читать вам.", es: "Convierte un PRD, una captura o una grabación de pantalla en casos de prueba estructurados, con pasos, resultados esperados y prioridades. Tres revisores de IA puntúan el conjunto y lo devuelven hasta que merezca tu lectura." },
    specs: [
      { label: loc("Input", "输入", "الإدخال", "Entrée", "Ввод", "Entrada"), value: loc("PDF · Word · text · image · video", "PDF · Word · 文本 · 图片 · 视频", "PDF · Word · نص · صورة · فيديو", "PDF · Word · texte · image · vidéo", "PDF · Word · текст · изображение · видео", "PDF · Word · texto · imagen · vídeo") },
      { label: loc("Output", "输出", "الإخراج", "Sortie", "Вывод", "Salida"), value: loc("Excel · Markdown · XMind", "Excel · Markdown · XMind", "Excel · Markdown · XMind", "Excel · Markdown · XMind", "Excel · Markdown · XMind", "Excel · Markdown · XMind") },
      { label: loc("Review", "评审", "المراجعة", "Revue", "Проверка", "Revisión"), value: loc("3 AI roles, 90/100 by default", "3 个 AI 角色，默认 90/100", "3 أدوار ذكاء اصطناعي، 90/100 افتراضياً", "3 rôles IA, 90/100 par défaut", "3 ИИ-роли, 90/100 по умолчанию", "3 roles de IA, 90/100 por defecto") },
      { label: loc("Rounds", "评审轮数", "الجولات", "Tours", "Раунды", "Rondas"), value: loc("Up to 5, configurable", "最多 5 轮，可配置", "حتى 5، قابلة للضبط", "Jusqu'à 5, réglable", "До 5, настраивается", "Hasta 5, configurable") },
      { label: loc("Languages", "用例语言", "اللغات", "Langues", "Языки", "Idiomas"), value: loc("English · Chinese", "英文 · 中文", "الإنجليزية · الصينية", "Anglais · chinois", "Английский · китайский", "Inglés · chino") },
      { label: loc("Runs as", "运行形态", "يعمل كـ", "S'exécute comme", "Запускается как", "Se ejecuta como"), value: loc("Docker · npm · OpenClaw plugin", "Docker · npm · OpenClaw 插件", "Docker · npm · إضافة OpenClaw", "Docker · npm · plugin OpenClaw", "Docker · npm · плагин OpenClaw", "Docker · npm · plugin de OpenClaw") },
    ],
    repo: "https://github.com/InnoNestX/testcase-generator",
    cta: {
      label: {
        en: "Try the generator",
        zh: "试用生成器",
        ar: "جرّب المولّد",
        fr: "Essayer le générateur",
        ru: "Попробовать генератор",
        es: "Probar el generador",
      },
      note: { en: "Free to run. You bring the model API key.", zh: "免费运行，自备模型 API key。", ar: "مجاني التشغيل، وتأتي أنت بمفتاح النموذج.", fr: "Gratuit à exécuter, avec votre propre clé de modèle.", ru: "Запуск бесплатный, нужен ваш ключ модели.", es: "Gratis; tú pones la clave del modelo." },
      href: "https://hub.docker.com/r/xuxuclassmate/testcase-generator",
    },
  },
  {
    slug: "docker-suite",
    name: {
      en: "Test DB Docker Suite",
      zh: "测试数据库 Docker 套件",
      ar: "حزمة Docker لقواعد بيانات الاختبار",
      fr: "Suite Docker de bases de test",
      ru: "Docker-набор тестовых БД",
      es: "Suite Docker de bases de prueba",
    },
    group: "Developer Infrastructure",
    updated: "2026-12-22",
    seo: { title: "Docker test databases: Dameng, Kingbase, TiDB" },
    tagline: {
      en: "Test databases, one pull away.",
      zh: "测试数据库，一键拉取即用。",
      ar: "قواعد بيانات اختبار على بُعد سحبة واحدة.",
      fr: "Des bases de test à un pull.",
      ru: "Тестовые базы данных в один pull.",
      es: "Bases de datos de prueba a un pull.",
    },
    summary: { en: "Ready-to-run images for the databases teams actually test against: Dameng, HighGo, Kingbase and TiDB. Pull one, log in with the default account, and throw it away when the run is over.", zh: "为团队真正要测的数据库准备的开箱即用镜像：达梦、瀚高、人大金仓与 TiDB。拉下来用默认账号登录，测完就扔。", ar: "صور جاهزة للتشغيل لقواعد البيانات التي تختبر عليها الفرق فعلاً: Dameng وHighGo وKingbase وTiDB. اسحب واحدة وسجّل الدخول بالحساب الافتراضي ثم تخلّص منها عند انتهاء التشغيل.", fr: "Des images prêtes à l'emploi pour les bases que les équipes testent vraiment : Dameng, HighGo, Kingbase et TiDB. Récupérez-en une, connectez-vous avec le compte par défaut, jetez-la à la fin du run.", ru: "Готовые образы баз, на которых команды действительно тестируют: Dameng, HighGo, Kingbase и TiDB. Скачайте, войдите под учётной записью по умолчанию и выбросьте после прогона.", es: "Imágenes listas para usar de las bases con las que los equipos prueban de verdad: Dameng, HighGo, Kingbase y TiDB. Descarga una, entra con la cuenta por defecto y tírala al acabar." },
    specs: [
      { label: loc("Databases", "数据库", "قواعد البيانات", "Bases de données", "Базы данных", "Bases de datos"), value: loc("Dameng · HighGo · Kingbase · TiDB", "达梦 · 瀚高 · 人大金仓 · TiDB", "Dameng · HighGo · Kingbase · TiDB", "Dameng · HighGo · Kingbase · TiDB", "Dameng · HighGo · Kingbase · TiDB", "Dameng · HighGo · Kingbase · TiDB") },
      { label: loc("Ports", "端口", "المنافذ", "Ports", "Порты", "Puertos"), value: loc("5236 · 5866 · 54321 · 4000", "5236 · 5866 · 54321 · 4000", "5236 · 5866 · 54321 · 4000", "5236 · 5866 · 54321 · 4000", "5236 · 5866 · 54321 · 4000", "5236 · 5866 · 54321 · 4000") },
      { label: loc("Download size", "下载大小", "حجم التنزيل", "Taille à télécharger", "Размер загрузки", "Tamaño de descarga"), value: loc("71–412 MB each", "每个 71–412 MB", "71–412 م.ب لكل صورة", "71 à 412 Mo chacune", "71–412 МБ каждый", "71–412 MB cada una") },
      { label: loc("Architecture", "架构", "المعمارية", "Architecture", "Архитектура", "Arquitectura"), value: loc("amd64", "amd64", "amd64", "amd64", "amd64", "amd64") },
      { label: loc("Lifecycle", "生命周期", "دورة الحياة", "Cycle de vie", "Жизненный цикл", "Ciclo de vida"), value: loc("Gone on stop with --rm", "加 --rm，停止即清空", "تزول عند الإيقاف مع --rm", "Supprimée à l'arrêt avec --rm", "С --rm исчезает при остановке", "Con --rm, desaparece al parar") },
      { label: loc("Registry", "镜像仓库", "السجلّ", "Registre", "Реестр", "Registro"), value: loc("Docker Hub", "Docker Hub", "Docker Hub", "Docker Hub", "Docker Hub", "Docker Hub") },
    ],
    cta: {
      label: {
        en: "Pull from Docker Hub",
        zh: "从 Docker Hub 拉取",
        ar: "اسحب من Docker Hub",
        fr: "Récupérer depuis Docker Hub",
        ru: "Загрузить из Docker Hub",
        es: "Descargar de Docker Hub",
      },
      note: {
        en: "Public images, versioned tags.",
        zh: "公开镜像，带版本标签。",
        ar: "صور علنية بوسوم إصدارات.",
        fr: "Images publiques, tags versionnés.",
        ru: "Публичные образы, версионированные теги.",
        es: "Imágenes públicas, tags versionados.",
      },
      href: "https://hub.docker.com/u/xuxuclassmate",
    },
  },
  {
    slug: "docker-hub-api-gateway",
    name: {
      en: "Open Stats Gateway",
      zh: "Open Stats Gateway",
      ar: "Open Stats Gateway",
      fr: "Open Stats Gateway",
      ru: "Open Stats Gateway",
      es: "Open Stats Gateway",
    },
    group: "Developer Infrastructure",
    updated: "2026-12-22",
    seo: { title: "Open Stats Gateway: Docker Hub stats API" },
    tagline: { en: "Docker Hub stats as an open API, with cards and badges.", zh: "把 Docker Hub 统计做成开放 API，附带卡片和徽章。", ar: "إحصاءات Docker Hub كواجهة مفتوحة، مع بطاقات وشارات.", fr: "Les stats Docker Hub en API ouverte, avec cartes et badges.", ru: "Статистика Docker Hub как открытый API, с карточками и бейджами.", es: "Las estadísticas de Docker Hub como API abierta, con tarjetas e insignias." },
    summary: { en: "An open API over Docker Hub's public numbers: pulls, stars, tags, daily history and comparisons, with SVG cards and badges for a README. It also gathers the ClawHub and GitHub figures shown on this site.", zh: "一个面向 Docker Hub 公开数据的开放 API：拉取量、星标、标签、每日历史与账号对比，还有能直接放进 README 的 SVG 卡片和徽章。本站展示的 ClawHub 与 GitHub 数据也由它汇总。", ar: "واجهة مفتوحة لأرقام Docker Hub العامة: السحب والنجوم والوسوم والتاريخ اليومي والمقارنات، مع بطاقات SVG وشارات لملف README. وتجمع أيضاً أرقام ClawHub وGitHub المعروضة في هذا الموقع.", fr: "Une API ouverte sur les chiffres publics de Docker Hub : pulls, étoiles, tags, historique quotidien et comparaisons, avec cartes SVG et badges pour un README. Elle rassemble aussi les chiffres ClawHub et GitHub affichés sur ce site.", ru: "Открытый API к публичным данным Docker Hub: загрузки, звёзды, теги, ежедневная история и сравнения, а также SVG-карточки и бейджи для README. Он же собирает показанные на этом сайте цифры ClawHub и GitHub.", es: "Una API abierta sobre las cifras públicas de Docker Hub: pulls, estrellas, etiquetas, historial diario y comparaciones, con tarjetas SVG e insignias para un README. También reúne las cifras de ClawHub y GitHub que ves en este sitio." },
    specs: [
      { label: loc("Interface", "接口形态", "الواجهة", "Interface", "Интерфейс", "Interfaz"), value: loc("REST · SVG · Shields", "REST · SVG · Shields", "REST · SVG · Shields", "REST · SVG · Shields", "REST · SVG · Shields", "REST · SVG · Shields") },
      { label: loc("Endpoints", "接口数", "نقاط النهاية", "Points d'accès", "Эндпоинты", "Endpoints"), value: loc("21, described in OpenAPI", "21 个，均有 OpenAPI 说明", "21، موصوفة في OpenAPI", "21, décrits en OpenAPI", "21, описаны в OpenAPI", "21, descritos en OpenAPI") },
      { label: loc("Cache", "缓存", "التخزين المؤقت", "Cache", "Кэш", "Caché"), value: loc("2 minutes", "2 分钟", "دقيقتان", "2 minutes", "2 минуты", "2 minutos") },
      { label: loc("Rate limit", "限流", "حدّ المعدّل", "Limite", "Лимит", "Límite"), value: loc("100 an hour per address", "每个 IP 每小时 100 次", "100 في الساعة لكل عنوان", "100 par heure et par adresse", "100 в час на адрес", "100 por hora y dirección") },
      { label: loc("Runs on", "可部署到", "يعمل على", "Tourne sur", "Работает на", "Funciona en"), value: loc("Vercel · Cloudflare Workers", "Vercel · Cloudflare Workers", "Vercel · Cloudflare Workers", "Vercel · Cloudflare Workers", "Vercel · Cloudflare Workers", "Vercel · Cloudflare Workers") },
      { label: loc("Licence", "许可协议", "الرخصة", "Licence", "Лицензия", "Licencia"), value: loc("MIT", "MIT", "MIT", "MIT", "MIT", "MIT") },
    ],
    repo: "https://github.com/InnoNestX/open-stats-gateway",
    cta: {
      label: {
        en: "Read the API",
        zh: "查看 API",
        ar: "اقرأ الواجهة",
        fr: "Lire l'API",
        ru: "Открыть API",
        es: "Ver la API",
      },
      note: {
        en: "Open endpoints, no key for public stats.",
        zh: "开放端点，公开统计无需密钥。",
        ar: "نقاط نهاية مفتوحة، بلا مفتاح للإحصاءات العلنية.",
        fr: "Points d'accès ouverts, pas de clé pour les stats publiques.",
        ru: "Открытые эндпоинты, без ключа для публичной статистики.",
        es: "Endpoints abiertos, sin clave para estadísticas públicas.",
      },
      href: "https://github.com/InnoNestX/open-stats-gateway",
    },
    live: {
      label: loc("Open the console", "打开控制台", "افتح وحدة التحكم", "Ouvrir la console", "Открыть консоль", "Abrir la consola"),
      href: "https://docker-hub-pull-counter.vercel.app",
    },
  },
  {
    slug: "globalpulse",
    name: {
      en: "GlobalPulse",
      zh: "GlobalPulse",
      ar: "GlobalPulse",
      fr: "GlobalPulse",
      ru: "GlobalPulse",
      es: "GlobalPulse",
    },
    group: "AI / Agent",
    updated: "2026-12-22",
    seo: { title: "GlobalPulse: market briefing agent on Cloudflare" },
    tagline: {
      en: "Scheduled market briefings, on the edge.",
      zh: "定时市场简报，运行在边缘。",
      ar: "إحاطات سوق مجدولة، على الحافة.",
      fr: "Briefings de marché planifiés, sur le edge.",
      ru: "Запланированные рыночные брифинги на краю сети.",
      es: "Briefings de mercado programados, en el edge.",
    },
    summary: { en: "A self-hosted agent that gathers market data and news on a schedule, writes a short briefing, says what changed since the last one, and sends it to the chat or inbox you already use. It runs on your own Cloudflare account.", zh: "一个自托管智能体：按计划采集行情与新闻，写成简报，指出和上一份相比哪里变了，再发到你常用的聊天工具或邮箱。运行在你自己的 Cloudflare 账号上。", ar: "وكيل مستضاف ذاتياً يجمع بيانات السوق والأخبار وفق جدول، ويكتب موجزاً قصيراً، ويبيّن ما تغيّر منذ الأخير، ويرسله إلى المحادثة أو البريد الذي تستخدمه. يعمل على حسابك في Cloudflare.", fr: "Un agent auto-hébergé qui collecte données de marché et actualités à heures fixes, rédige un court briefing, dit ce qui a changé depuis le dernier et l'envoie dans le chat ou la boîte mail que vous utilisez déjà. Il tourne sur votre compte Cloudflare.", ru: "Самостоятельно размещаемый агент: по расписанию собирает рыночные данные и новости, пишет короткую сводку, отмечает изменения с прошлой и отправляет в привычный чат или почту. Работает в вашем аккаунте Cloudflare.", es: "Un agente autoalojado que reúne datos de mercado y noticias según un horario, escribe un informe breve, dice qué cambió desde el anterior y lo envía al chat o correo que ya usas. Corre en tu propia cuenta de Cloudflare." },
    specs: [
      { label: loc("Runs on", "运行在", "يعمل على", "Tourne sur", "Работает на", "Funciona en"), value: loc("Cloudflare Workers + KV", "Cloudflare Workers + KV", "Cloudflare Workers + KV", "Cloudflare Workers + KV", "Cloudflare Workers + KV", "Cloudflare Workers + KV") },
      { label: loc("Markets", "市场", "الأسواق", "Marchés", "Рынки", "Mercados"), value: loc("US stocks · A-shares · crypto", "美股 · A 股 · 加密货币", "أسهم أمريكية · أسهم A · عملات مشفّرة", "Actions US · actions A · crypto", "Акции США · A-акции · крипто", "EE. UU. · acciones A · cripto") },
      { label: loc("Schedules", "计划数", "الجداول", "Plannings", "Расписания", "Programaciones"), value: loc("Up to 20, own time zones", "最多 20 个，时区各自独立", "حتى 20، بمناطق زمنية مستقلة", "Jusqu'à 20, fuseaux propres", "До 20, со своими поясами", "Hasta 20, con zona horaria propia") },
      { label: loc("Channels", "推送渠道", "القنوات", "Canaux", "Каналы", "Canales"), value: loc("Feishu · WeChat · Telegram · email · Discord · Slack", "飞书 · 微信 · Telegram · 邮件 · Discord · Slack", "Feishu · WeChat · Telegram · البريد · Discord · Slack", "Feishu · WeChat · Telegram · e-mail · Discord · Slack", "Feishu · WeChat · Telegram · почта · Discord · Slack", "Feishu · WeChat · Telegram · correo · Discord · Slack") },
      { label: loc("Analysis", "分析", "التحليل", "Analyse", "Анализ", "Análisis"), value: loc("Gemini → Workers AI → rules", "Gemini → Workers AI → 规则", "Gemini → Workers AI → قواعد", "Gemini → Workers AI → règles", "Gemini → Workers AI → правила", "Gemini → Workers AI → reglas") },
      { label: loc("Licence", "许可协议", "الرخصة", "Licence", "Лицензия", "Licencia"), value: loc("MIT", "MIT", "MIT", "MIT", "MIT", "MIT") },
    ],
    repo: "https://github.com/InnoNestX/GlobalPulse",
    cta: {
      label: {
        en: "See the project",
        zh: "查看项目",
        ar: "شاهد المشروع",
        fr: "Voir le projet",
        ru: "Открыть проект",
        es: "Ver el proyecto",
      },
      note: {
        en: "Self-hosted; bring your own keys.",
        zh: "自托管；自带密钥。",
        ar: "ذاتي الاستضافة؛ أحضِر مفاتيحك.",
        fr: "Auto-hébergé ; apportez vos propres clés.",
        ru: "Самохостинг; свои ключи.",
        es: "Autoalojado; trae tus propias claves.",
      },
      href: "https://pulse.xuxuclassmate.com/",
    },
  },
  {
    slug: "lyra-portal",
    name: {
      en: "Lyra Quality Portal",
      zh: "Lyra 质量门户",
      ar: "بوابة الجودة Lyra",
      fr: "Portail qualité Lyra",
      ru: "Портал качества Lyra",
      es: "Portal de calidad Lyra",
    },
    group: "Quality Engineering",
    updated: "2026-12-22",
    seo: {
      title: "Lyra QA report portal: Playwright & JMeter demo",
      description: "Public demo of a QA report portal: real Playwright reports, native JMeter load-test dashboards and Lighthouse results. One-click sign-in, no signup.",
    },
    tagline: {
      en: "A QA report portal you can actually open.",
      zh: "一个真的能点进去的 QA 报告门户。",
      ar: "بوابة تقارير جودة يمكنك فتحها فعلاً.",
      fr: "Un portail de rapports QA que l'on peut vraiment ouvrir.",
      ru: "Портал QA-отчётов, который действительно можно открыть.",
      es: "Un portal de informes de QA que de verdad puedes abrir.",
    },
    // Keep this honest. The portal is a demo. Real: the inspection, i18n and API
    // reports (Lookout output, replayed on a schedule), the JMeter rounds (a local
    // build with simulated shop, payment and wallet services) and the Lighthouse
    // results. Everything else is seeded sample data. Claim real reports, never a cadence.
    summary: {
      en: "A public demo of a QA report portal. Sign in with one click and open real Playwright reports, native JMeter load-test dashboards and Lighthouse results, alongside sample data for a shop and wallet.",
      zh: "一个公开的 QA 报告门户演示。一键登录，即可查看真实的 Playwright 报告、JMeter 原生压测报告与 Lighthouse 实测结果，其余页面以一套店铺与钱包的示例数据填充。",
      ar: "عرض عام لبوابة تقارير جودة. سجّل الدخول بنقرة واحدة وافتح تقارير Playwright حقيقية ولوحات JMeter الأصلية لاختبار الحمل ونتائج Lighthouse، إلى جانب بيانات نموذجية لمتجر ومحفظة.",
      fr: "Une démo publique d'un portail de rapports QA. Connectez-vous en un clic et ouvrez de vrais rapports Playwright, les tableaux de bord JMeter natifs des tests de charge et des résultats Lighthouse, à côté de données d'exemple pour une boutique et un portefeuille.",
      ru: "Публичное демо портала QA-отчётов. Войдите в один клик и откройте реальные отчёты Playwright, родные дашборды JMeter с нагрузочных тестов и результаты Lighthouse — рядом с демонстрационными данными магазина и кошелька.",
      es: "Una demo pública de un portal de informes de QA. Entra con un clic y abre informes reales de Playwright, los paneles nativos de JMeter de las pruebas de carga y resultados de Lighthouse, junto a datos de ejemplo de una tienda y un monedero.",
    },
    specs: [
      {
        label: RUNTIME,
        value: {
          en: "Cloudflare Pages + Functions",
          zh: "Cloudflare Pages + Functions",
          ar: "Cloudflare Pages + Functions",
          fr: "Cloudflare Pages + Functions",
          ru: "Cloudflare Pages + Functions",
          es: "Cloudflare Pages + Functions",
        },
      },
      {
        label: { en: "Engines", zh: "引擎", ar: "المحرّكات", fr: "Moteurs", ru: "Движки", es: "Motores" },
        value: { en: "Playwright · JMeter · Lighthouse", zh: "Playwright · JMeter · Lighthouse", ar: "Playwright · JMeter · Lighthouse", fr: "Playwright · JMeter · Lighthouse", ru: "Playwright · JMeter · Lighthouse", es: "Playwright · JMeter · Lighthouse" },
      },
      {
        label: { en: "Lookout suites", zh: "Lookout 套件", ar: "مجموعات Lookout", fr: "Suites Lookout", ru: "Наборы Lookout", es: "Suites de Lookout" },
        value: {
          en: "Inspection · i18n · API",
          zh: "巡检 · i18n · API",
          ar: "الفحص · التعريب · API",
          fr: "Inspection · i18n · API",
          ru: "Инспекция · i18n · API",
          es: "Inspección · i18n · API",
        },
      },
      {
        label: { en: "Run storage", zh: "跑测存储", ar: "تخزين التشغيلات", fr: "Stockage des runs", ru: "Хранение прогонов", es: "Almacén de ejecuciones" },
        value: {
          en: "R2, 14-day retention",
          zh: "R2，保留 14 天",
          ar: "R2، استبقاء 14 يوماً",
          fr: "R2, rétention de 14 jours",
          ru: "R2, хранение 14 дней",
          es: "R2, retención de 14 días",
        },
      },
      {
        label: {
          en: "Load-test scenes",
          zh: "压测场景",
          ar: "سيناريوهات الحمل",
          fr: "Scénarios de charge",
          ru: "Сценарии нагрузки",
          es: "Escenarios de carga",
        },
        value: {
          en: "5 journeys, 300+ interfaces",
          zh: "5 条业务链路，300+ 接口",
          ar: "5 مسارات، أكثر من 300 واجهة",
          fr: "5 parcours, plus de 300 interfaces",
          ru: "5 сценариев, 300+ интерфейсов",
          es: "5 recorridos, más de 300 interfaces",
        },
      },
      {
        label: {
          en: "Load target",
          zh: "压测目标",
          ar: "هدف الحمل",
          fr: "Objectif de charge",
          ru: "Цель нагрузки",
          es: "Objetivo de carga",
        },
        value: {
          en: "100 TPS on a local build",
          zh: "本地构建上 100 TPS",
          ar: "100 TPS على بناء محلي",
          fr: "100 TPS sur un build local",
          ru: "100 TPS на локальной сборке",
          es: "100 TPS en una compilación local",
        },
      },
    ],
    repo: "https://github.com/InnoNestX/lookout",
    cta: {
      label: {
        en: "Open the live portal",
        zh: "打开在线门户",
        ar: "افتح البوابة المباشرة",
        fr: "Ouvrir le portail en direct",
        ru: "Открыть живой портал",
        es: "Abrir el portal en vivo",
      },
      note: {
        en: "Public demo — click “Use demo account”, no signup.",
        zh: "公开 demo——点「Use demo account」即可进入，无需注册。",
        ar: "عرض عام — انقر «Use demo account»، دون تسجيل.",
        fr: "Démo publique — cliquez sur « Use demo account », sans inscription.",
        ru: "Публичное демо — нажмите «Use demo account», без регистрации.",
        es: "Demo pública — haz clic en «Use demo account», sin registro.",
      },
      href: "https://demo.xuxuclassmate.com",
    },
    live: {
      label: {
        en: "Live demo",
        zh: "在线 demo",
        ar: "عرض مباشر",
        fr: "Démo en direct",
        ru: "Живое демо",
        es: "Demo en vivo",
      },
      href: "https://demo.xuxuclassmate.com",
    },
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const GROUPS: ProductGroup[] = [
  "Quality Engineering",
  "Developer Infrastructure",
  "AI / Agent",
];
