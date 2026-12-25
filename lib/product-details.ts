import { loc, type Localized } from "@/lib/notes/shared";
import type { Visual } from "@/components/feature-visual";

/**
 * The long half of each product page: chapters, the commands to get going, and
 * the questions people ask before they try it. Facts come from the project's own
 * README, Docker Hub page or code; check there before changing a number.
 */
export type ProductDetails = {
  features: { title: Localized; body: Localized; visual: Visual }[];
  start: { intro: Localized; steps: { title: Localized; code: string; label: string }[] };
  faq: { q: Localized; a: Localized }[];
  /** The engineering note that goes deeper on the same subject. */
  note: string;
};

export const PRODUCT_DETAILS: Record<string, ProductDetails> = {
  relay: {
    features: [
      {
        title: loc("Dispatch, not improvise", "派单，而非即兴", "توزيعٌ لا ارتجال", "Répartir, pas improviser", "Распределять, а не импровизировать", "Repartir, no improvisar"),
        body: loc(
          "A supervisor splits the request and hands out each piece with your original words attached. It never does the work itself. Every outside channel has exactly one owner: chat, defects, documents, code. Two assistants never write to the same place, and when something goes wrong you can see whose step it was.",
          "主管把需求拆开，逐项派给合适的助手，并附上你的原话；它自己从不动手执行。聊天、缺陷、文档、代码，每个对外出口都只有一个负责人。这样不会有两个助手写同一个地方，出了问题也能立刻看出是哪一步。",
          "يقسّم المشرف الطلب ويسلّم كل جزء مرفقاً بكلماتك الأصلية، ولا ينفّذ العمل بنفسه أبداً. لكل قناة خارجية مالك واحد فقط: المحادثة والعيوب والمستندات والشيفرة. فلا يكتب مساعدان في المكان نفسه، وإذا حدث خطأ عرفت في أي خطوة وقع.",
          "Un superviseur découpe la demande et confie chaque partie avec vos mots d'origine. Il n'exécute jamais rien lui-même. Chaque canal externe a un seul responsable : chat, anomalies, documents, code. Deux assistants n'écrivent jamais au même endroit et, en cas de problème, vous voyez à quelle étape il est survenu.",
          "Супервайзер делит запрос и раздаёт части вместе с вашими исходными словами. Сам он ничего не выполняет. У каждого внешнего канала ровно один владелец: чат, дефекты, документы, код. Два ассистента никогда не пишут в одно место, а при сбое видно, на чьём шаге он произошёл.",
          "Un supervisor divide la petición y entrega cada parte con tus palabras originales. Nunca ejecuta nada por sí mismo. Cada canal externo tiene un único responsable: chat, defectos, documentos y código. Dos asistentes nunca escriben en el mismo sitio y, si algo falla, se ve en qué paso fue.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "supervisor", label: loc("Splits and dispatches", "拆分并派单", "يقسّم ويوزّع", "Découpe et répartit", "Делит и распределяет", "Divide y reparte") },
            { tag: "notifier", label: loc("Chat messages", "聊天消息", "رسائل المحادثة", "Messages du chat", "Сообщения в чате", "Mensajes del chat") },
            { tag: "defects", label: loc("Defect tracker", "缺陷系统", "نظام العيوب", "Suivi des anomalies", "Трекер дефектов", "Gestor de defectos") },
            { tag: "docs", label: loc("Knowledge base", "知识库", "قاعدة المعرفة", "Base de connaissances", "База знаний", "Base de conocimiento") },
            { tag: "coder", label: loc("Code and deploys", "代码与部署", "الشيفرة والنشر", "Code et déploiements", "Код и деплой", "Código y despliegues") },
          ],
        },
      },
      {
        title: loc("A gate that enforces the flow", "强制流程的打分门禁", "بوّابة تفرض سير العمل", "Une porte qui impose le flux", "Гейт, который держит процесс", "Una puerta que impone el flujo"),
        body: loc(
          "The gate asks two questions, in this order. Did every key step happen, in sequence? If one is missing, the flow restarts there before any score is given. How well did it go? The run is scored out of 100 on seven dimensions, with one line of evidence each. Below the pass mark, Relay lists the lost points and re-runs the weak steps, or hands the decision back to you.",
          "门禁按顺序问两个问题。第一，关键步骤是否都做了、顺序对不对？缺了哪一步，就先从那一步补起，不打分。第二，做得好不好？按七个维度打满分 100 的分数，每项写一行依据。不到通过线，Relay 会列出扣分项、重跑薄弱环节，或者交回给你决定。",
          "تطرح البوّابة سؤالين بهذا الترتيب. هل تمّت كل الخطوات الأساسية بالتسلسل؟ إن نقصت خطوة أُعيد السير منها قبل منح أي درجة. وكيف كان الأداء؟ يُقيَّم التشغيل من 100 على سبعة أبعاد مع سطر دليل لكل منها. ودون حدّ النجاح يسرد Relay النقاط المفقودة ويعيد الخطوات الضعيفة أو يعيد القرار إليك.",
          "La porte pose deux questions, dans cet ordre. Chaque étape clé a-t-elle eu lieu, dans le bon ordre ? S'il en manque une, le flux reprend là avant toute note. Le travail est-il bon ? Le run est noté sur 100 selon sept dimensions, avec une ligne de preuve pour chacune. Sous le seuil, Relay liste les points perdus et relance les étapes faibles, ou vous rend la décision.",
          "Гейт задаёт два вопроса, именно в этом порядке. Все ли ключевые шаги выполнены по очереди? Если шага не хватает, процесс возвращается к нему до выставления оценки. Насколько хорошо? Прогон оценивается из 100 по семи измерениям, с одной строкой доказательств на каждое. Ниже порога Relay перечисляет потерянные баллы и повторяет слабые шаги либо возвращает решение вам.",
          "La puerta hace dos preguntas, en este orden. ¿Se hicieron todos los pasos clave, en secuencia? Si falta uno, el flujo vuelve a él antes de puntuar. ¿Salió bien? La ejecución se puntúa sobre 100 en siete dimensiones, con una línea de evidencia en cada una. Por debajo del umbral, Relay enumera los puntos perdidos y repite los pasos flojos, o te devuelve la decisión.",
        ),
        visual: {
          kind: "score",
          total: 86,
          rows: [
            { label: loc("Dispatch", "派单", "التوزيع", "Répartition", "Распределение", "Reparto"), value: 13, max: 15 },
            { label: loc("Case quality", "用例质量", "جودة الحالات", "Qualité des cas", "Качество кейсов", "Calidad de casos"), value: 13, max: 15 },
            { label: loc("Test data", "造数", "بيانات الاختبار", "Données de test", "Тестовые данные", "Datos de prueba"), value: 8, max: 10 },
            { label: loc("Execution", "执行", "التنفيذ", "Exécution", "Выполнение", "Ejecución"), value: 17, max: 20 },
            { label: loc("Reporting", "报告", "التقارير", "Rapports", "Отчётность", "Informes"), value: 12, max: 15 },
            { label: loc("Defects", "缺陷", "العيوب", "Anomalies", "Дефекты", "Defectos"), value: 8, max: 10 },
            { label: loc("Security", "安全", "الأمان", "Sécurité", "Безопасность", "Seguridad"), value: 15, max: 15 },
          ],
        },
      },
      {
        title: loc("Parallel, without collisions", "并行，但互不干扰", "توازٍ بلا تصادم", "En parallèle, sans collision", "Параллельно, но без столкновений", "En paralelo, sin choques"),
        body: loc(
          "When testing would queue, the supervisor starts temporary helpers. Before they run side by side, any data, config or account they share goes on a protection list with a holder and an end time, so nobody ends someone else's test. Rules for your own project live in one dated file, and that file also lets a single assistant take over every role.",
          "测试要排队时，主管会拉起临时助手。并行之前，共用的数据、配置和账号先写进保护列表，标明由谁持有、到什么时候，谁也不会结束别人的测试。你自己项目的规则放在一份带日期的文件里；只有一个助手时，它也能靠这份文件接手全部角色。",
          "حين يوشك الاختبار أن يصطفّ في طابور، يشغّل المشرف مساعدين مؤقتين. وقبل أن يعملوا معاً تُدرج البيانات والإعدادات والحسابات المشتركة في قائمة حماية تحدّد صاحبها ووقت انتهائها، فلا يُنهي أحد اختبار غيره. وتوضع قواعد مشروعك في ملف واحد مؤرّخ، وبه يستطيع مساعد واحد أيضاً تولّي كل الأدوار.",
          "Quand les tests feraient la queue, le superviseur lance des renforts temporaires. Avant qu'ils travaillent côte à côte, les données, configurations et comptes partagés vont dans une liste de protection, avec un détenteur et une échéance : personne n'interrompt le test d'un autre. Les règles de votre projet tiennent dans un fichier daté, qui permet aussi à un seul assistant de reprendre tous les rôles.",
          "Когда тесты встали бы в очередь, супервайзер запускает временных помощников. До параллельной работы общие данные, настройки и аккаунты попадают в список защиты с владельцем и сроком, и никто не прерывает чужой тест. Правила вашего проекта лежат в одном датированном файле; с ним и один ассистент может взять на себя все роли.",
          "Cuando las pruebas harían cola, el supervisor lanza ayudantes temporales. Antes de que trabajen a la vez, los datos, configuraciones y cuentas compartidos van a una lista de protección con responsable y fecha de fin, así nadie corta la prueba de otro. Las reglas de tu proyecto están en un archivo fechado, que también permite a un solo asistente asumir todos los roles.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "list", label: loc("Shared data has a holder", "共用数据有持有者", "للبيانات المشتركة صاحب", "Un détenteur par donnée partagée", "У общих данных есть владелец", "Los datos compartidos tienen responsable") },
            { tag: "api", label: loc("API first, every request timed", "接口优先，逐个记录耗时", "API أولاً مع قياس كل طلب", "API d'abord, requêtes chronométrées", "Сначала API, время каждого запроса", "Primero la API, todo cronometrado") },
            { tag: "rules", label: loc("One dated file per project", "每个项目一份带日期的规则", "ملف مؤرّخ لكل مشروع", "Un fichier daté par projet", "Один датированный файл на проект", "Un archivo fechado por proyecto") },
          ],
        },
      },
      {
        title: loc("Any model, any tool", "任意模型，任意工具", "أي نموذج، أي أداة", "Tout modèle, tout outil", "Любая модель, любой инструмент", "Cualquier modelo, cualquier herramienta"),
        body: loc(
          "The 25 skills are plain Markdown in English and Chinese, so any assistant that can read a file can follow them. Install Relay as a Claude Code plugin, a Cursor rule, a ClawHub skill, an MCP server or a Docker image. Switching models later does not mean rewriting how your team works.",
          "25 个技能都是中英双语的纯 Markdown，能读文件的助手就能照着做。Relay 可以装成 Claude Code 插件、Cursor 规则、ClawHub 技能、MCP 服务或 Docker 镜像。以后换模型，也不用重写团队的工作方式。",
          "المهارات الخمس والعشرون ملفات Markdown عادية بالإنجليزية والصينية، فيستطيع أي مساعد يقرأ ملفاً أن يتّبعها. ثبّت Relay كإضافة Claude Code أو قاعدة Cursor أو مهارة ClawHub أو خادم MCP أو صورة Docker. وتغيير النموذج لاحقاً لا يعني إعادة كتابة طريقة عمل فريقك.",
          "Les 25 skills sont de simples fichiers Markdown en anglais et en chinois : tout assistant capable de lire un fichier peut les suivre. Installez Relay comme plugin Claude Code, règle Cursor, skill ClawHub, serveur MCP ou image Docker. Changer de modèle plus tard n'oblige pas à réécrire votre façon de travailler.",
          "25 навыков — обычный Markdown на английском и китайском, поэтому им может следовать любой ассистент, умеющий читать файлы. Установите Relay как плагин Claude Code, правило Cursor, навык ClawHub, MCP-сервер или Docker-образ. Смена модели не потребует переписывать рабочий процесс команды.",
          "Las 25 skills son Markdown sencillo en inglés y chino, así que cualquier asistente que lea un archivo puede seguirlas. Instala Relay como plugin de Claude Code, regla de Cursor, skill de ClawHub, servidor MCP o imagen Docker. Cambiar de modelo más adelante no obliga a reescribir cómo trabaja tu equipo.",
        ),
        visual: { kind: "chips", chips: ["Claude Code", "Cursor", "ChatGPT", "Gemini", "Grok", "DeepSeek", "Muse", "ClawHub", "MCP", "Docker"], note: loc("One pack, 25 Markdown skills", "一套内容，25 个 Markdown 技能", "حزمة واحدة، 25 مهارة Markdown", "Un seul pack, 25 skills Markdown", "Один набор, 25 навыков в Markdown", "Un solo paquete, 25 skills en Markdown") },
      },
      {
        title: loc("Red lines come first", "安全红线优先", "الخطوط الحمراء أولاً", "Les lignes rouges d'abord", "Сначала красные линии", "Primero, las líneas rojas"),
        body: loc(
          "Security rules override everything else in the pack: credentials never go into code or documents, screenshots and logs are redacted, and nothing is deployed without authorisation. The pack itself names no real system. Every link, account and project is a placeholder you fill in, and the examples use invented people.",
          "安全规则高于其他一切：凭证不进代码和文档，截图和日志先脱敏，没有授权就不部署。这套内容里也不出现任何真实系统：链接、账号、项目名都是占位符，由你自己填，示例里的人物也是虚构的。",
          "قواعد الأمان تعلو على كل ما سواها: لا توضع بيانات الاعتماد في الشيفرة ولا المستندات، وتُحجب المعلومات الحساسة في اللقطات والسجلات، ولا يُنشر شيء دون إذن. ولا تذكر الحزمة أي نظام حقيقي؛ فكل رابط وحساب ومشروع خانة تملؤها أنت، والأمثلة بأشخاص خياليين.",
          "Les règles de sécurité priment sur tout le reste : pas d'identifiants dans le code ni les documents, captures et journaux expurgés, aucun déploiement sans autorisation. Le pack ne nomme aucun système réel : liens, comptes et projets sont des champs à remplir, et les exemples mettent en scène des personnes fictives.",
          "Правила безопасности важнее всего остального: учётные данные не попадают в код и документы, скриншоты и логи очищаются, без разрешения ничего не деплоится. В наборе нет ни одной реальной системы: ссылки, аккаунты и проекты — заполнители, которые вы подставляете сами, а люди в примерах вымышлены.",
          "Las reglas de seguridad están por encima de todo: las credenciales nunca van en código ni documentos, las capturas y los registros se anonimizan y nada se despliega sin autorización. El paquete no nombra ningún sistema real: enlaces, cuentas y proyectos son huecos que rellenas tú, y los ejemplos usan personas inventadas.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "✓", label: loc("No credentials in code or documents", "凭证不进代码和文档", "لا بيانات اعتماد في الشيفرة أو المستندات", "Pas d'identifiants dans le code ou les documents", "Никаких учётных данных в коде и документах", "Sin credenciales en código ni documentos") },
            { tag: "✓", label: loc("Screenshots and logs redacted", "截图与日志先脱敏", "حجب الحساس في اللقطات والسجلات", "Captures et journaux expurgés", "Скриншоты и логи очищены", "Capturas y registros anonimizados") },
            { tag: "✓", label: loc("Deploy only when authorised", "有授权才部署", "لا نشر إلا بإذن", "Déployer seulement sur autorisation", "Деплой только с разрешения", "Desplegar solo con autorización") },
          ],
        },
      },
    ],
    start: {
      intro: loc("Two lines in Claude Code, or one container for any MCP client.", "在 Claude Code 里两行命令，或者用一个容器接入任意 MCP 客户端。", "سطران في Claude Code، أو حاوية واحدة لأي عميل MCP.", "Deux lignes dans Claude Code, ou un conteneur pour tout client MCP.", "Две строки в Claude Code или один контейнер для любого MCP-клиента.", "Dos líneas en Claude Code, o un contenedor para cualquier cliente MCP."),
      steps: [
        { title: loc("Install the plugin", "安装插件", "ثبّت الإضافة", "Installer le plugin", "Установите плагин", "Instala el plugin"), label: "Claude Code", code: "/plugin marketplace add InnoNestX/Relay\n/plugin install relay@relay" },
        { title: loc("Start from a requirement, then score the run", "从一条需求开始，再给这次流程打分", "ابدأ من متطلب ثم قيّم التشغيل", "Partir d'une exigence, puis noter le run", "Начните с требования, затем оцените прогон", "Empieza con un requisito y luego puntúa la ejecución"), label: "Claude Code", code: "/relay-start <requirement>\n/relay-score" },
        { title: loc("Or run it as an MCP server", "或作为 MCP 服务运行", "أو شغّله كخادم MCP", "Ou le lancer comme serveur MCP", "Или запустите как MCP-сервер", "O ejecútalo como servidor MCP"), label: "Docker", code: "docker run -i --rm xuxuclassmate/relay:0.5.0" },
      ],
    },
    faq: [
      {
        q: loc("Does Relay run my tests by itself?", "Relay 会自己跑测试吗？", "هل يشغّل Relay اختباراتي بنفسه؟", "Relay exécute-t-il mes tests tout seul ?", "Relay сам запускает мои тесты?", "¿Relay ejecuta mis pruebas por sí solo?"),
        a: loc("No. Relay is the rulebook and the scoring gate. The work is done by the assistant you plug it into, with whatever access you have given that assistant.", "不会。Relay 是规则手册和打分门禁，真正干活的是你接入的助手，它能做什么取决于你给它的权限。", "لا. Relay هو كتاب القواعد وبوّابة التقييم. أما العمل فينفّذه المساعد الذي تربطه به، وفق الصلاحيات التي منحتها له.", "Non. Relay est le règlement et la porte de notation. Le travail est fait par l'assistant auquel vous le branchez, avec les accès que vous lui avez donnés.", "Нет. Relay — это свод правил и гейт с оценкой. Работу выполняет подключённый ассистент с теми правами, которые вы ему дали.", "No. Relay es el reglamento y la puerta de puntuación. El trabajo lo hace el asistente al que lo conectas, con los permisos que le hayas dado."),
      },
      {
        q: loc("Can I change the pass mark?", "通过线能改吗？", "هل يمكنني تغيير حدّ النجاح؟", "Puis-je changer le seuil ?", "Можно ли изменить порог?", "¿Puedo cambiar el umbral?"),
        a: loc("Yes. PASS_SCORE in the config is 80 by default. Raise it for releases, lower it while the team is getting used to the flow.", "可以。配置里的 PASS_SCORE 默认是 80。发版时可以调高，团队还在适应时可以调低。", "نعم. القيمة الافتراضية لـ PASS_SCORE في الإعداد هي 80. ارفعها للإصدارات واخفضها ريثما يعتاد الفريق على السير.", "Oui. PASS_SCORE vaut 80 par défaut dans la configuration. Montez-le pour les versions, baissez-le le temps que l'équipe s'habitue.", "Да. PASS_SCORE в конфигурации по умолчанию равен 80. Поднимите его для релизов или снизьте, пока команда привыкает.", "Sí. PASS_SCORE vale 80 por defecto en la configuración. Súbelo para los lanzamientos o bájalo mientras el equipo se acostumbra."),
      },
      {
        q: loc("Do I have to use all 25 skills?", "25 个技能都要用吗？", "هل يجب استخدام المهارات الـ25 كلها؟", "Faut-il utiliser les 25 skills ?", "Нужно ли использовать все 25 навыков?", "¿Tengo que usar las 25 skills?"),
        a: loc("No. Each skill is its own Markdown file. Start with the supervisor and the scorecard, and add the others as you need them.", "不用。每个技能都是独立的 Markdown 文件，先用主管和评分卡，其余按需要再加。", "لا. كل مهارة ملف Markdown مستقل. ابدأ بالمشرف وبطاقة التقييم وأضف الباقي عند الحاجة.", "Non. Chaque skill est un fichier Markdown distinct. Commencez par le superviseur et la grille de notation, puis ajoutez les autres au besoin.", "Нет. Каждый навык — отдельный файл Markdown. Начните с супервайзера и карты оценки, остальные добавляйте по мере надобности.", "No. Cada skill es un archivo Markdown aparte. Empieza por el supervisor y la tabla de puntuación, y añade las demás cuando las necesites."),
      },
    ],
    note: "ai-in-qa",
  },

  "testcase-generator": {
    features: [
      {
        title: loc("Reads what you already have", "直接读你手上的材料", "يقرأ ما لديك بالفعل", "Lit ce que vous avez déjà", "Читает то, что у вас уже есть", "Lee lo que ya tienes"),
        body: loc(
          "Give it a PRD in PDF or Word, a plain-text spec, a screenshot of the prototype or a screen recording. It lists the points worth testing first, then writes cases against them, so you can see what was understood before you read a hundred rows.",
          "PDF 或 Word 的需求文档、纯文本说明、原型截图、录屏都可以。它先列出值得测的测试点，再按测试点写用例，所以在看上百行用例之前，你就能先确认它理解得对不对。",
          "أعطه وثيقة متطلبات بصيغة PDF أو Word، أو نصاً عادياً، أو لقطة للنموذج الأولي، أو تسجيلاً للشاشة. يسرد أولاً النقاط الجديرة بالاختبار ثم يكتب الحالات بناءً عليها، فترى ما فهمه قبل قراءة مئة سطر.",
          "Donnez-lui un cahier des charges en PDF ou Word, une spec en texte brut, une capture du prototype ou un enregistrement d'écran. Il liste d'abord les points à tester, puis écrit les cas correspondants : vous voyez ce qu'il a compris avant de lire cent lignes.",
          "Дайте ему требования в PDF или Word, обычный текст, скриншот прототипа или запись экрана. Сначала он перечисляет, что стоит проверить, затем пишет кейсы — и вы видите, что он понял, ещё до чтения сотни строк.",
          "Dale un PRD en PDF o Word, una especificación en texto, una captura del prototipo o una grabación de pantalla. Primero enumera los puntos que conviene probar y luego escribe los casos, así ves qué ha entendido antes de leer cien filas.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "PDF", label: "checkout-prd.pdf" },
            { tag: "DOCX", label: "refund-rules.docx" },
            { tag: "PNG", label: "cart-prototype.png" },
            { tag: "MP4", label: "login-recording.mp4" },
          ],
        },
      },
      {
        title: loc("Cases you can run as written", "照着就能执行的用例", "حالات تُنفَّذ كما كُتبت", "Des cas exécutables tels quels", "Кейсы, которые можно сразу выполнять", "Casos que se ejecutan tal cual"),
        body: loc(
          "Each case carries preconditions, steps, expected results and a priority, in English or Chinese. Happy paths, error branches and boundary values are all asked for. It is still a first draft: a model can assume something your system does not do, so check the expected results against the requirement.",
          "每条用例都有前置条件、步骤、预期结果和优先级，可以输出中文或英文。主流程、异常分支和边界值都会要求覆盖。但它仍是初稿：模型可能会假设你的系统并没有的行为，预期结果请对照需求核一遍。",
          "تحمل كل حالة شروطاً مسبقة وخطوات ونتائج متوقعة وأولوية، بالإنجليزية أو الصينية. ويُطلب تغطية المسارات السليمة وفروع الخطأ والقيم الحدّية. ومع ذلك تبقى مسودة أولى: قد يفترض النموذج سلوكاً لا يفعله نظامك، فراجع النتائج المتوقعة مقابل المتطلب.",
          "Chaque cas comporte préconditions, étapes, résultats attendus et priorité, en anglais ou en chinois. Parcours nominaux, branches d'erreur et valeurs limites sont tous demandés. Cela reste un premier jet : un modèle peut supposer un comportement que votre système n'a pas, vérifiez donc les résultats attendus face à l'exigence.",
          "У каждого кейса есть предусловия, шаги, ожидаемые результаты и приоритет, на английском или китайском. Запрашиваются основные сценарии, ветки ошибок и граничные значения. Но это всё же черновик: модель может предположить то, чего ваша система не делает, поэтому сверяйте ожидаемые результаты с требованием.",
          "Cada caso lleva precondiciones, pasos, resultados esperados y prioridad, en inglés o chino. Se piden caminos felices, ramas de error y valores límite. Sigue siendo un primer borrador: un modelo puede suponer algo que tu sistema no hace, así que contrasta los resultados esperados con el requisito.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "P0", label: loc("Pay with a valid card", "有效卡支付成功", "الدفع ببطاقة صالحة", "Payer avec une carte valide", "Оплата действующей картой", "Pagar con una tarjeta válida"), value: "TC-01" },
            { tag: "P0", label: loc("Same order paid twice", "同一订单重复支付", "دفع الطلب نفسه مرتين", "Même commande payée deux fois", "Двойная оплата заказа", "El mismo pedido pagado dos veces"), value: "TC-02" },
            { tag: "P1", label: loc("Coupon at its last minute", "优惠券到期前一分钟", "قسيمة في دقيقتها الأخيرة", "Coupon à sa dernière minute", "Купон в последнюю минуту", "Cupón en su último minuto"), value: "TC-03" },
            { tag: "P2", label: loc("Network drops at confirm", "确认时断网", "انقطاع الشبكة عند التأكيد", "Coupure réseau à la validation", "Обрыв сети при подтверждении", "Se corta la red al confirmar"), value: "TC-04" },
          ],
        },
      },
      {
        title: loc("Three reviewers, one score", "三个评审角色，一个分数", "ثلاثة مراجعين ودرجة واحدة", "Trois relecteurs, une note", "Три рецензента, одна оценка", "Tres revisores, una puntuación"),
        body: loc(
          "Three AI roles read the set separately: a test manager, a dev manager and a product manager. They score coverage, logic, executability, clarity and security out of 100. Below 90, their comments go into the next draft, for up to five rounds. The scores and comments of every round are kept, and whether to use the set is still your call.",
          "三个 AI 角色各自独立评审：测试经理、开发经理和产品经理。他们从覆盖率、逻辑、可执行性、清晰度和安全性五方面打分，满分 100。低于 90 分，意见就会带进下一稿，最多五轮。每一轮的分数和意见都会保留，用不用这套用例仍由你决定。",
          "تقرأ ثلاثة أدوار ذكاء اصطناعي المجموعة كلٌّ على حدة: مدير الاختبار ومدير التطوير ومدير المنتج. ويقيّمون التغطية والمنطق وقابلية التنفيذ والوضوح والأمان من 100. ودون 90 تدخل ملاحظاتهم في المسودة التالية حتى خمس جولات. وتُحفظ درجات كل جولة وملاحظاتها، ويبقى قرار استخدام المجموعة لك.",
          "Trois rôles IA relisent l'ensemble séparément : responsable test, responsable dev et responsable produit. Ils notent couverture, logique, exécutabilité, clarté et sécurité sur 100. Sous 90, leurs remarques nourrissent la version suivante, jusqu'à cinq tours. Notes et remarques de chaque tour sont conservées, et la décision d'utiliser l'ensemble vous revient.",
          "Три ИИ-роли читают набор независимо: менеджер по тестированию, менеджер разработки и продакт-менеджер. Они оценивают покрытие, логику, выполнимость, ясность и безопасность из 100. Если меньше 90, замечания идут в следующий черновик, до пяти раундов. Оценки и замечания каждого раунда сохраняются, а использовать ли набор, решаете вы.",
          "Tres roles de IA leen el conjunto por separado: responsable de pruebas, de desarrollo y de producto. Puntúan cobertura, lógica, ejecutabilidad, claridad y seguridad sobre 100. Por debajo de 90, sus comentarios pasan al siguiente borrador, hasta cinco rondas. Se guardan las notas y comentarios de cada ronda, y usar o no el conjunto sigue siendo decisión tuya.",
        ),
        visual: {
          kind: "score",
          total: 92,
          rows: [
            { label: loc("Coverage", "覆盖率", "التغطية", "Couverture", "Покрытие", "Cobertura"), value: 28, max: 30 },
            { label: loc("Logic", "逻辑完整性", "المنطق", "Logique", "Логика", "Lógica"), value: 18, max: 20 },
            { label: loc("Executability", "可执行性", "قابلية التنفيذ", "Exécutabilité", "Выполнимость", "Ejecutabilidad"), value: 19, max: 20 },
            { label: loc("Clarity", "清晰度", "الوضوح", "Clarté", "Ясность", "Claridad"), value: 14, max: 15 },
            { label: loc("Security", "安全性", "الأمان", "Sécurité", "Безопасность", "Seguridad"), value: 13, max: 15 },
          ],
        },
      },
      {
        title: loc("One set, three formats", "一套用例，三种格式", "مجموعة واحدة بثلاث صيغ", "Un ensemble, trois formats", "Один набор, три формата", "Un conjunto, tres formatos"),
        body: loc(
          "Excel for the people who run and track the cases, Markdown for the repository and code review, XMind for walking a room through the scope. All three come from the same reviewed set, so nobody works from an older copy.",
          "Excel 给执行和跟踪用例的人，Markdown 放进代码仓库、方便评审，XMind 用来在会上讲清测试范围。三份都出自同一套评审过的用例，不会有人拿着旧版本在干活。",
          "Excel لمن ينفّذ الحالات ويتابعها، وMarkdown للمستودع ومراجعة الشيفرة، وXMind لشرح النطاق في الاجتماع. والثلاثة من المجموعة المُراجَعة نفسها، فلا يعمل أحد على نسخة أقدم.",
          "Excel pour ceux qui exécutent et suivent les cas, Markdown pour le dépôt et la revue de code, XMind pour présenter le périmètre en réunion. Les trois viennent du même ensemble relu : personne ne travaille sur une copie périmée.",
          "Excel — тем, кто выполняет и отслеживает кейсы, Markdown — для репозитория и ревью кода, XMind — чтобы показать объём на встрече. Все три получены из одного проверенного набора, и никто не работает со старой копией.",
          "Excel para quienes ejecutan y siguen los casos, Markdown para el repositorio y la revisión de código, XMind para explicar el alcance en una reunión. Los tres salen del mismo conjunto revisado, así que nadie trabaja con una copia antigua.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: ".xlsx", label: "Excel", value: loc("run and track", "执行与跟踪", "تنفيذ ومتابعة", "exécuter, suivre", "выполнение", "ejecutar y seguir") },
            { tag: ".md", label: "Markdown", value: loc("repo and review", "仓库与评审", "المستودع والمراجعة", "dépôt et revue", "репозиторий", "repo y revisión") },
            { tag: ".xmind", label: "XMind", value: loc("walkthrough", "讲解范围", "عرض النطاق", "présentation", "обзор", "presentación") },
          ],
        },
      },
    ],
    start: {
      intro: loc("Bring an API key for Anthropic, OpenAI or DeepSeek. The web page opens on port 3456.", "准备一个 Anthropic、OpenAI 或 DeepSeek 的 API key，网页在 3456 端口打开。", "أحضر مفتاح API من Anthropic أو OpenAI أو DeepSeek. تُفتح صفحة الويب على المنفذ 3456.", "Munissez-vous d'une clé API Anthropic, OpenAI ou DeepSeek. La page web s'ouvre sur le port 3456.", "Понадобится API-ключ Anthropic, OpenAI или DeepSeek. Веб-страница откроется на порту 3456.", "Necesitas una clave API de Anthropic, OpenAI o DeepSeek. La página web se abre en el puerto 3456."),
      steps: [
        { title: loc("Run it with Docker", "用 Docker 运行", "شغّله عبر Docker", "Lancer avec Docker", "Запустите в Docker", "Ejecútalo con Docker"), label: "Docker", code: "docker run -d --name testcase-generator -p 3456:3456 \\\n  -e AI_PROVIDER=anthropic \\\n  -e ANTHROPIC_API_KEY=your-key \\\n  xuxuclassmate/testcase-generator:latest" },
        { title: loc("Or install it with npm", "或用 npm 安装", "أو ثبّته عبر npm", "Ou l'installer avec npm", "Или установите через npm", "O instálalo con npm"), label: "npm", code: "npm install -g @classmatexuxu/testcase-generator\nexport AI_PROVIDER=anthropic ANTHROPIC_API_KEY=your-key\ntestcase-generator --standalone" },
        { title: loc("Open the page", "打开网页", "افتح الصفحة", "Ouvrir la page", "Откройте страницу", "Abre la página"), label: "Browser", code: "http://localhost:3456" },
      ],
    },
    faq: [
      {
        q: loc("Where do my requirements go?", "我的需求会发到哪里？", "إلى أين تذهب متطلباتي؟", "Où vont mes exigences ?", "Куда отправляются мои требования?", "¿Adónde van mis requisitos?"),
        a: loc("The tool runs on your machine and writes files to your own output folder. To generate cases, the content of the requirement is sent to the model provider whose key you set, so choose one your company allows.", "工具跑在你自己的机器上，产物写到你自己的输出目录。但生成用例时，需求内容会发给你所配置密钥的模型服务商，请选公司允许使用的那家。", "تعمل الأداة على جهازك وتكتب الملفات في مجلد الإخراج لديك. ولتوليد الحالات يُرسل محتوى المتطلب إلى مزوّد النموذج الذي ضبطت مفتاحه، فاختر مزوّداً تسمح به شركتك.", "L'outil tourne sur votre machine et écrit dans votre propre dossier de sortie. Pour générer les cas, le contenu de l'exigence est envoyé au fournisseur de modèle dont vous avez mis la clé : choisissez-en un que votre entreprise autorise.", "Инструмент работает на вашей машине и пишет файлы в вашу папку. Для генерации содержание требования отправляется провайдеру модели, чей ключ вы указали, поэтому выберите разрешённого в вашей компании.", "La herramienta se ejecuta en tu máquina y escribe en tu propia carpeta de salida. Para generar los casos, el contenido del requisito se envía al proveedor del modelo cuya clave configures, así que elige uno que tu empresa permita."),
      },
      {
        q: loc("What if a set never reaches 90?", "一直到不了 90 分怎么办？", "ماذا لو لم تبلغ المجموعة 90؟", "Et si un ensemble n'atteint jamais 90 ?", "Что если набор так и не наберёт 90?", "¿Y si un conjunto nunca llega a 90?"),
        a: loc("The loop stops after the last allowed round, or earlier when a round raises nothing new. You still get the latest version with its score, so you know how far to trust it. REVIEW_THRESHOLD and MAX_REVIEW_ROUNDS change both limits.", "到达轮数上限就会停，某一轮提不出新问题时也会提前停。你仍会拿到最新一稿和它的分数，心里有数该信几分。两个限制可以用 REVIEW_THRESHOLD 和 MAX_REVIEW_ROUNDS 调整。", "تتوقف الحلقة بعد آخر جولة مسموحة، أو قبلها إذا لم تُثر جولةٌ شيئاً جديداً. وتحصل مع ذلك على أحدث نسخة مع درجتها فتعرف مدى الوثوق بها. ويغيّر REVIEW_THRESHOLD وMAX_REVIEW_ROUNDS الحدّين.", "La boucle s'arrête au dernier tour permis, ou plus tôt si un tour ne soulève rien de nouveau. Vous recevez quand même la dernière version et sa note, pour savoir quel crédit lui accorder. REVIEW_THRESHOLD et MAX_REVIEW_ROUNDS règlent ces deux limites.", "Цикл останавливается после последнего разрешённого раунда или раньше, если раунд не дал новых замечаний. Вы всё равно получите последнюю версию с оценкой и поймёте, насколько ей доверять. Оба предела задают REVIEW_THRESHOLD и MAX_REVIEW_ROUNDS.", "El bucle se detiene tras la última ronda permitida, o antes si una ronda no aporta nada nuevo. Aun así recibes la última versión con su nota, para saber cuánto fiarte. REVIEW_THRESHOLD y MAX_REVIEW_ROUNDS cambian ambos límites."),
      },
      {
        q: loc("Can the reviewers use different models?", "三个评审角色能用不同的模型吗？", "هل يمكن للمراجعين استخدام نماذج مختلفة؟", "Les relecteurs peuvent-ils utiliser des modèles différents ?", "Могут ли рецензенты использовать разные модели?", "¿Pueden los revisores usar modelos distintos?"),
        a: loc("Yes, when it runs as an OpenClaw plugin. You list several models, give each a role, and any OpenAI-compatible endpoint can be one of them. With a single model, that model plays all three reviewers.", "可以，作为 OpenClaw 插件运行时支持。你可以配置多个模型并分别指定角色，任何兼容 OpenAI 接口的服务都能接入。只有一个模型时，由它扮演全部三个角色。", "نعم، عند تشغيله كإضافة OpenClaw. تسرد عدة نماذج وتعطي كلاً منها دوراً، ويمكن أن يكون أحدها أي نقطة وصول متوافقة مع OpenAI. ومع نموذج واحد يؤدي هو أدوار المراجعين الثلاثة.", "Oui, en tant que plugin OpenClaw. Vous listez plusieurs modèles, donnez un rôle à chacun, et tout point d'accès compatible OpenAI convient. Avec un seul modèle, il joue les trois relecteurs.", "Да, при работе как плагин OpenClaw. Вы перечисляете несколько моделей и задаёте роли; подойдёт и любой OpenAI-совместимый эндпоинт. Если модель одна, она играет всех трёх рецензентов.", "Sí, cuando funciona como plugin de OpenClaw. Enumeras varios modelos, das un papel a cada uno y puede servir cualquier endpoint compatible con OpenAI. Con un solo modelo, ese hace de los tres revisores."),
      },
    ],
    note: "ai-in-qa",
  },

  "docker-suite": {
    features: [
      {
        title: loc("One command up", "一条命令拉起", "أمر واحد للتشغيل", "Une commande suffit", "Запуск одной командой", "Un comando y arriba"),
        body: loc(
          "Each image starts with the database already initialised and a default account ready, so you can connect without running an installer. Add --rm and the container goes away with its data when you stop it. The next run starts clean, and nobody inherits last week's test rows.",
          "每个镜像启动时数据库已经初始化好，默认账号可以直接登录，不用再跑安装程序。加上 --rm，停止容器时数据会一起清掉，下次启动又是干净的，不会有人接手上周留下的测试数据。",
          "تبدأ كل صورة وقاعدة البيانات مهيّأة وحساب افتراضي جاهز، فتتصل دون تشغيل مثبّت. أضف ‎--rm فتزول الحاوية ببياناتها عند إيقافها. ويبدأ التشغيل التالي نظيفاً ولا يرث أحد صفوف اختبار الأسبوع الماضي.",
          "Chaque image démarre avec la base déjà initialisée et un compte par défaut prêt : vous vous connectez sans lancer d'installateur. Ajoutez --rm et le conteneur disparaît avec ses données à l'arrêt. Le run suivant repart de zéro, et personne n'hérite des lignes de test de la semaine dernière.",
          "Каждый образ стартует с уже инициализированной базой и готовой учётной записью по умолчанию — подключаться можно без установщика. С флагом --rm контейнер исчезает вместе с данными при остановке. Следующий запуск чистый, и никому не достаются прошлонедельные тестовые строки.",
          "Cada imagen arranca con la base ya inicializada y una cuenta por defecto lista, así que te conectas sin ejecutar un instalador. Añade --rm y el contenedor desaparece con sus datos al pararlo. La siguiente ejecución empieza limpia y nadie hereda las filas de prueba de la semana pasada.",
        ),
        visual: { kind: "terminal", lines: ["$ docker run -d --rm --name tidb \\", "    --privileged=true -p 4000:4000 \\", "    xuxuclassmate/tidb", "$ mysql -h 127.0.0.1 -P 4000 -u root", "tidb>", "$ docker stop tidb"] },
      },
      {
        title: loc("The databases that are hard to get", "那些难搞的数据库", "قواعد البيانات الصعبة المنال", "Les bases difficiles à obtenir", "Базы, которые трудно достать", "Las bases difíciles de conseguir"),
        body: loc(
          "Dameng, HighGo and Kingbase run in many Chinese enterprise systems, but setting one up for a test usually means finding an installer and reading a long manual. Here each is an image with a fixed port and a version tag, next to TiDB, so a compatibility check no longer waits for an environment.",
          "达梦、瀚高和人大金仓在国内企业系统里很常见，但为了测试装一套，往往得先找安装包、再翻一本厚手册。这里它们和 TiDB 一样，都是端口固定、带版本标签的镜像，兼容性测试不用再等环境。",
          "تعمل Dameng وHighGo وKingbase في كثير من أنظمة المؤسسات الصينية، لكن إعداد إحداها للاختبار يعني عادةً البحث عن مثبّت وقراءة دليل طويل. أما هنا فكلٌّ منها صورة بمنفذ ثابت ووسم إصدار إلى جانب TiDB، فلا ينتظر فحص التوافق بيئةً بعد الآن.",
          "Dameng, HighGo et Kingbase équipent de nombreux systèmes d'entreprise chinois, mais en installer une pour un test oblige souvent à trouver un installateur et à lire un long manuel. Ici, chacune est une image avec port fixe et tag de version, à côté de TiDB : un test de compatibilité n'attend plus son environnement.",
          "Dameng, HighGo и Kingbase работают во многих китайских корпоративных системах, но для теста обычно приходится искать установщик и читать длинное руководство. Здесь каждая — образ с фиксированным портом и тегом версии, рядом с TiDB, и проверка совместимости больше не ждёт окружения.",
          "Dameng, HighGo y Kingbase funcionan en muchos sistemas empresariales chinos, pero montar una para probar suele implicar buscar un instalador y leer un manual largo. Aquí cada una es una imagen con puerto fijo y etiqueta de versión, junto a TiDB, y la prueba de compatibilidad ya no espera al entorno.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "DM8", label: loc("Dameng 8.1.2", "达梦 8.1.2", "Dameng 8.1.2", "Dameng 8.1.2", "Dameng 8.1.2", "Dameng 8.1.2"), value: ":5236" },
            { tag: "HG", label: loc("HighGo 6.0.1", "瀚高 6.0.1", "HighGo 6.0.1", "HighGo 6.0.1", "HighGo 6.0.1", "HighGo 6.0.1"), value: ":5866" },
            { tag: "KB", label: loc("Kingbase V8R3", "人大金仓 V8R3", "Kingbase V8R3", "Kingbase V8R3", "Kingbase V8R3", "Kingbase V8R3"), value: ":54321" },
            { tag: "TI", label: "TiDB 6.1.2", value: ":4000" },
          ],
        },
      },
      {
        title: loc("The usual ones, same place", "常用数据库也在一起", "والشائعة في المكان نفسه", "Les plus courantes, au même endroit", "И привычные — там же", "Las habituales, en el mismo sitio"),
        body: loc(
          "The same Docker Hub account also carries Oracle, SQL Server, MySQL, PostgreSQL, MongoDB and ZooKeeper, each pinned to a version. A test matrix across engines can come from one place, with one naming scheme, and every row says exactly which version passed.",
          "同一个 Docker Hub 账号下还有 Oracle、SQL Server、MySQL、PostgreSQL、MongoDB 和 ZooKeeper，都固定了版本。跨引擎的测试矩阵可以全从一个地方拉取、用同一种命名，每一行都说得清是哪个版本通过了。",
          "يضم حساب Docker Hub نفسه أيضاً Oracle وSQL Server وMySQL وPostgreSQL وMongoDB وZooKeeper، وكلٌّ مثبّت على إصدار. فتأتي مصفوفة الاختبار عبر المحرّكات من مكان واحد وبتسمية واحدة، ويبيّن كل سطر الإصدار الذي نجح بالضبط.",
          "Le même compte Docker Hub propose aussi Oracle, SQL Server, MySQL, PostgreSQL, MongoDB et ZooKeeper, chacun figé sur une version. Une matrice de tests multi-moteurs vient d'un seul endroit, avec un seul nommage, et chaque ligne dit exactement quelle version est passée.",
          "В том же аккаунте Docker Hub есть Oracle, SQL Server, MySQL, PostgreSQL, MongoDB и ZooKeeper, каждый с закреплённой версией. Матрицу тестов по движкам можно собрать из одного места с единым именованием, и каждая строка точно говорит, какая версия прошла.",
          "La misma cuenta de Docker Hub incluye también Oracle, SQL Server, MySQL, PostgreSQL, MongoDB y ZooKeeper, cada uno fijado a una versión. Una matriz de pruebas entre motores sale de un solo sitio, con un solo esquema de nombres, y cada fila dice qué versión pasó.",
        ),
        visual: { kind: "chips", chips: ["Oracle 11.2", "SQL Server 2017", "MySQL 8.0 · 5.7", "PostgreSQL 16.1", "MongoDB 7.0", "ZooKeeper 3.8 · 3.7"], note: "hub.docker.com/u/xuxuclassmate" },
      },
      {
        title: loc("The same database in CI", "流水线里用同一个库", "القاعدة نفسها في CI", "La même base en CI", "Та же база в CI", "La misma base en CI"),
        body: loc(
          "Fixed ports and version tags mean your laptop and the pipeline test against the same thing. One habit saves most of the pain: wait until the database answers a query, not until the container says it is up. The note on disposable databases walks through that check.",
          "端口固定、版本有标签，本地和流水线测的就是同一个东西。有个习惯能省掉大部分麻烦：等数据库真正能响应查询，而不是等容器显示已启动。用完即弃数据库那篇笔记里有这个检查的完整写法。",
          "المنافذ الثابتة ووسوم الإصدارات تعني أن حاسوبك وخط الأنابيب يختبران الشيء نفسه. وعادةٌ واحدة توفّر معظم العناء: انتظر حتى تجيب القاعدة عن استعلام لا حتى تعلن الحاوية أنها تعمل. وتشرح ملاحظة قواعد البيانات المؤقتة هذا الفحص.",
          "Ports fixes et tags de version : votre poste et le pipeline testent la même chose. Une habitude évite l'essentiel des ennuis : attendre que la base réponde à une requête, pas que le conteneur se dise démarré. La note sur les bases jetables détaille ce contrôle.",
          "Фиксированные порты и теги версий означают, что ноутбук и пайплайн тестируют одно и то же. Одна привычка избавляет от большей части проблем: ждите, пока база ответит на запрос, а не пока контейнер сообщит о запуске. Проверка разобрана в заметке об одноразовых базах.",
          "Los puertos fijos y las etiquetas de versión hacen que tu portátil y el pipeline prueben lo mismo. Una costumbre evita casi todos los problemas: esperar a que la base responda a una consulta, no a que el contenedor diga que está arriba. La nota sobre bases desechables explica esa comprobación.",
        ),
        visual: { kind: "terminal", lines: ["$ docker run -d --rm --name kingbase \\", "    -p 54321:54321 xuxuclassmate/kingbase:v8r3", "$ until docker exec kingbase \\", "    ksql -U kingbase TEST -c 'select 1'; do sleep 1; done", "$ npm test", "$ docker stop kingbase"] },
      },
    ],
    start: {
      intro: loc("Every image page on Docker Hub lists its port, default account and options.", "每个镜像的 Docker Hub 页面都写明了端口、默认账号和可选参数。", "تسرد صفحة كل صورة على Docker Hub منفذها وحسابها الافتراضي وخياراتها.", "Chaque page d'image sur Docker Hub indique port, compte par défaut et options.", "На странице каждого образа в Docker Hub указаны порт, учётная запись по умолчанию и параметры.", "La página de cada imagen en Docker Hub indica su puerto, cuenta por defecto y opciones."),
      steps: [
        { title: loc("Start TiDB", "启动 TiDB", "شغّل TiDB", "Démarrer TiDB", "Запустите TiDB", "Arranca TiDB"), label: "Docker", code: "docker run -d --rm --name tidb --privileged=true \\\n  -p 4000:4000 xuxuclassmate/tidb" },
        { title: loc("Start Dameng", "启动达梦", "شغّل Dameng", "Démarrer Dameng", "Запустите Dameng", "Arranca Dameng"), label: "Docker", code: "docker run -d --rm --name dameng --privileged=true \\\n  -p 5236:5236 -e PAGE_SIZE=16 \\\n  -e LD_LIBRARY_PATH=/opt/dmdbms/bin \\\n  -e INSTANCE_NAME=dm8db xuxuclassmate/dameng" },
        { title: loc("Start Kingbase", "启动人大金仓", "شغّل Kingbase", "Démarrer Kingbase", "Запустите Kingbase", "Arranca Kingbase"), label: "Docker", code: "docker run -d --rm --name kingbase \\\n  -p 54321:54321 xuxuclassmate/kingbase" },
      ],
    },
    faq: [
      {
        q: loc("Can I use these in production?", "能用在生产环境吗？", "هل يمكن استخدامها في الإنتاج؟", "Puis-je les utiliser en production ?", "Можно ли использовать их в продакшене?", "¿Puedo usarlas en producción?"),
        a: loc("No. They are made for testing. The default passwords are published on Docker Hub, so keep the containers on a private network and never store real data in them.", "不能，它们只为测试准备。默认密码公开写在 Docker Hub 上，请只在内网使用，也不要放真实数据。", "لا، فهي مخصّصة للاختبار. كلمات المرور الافتراضية منشورة على Docker Hub، فأبقِ الحاويات على شبكة خاصة ولا تخزّن فيها بيانات حقيقية.", "Non, elles sont faites pour les tests. Les mots de passe par défaut sont publiés sur Docker Hub : gardez les conteneurs sur un réseau privé et n'y mettez jamais de vraies données.", "Нет, они сделаны для тестирования. Пароли по умолчанию опубликованы на Docker Hub, поэтому держите контейнеры в закрытой сети и не храните в них реальные данные.", "No, están hechas para pruebas. Las contraseñas por defecto son públicas en Docker Hub, así que mantén los contenedores en una red privada y nunca guardes datos reales."),
      },
      {
        q: loc("Do they run on Apple Silicon?", "苹果 M 系列芯片能跑吗？", "هل تعمل على Apple Silicon؟", "Fonctionnent-elles sur Apple Silicon ?", "Работают ли они на Apple Silicon?", "¿Funcionan en Apple Silicon?"),
        a: loc("The Dameng, HighGo, Kingbase and TiDB images are built for amd64. On an M-series Mac, Docker has to emulate that, so expect a slower start. For speed, use an amd64 machine or your CI runner.", "达梦、瀚高、人大金仓和 TiDB 的镜像都是 amd64 架构。在 M 系列 Mac 上 Docker 需要模拟运行，启动会慢一些；想要快，就用 amd64 的机器或流水线。", "صور Dameng وHighGo وKingbase وTiDB مبنية لمعمارية amd64. وعلى أجهزة Mac من سلسلة M يحاكيها Docker، فتوقّع بدءاً أبطأ. وللسرعة استخدم جهاز amd64 أو مشغّل CI.", "Les images Dameng, HighGo, Kingbase et TiDB sont en amd64. Sur un Mac de série M, Docker doit émuler : attendez-vous à un démarrage plus lent. Pour aller vite, prenez une machine amd64 ou votre runner de CI.", "Образы Dameng, HighGo, Kingbase и TiDB собраны под amd64. На Mac серии M Docker эмулирует архитектуру, поэтому запуск медленнее. Для скорости берите машину amd64 или CI-раннер.", "Las imágenes de Dameng, HighGo, Kingbase y TiDB son amd64. En un Mac de la serie M, Docker tiene que emularlo, así que arrancará más despacio. Para ir rápido, usa una máquina amd64 o tu runner de CI."),
      },
      {
        q: loc("What about licences?", "授权怎么算？", "ماذا عن التراخيص؟", "Et les licences ?", "А что с лицензиями?", "¿Y las licencias?"),
        a: loc("The database engines belong to their vendors, and their terms still apply inside a container. Check them before using an image for more than evaluation and testing.", "数据库引擎归各家厂商所有，装进容器后厂商条款依然有效。如果不只是评估和测试，请先确认对方的授权条款。", "محرّكات قواعد البيانات ملك لمورّديها، وتظل شروطهم سارية داخل الحاوية. راجعها قبل استخدام صورة لأكثر من التقييم والاختبار.", "Les moteurs appartiennent à leurs éditeurs et leurs conditions s'appliquent aussi dans un conteneur. Vérifiez-les avant tout usage au-delà de l'évaluation et des tests.", "Движки принадлежат их производителям, и условия действуют и внутри контейнера. Проверьте их, прежде чем использовать образ не только для оценки и тестов.", "Los motores pertenecen a sus fabricantes y sus condiciones siguen vigentes dentro de un contenedor. Revísalas antes de usar una imagen para algo más que evaluar y probar."),
      },
    ],
    note: "disposable-test-databases",
  },

  "docker-hub-api-gateway": {
    features: [
      {
        title: loc("One request, the whole account", "一次请求，看全整个账号", "طلب واحد، والحساب كاملاً", "Une requête, tout le compte", "Один запрос — весь аккаунт", "Una petición, toda la cuenta"),
        body: loc(
          "Docker Hub shows pulls one repository at a time. The gateway adds them up for a whole account, and also returns repository details, tags and search results. Ask for ten accounts in one call, or put two to five side by side and get them ranked.",
          "Docker Hub 只能一个仓库一个仓库地看拉取量，这个网关把整个账号的加总给你，还能查仓库详情、标签和搜索结果。一次最多可以查十个账号，也可以把二到五个账号放在一起比较排名。",
          "يعرض Docker Hub عمليات السحب لمستودع واحد في كل مرة. وتجمعها البوّابة للحساب كله، وتعيد أيضاً تفاصيل المستودعات والوسوم ونتائج البحث. اطلب عشرة حسابات في نداء واحد، أو قارن بين اثنين وخمسة مرتّبةً.",
          "Docker Hub montre les pulls dépôt par dépôt. La passerelle les additionne pour tout un compte et renvoie aussi détails des dépôts, tags et résultats de recherche. Interrogez dix comptes en un appel, ou comparez-en deux à cinq, classés.",
          "Docker Hub показывает загрузки по одному репозиторию. Шлюз суммирует их по всему аккаунту и отдаёт сведения о репозиториях, теги и результаты поиска. Запросите десять аккаунтов одним вызовом или сравните от двух до пяти с ранжированием.",
          "Docker Hub muestra los pulls repositorio a repositorio. La pasarela los suma para toda una cuenta y también devuelve detalles, etiquetas y resultados de búsqueda. Pide diez cuentas en una llamada o compara de dos a cinco, ya ordenadas.",
        ),
        visual: { kind: "terminal", lines: ["$ curl '…/api/user/stats?username=xuxuclassmate'", "{", '  "success": true,', '  "repositoryCount": 15,', '  "totalPulls": 94239,', '  "totalStars": 26', "}"] },
      },
      {
        title: loc("Cards and badges for a README", "README 里直接用的卡片和徽章", "بطاقات وشارات لملف README", "Cartes et badges pour un README", "Карточки и бейджи для README", "Tarjetas e insignias para un README"),
        body: loc(
          "Paste one image link and the numbers stay current, with no build step. Stat cards come in six styles, there is a trend card with a sparkline, and pulls, stars and growth work as Shields badges. The embed endpoint writes the Markdown for you.",
          "贴一个图片链接，数字就会自己更新，不用构建。统计卡片有六种样式，还有带走势线的趋势卡；拉取量、星标和增长都能做成 Shields 徽章。嵌入接口会直接把 Markdown 写好给你。",
          "الصق رابط صورة واحداً فتبقى الأرقام محدّثة دون خطوة بناء. تأتي البطاقات بستة أنماط، وهناك بطاقة اتجاه بخط بياني صغير، وتعمل عمليات السحب والنجوم والنمو كشارات Shields. وتكتب نقطة التضمين الـMarkdown نيابةً عنك.",
          "Collez un lien d'image et les chiffres restent à jour, sans étape de build. Les cartes existent en six styles, une carte de tendance affiche une courbe, et pulls, étoiles et croissance fonctionnent comme badges Shields. Le point d'accès embed écrit le Markdown pour vous.",
          "Вставьте одну ссылку на картинку — и цифры остаются свежими без сборки. У карточек шесть стилей, есть карточка тренда с графиком, а загрузки, звёзды и рост работают как бейджи Shields. Эндпоинт embed сам пишет Markdown.",
          "Pega un enlace de imagen y las cifras se mantienen al día, sin compilar nada. Las tarjetas tienen seis estilos, hay una de tendencia con minigráfico, y pulls, estrellas y crecimiento funcionan como insignias Shields. El endpoint embed te escribe el Markdown.",
        ),
        visual: { kind: "chips", chips: ["gradient", "minimal", "dark", "light", "github", "compact", "trend", "Shields"], note: loc("Six card styles, a trend card and badges", "六种卡片样式、趋势卡和徽章", "ستة أنماط وبطاقة اتجاه وشارات", "Six styles, une carte de tendance et des badges", "Шесть стилей, карточка тренда и бейджи", "Seis estilos, una tarjeta de tendencia e insignias") },
      },
      {
        title: loc("The history Docker Hub does not keep", "Docker Hub 不保留的历史", "التاريخ الذي لا يحفظه Docker Hub", "L'historique que Docker Hub ne garde pas", "История, которую Docker Hub не хранит", "El historial que Docker Hub no guarda"),
        body: loc(
          "Docker Hub publishes a running total and nothing else. The gateway saves a snapshot each day, so you can ask for the last 30 days, the growth over a week, or a trend chart. An account it has not seen before needs a second day before growth can be shown.",
          "Docker Hub 只公布一个累计总数。网关每天存一次快照，所以你可以查最近 30 天的走势、一周的增长，或者直接要一张趋势图。第一次查询的账号要等到第二天有了对比，才能算出增长。",
          "ينشر Docker Hub مجموعاً تراكمياً لا غير. وتحفظ البوّابة لقطة كل يوم، فيمكنك طلب آخر 30 يوماً أو النمو خلال أسبوع أو مخطط اتجاه. والحساب الجديد عليها يحتاج يوماً ثانياً قبل أن يظهر النمو.",
          "Docker Hub publie un total cumulé, rien d'autre. La passerelle enregistre un instantané par jour : vous pouvez demander les 30 derniers jours, la croissance sur une semaine ou une courbe. Un compte encore inconnu demande un deuxième jour avant d'afficher une croissance.",
          "Docker Hub публикует только накопленный итог. Шлюз сохраняет снимок каждый день, поэтому можно запросить последние 30 дней, рост за неделю или график. Для нового аккаунта рост появится со второго дня.",
          "Docker Hub solo publica un total acumulado. La pasarela guarda una instantánea diaria, así que puedes pedir los últimos 30 días, el crecimiento de una semana o un gráfico. Una cuenta nueva necesita un segundo día para mostrar crecimiento.",
        ),
        visual: {
          kind: "bars",
          from: 80000,
          bars: [
            { label: loc("Nov 23", "11 月 23 日", "23 نوفمبر", "23 nov.", "23 нояб.", "23 nov"), value: 84569, text: "84,569" },
            { label: loc("Nov 30", "11 月 30 日", "30 نوفمبر", "30 nov.", "30 нояб.", "30 nov"), value: 87451, text: "87,451" },
            { label: loc("Dec 7", "12 月 7 日", "7 ديسمبر", "7 déc.", "7 дек.", "7 dic"), value: 89676, text: "89,676" },
            { label: loc("Dec 14", "12 月 14 日", "14 ديسمبر", "14 déc.", "14 дек.", "14 dic"), value: 91902, text: "91,902" },
            { label: loc("Dec 21", "12 月 21 日", "21 ديسمبر", "21 déc.", "21 дек.", "21 dic"), value: 93895, text: "93,895" },
          ],
        },
      },
      {
        title: loc("Open, with fair limits", "开放使用，限流清楚", "مفتوح بحدود واضحة", "Ouvert, avec des limites claires", "Открыто, с понятными лимитами", "Abierto, con límites claros"),
        body: loc(
          "No sign-up and no key. Answers are cached for two minutes, and fresh=1 skips the cache when you need the newest figure. Cached answers are free; beyond them each address gets 60 requests a minute, then the API answers 429 and says how long to wait. Every endpoint is described in an OpenAPI file and can be tried in the web console.",
          "不用注册，也不用密钥。结果缓存两分钟，需要最新数字时加 fresh=1 跳过缓存。命中缓存不计次数，其余请求每个 IP 每分钟 60 次，超出后返回 429 并告诉你要等多久。所有接口都写进了 OpenAPI 文件，也能在网页控制台里直接试。",
          "لا تسجيل ولا مفتاح. تُخزَّن الإجابات مؤقتاً دقيقتين، ويتجاوز fresh=1 التخزين حين تحتاج أحدث رقم. الإجابات المخزّنة لا تُحسب، ولما عداها 60 طلباً في الدقيقة لكل عنوان، وبعدها تجيب الواجهة بـ429 وتخبرك بمدة الانتظار. وكل النقاط موصوفة في ملف OpenAPI ويمكن تجربتها في وحدة التحكم.",
          "Ni inscription ni clé. Les réponses sont en cache deux minutes, et fresh=1 le contourne si vous voulez le dernier chiffre. Les réponses en cache ne comptent pas ; pour le reste, chaque adresse a droit à 60 requêtes par minute. Au-delà, l'API répond 429 et indique l'attente. Tout est décrit dans un fichier OpenAPI et testable dans la console web.",
          "Без регистрации и ключа. Ответы кэшируются на две минуты, а fresh=1 обходит кэш, когда нужна самая свежая цифра. Ответы из кэша не считаются, на остальные даётся 60 запросов в минуту с адреса, затем API отвечает 429 и сообщает, сколько ждать. Все эндпоинты описаны в файле OpenAPI, их можно попробовать в веб-консоли.",
          "Sin registro ni clave. Las respuestas se guardan en caché dos minutos, y fresh=1 la evita cuando quieres el último dato. Las respuestas en caché no cuentan; para el resto, cada dirección tiene 60 peticiones por minuto. Después la API responde 429 e indica cuánto esperar. Todo está descrito en un archivo OpenAPI y se puede probar en la consola web.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { label: loc("API key", "API 密钥", "مفتاح API", "Clé API", "API-ключ", "Clave API"), value: loc("not needed", "不需要", "غير مطلوب", "inutile", "не нужен", "no hace falta") },
            { label: loc("Cache", "缓存", "التخزين المؤقت", "Cache", "Кэш", "Caché"), value: loc("2 minutes", "2 分钟", "دقيقتان", "2 minutes", "2 минуты", "2 minutos") },
            { label: loc("Limit per address", "单个 IP 限额", "الحد لكل عنوان", "Limite par adresse", "Лимит на адрес", "Límite por dirección"), value: loc("60 a minute", "每分钟 60 次", "60 في الدقيقة", "60 par minute", "60 в минуту", "60 por minuto") },
            { label: loc("Over the limit", "超出限额", "عند التجاوز", "Au-delà", "Сверх лимита", "Por encima"), value: "HTTP 429" },
          ],
        },
      },
    ],
    start: {
      intro: loc("Swap in any public Docker Hub username.", "把用户名换成任意公开的 Docker Hub 账号即可。", "استبدل اسم المستخدم بأي حساب Docker Hub عام.", "Remplacez par n'importe quel nom d'utilisateur Docker Hub public.", "Подставьте любое публичное имя пользователя Docker Hub.", "Cambia el nombre por cualquier usuario público de Docker Hub."),
      steps: [
        { title: loc("Get an account's totals", "查一个账号的总量", "احصل على إجماليات حساب", "Obtenir les totaux d'un compte", "Получите итоги аккаунта", "Obtén los totales de una cuenta"), label: "curl", code: "curl 'https://open.xuxuclassmate.com/api/user/stats?username=xuxuclassmate'" },
        { title: loc("Put a live card in a README", "在 README 里放一张实时卡片", "ضع بطاقة حيّة في README", "Mettre une carte dynamique dans un README", "Добавьте живую карточку в README", "Pon una tarjeta en vivo en un README"), label: "Markdown", code: "![Docker Hub](https://open.xuxuclassmate.com/api/docker-stats?username=xuxuclassmate&style=github)" },
        { title: loc("Compare two accounts", "比较两个账号", "قارن بين حسابين", "Comparer deux comptes", "Сравните два аккаунта", "Compara dos cuentas"), label: "curl", code: "curl 'https://open.xuxuclassmate.com/api/compare?usernames=library,bitnami'" },
      ],
    },
    faq: [
      {
        q: loc("Why does the number differ from Docker Hub?", "为什么数字和 Docker Hub 不一样？", "لماذا يختلف الرقم عن Docker Hub؟", "Pourquoi le chiffre diffère-t-il de Docker Hub ?", "Почему число отличается от Docker Hub?", "¿Por qué la cifra difiere de Docker Hub?"),
        a: loc("Usually it is the cache: an answer can be up to two minutes old. Add fresh=1 to the request for the current total.", "多半是缓存：结果最多可能是两分钟前的。请求里加上 fresh=1 就能拿到当前总数。", "غالباً بسبب التخزين المؤقت: قد يكون عمر الإجابة دقيقتين. أضف fresh=1 إلى الطلب للحصول على المجموع الحالي.", "C'est en général le cache : une réponse peut dater de deux minutes. Ajoutez fresh=1 à la requête pour le total actuel.", "Обычно дело в кэше: ответу может быть до двух минут. Добавьте fresh=1, чтобы получить текущий итог.", "Suele ser la caché: una respuesta puede tener hasta dos minutos. Añade fresh=1 a la petición para el total actual."),
      },
      {
        q: loc("Can I host my own copy?", "可以自己部署一份吗？", "هل يمكنني استضافة نسختي الخاصة؟", "Puis-je héberger ma propre copie ?", "Можно ли развернуть свою копию?", "¿Puedo alojar mi propia copia?"),
        a: loc("Yes. The code is MIT-licensed and deploys to Vercel; the repository also has a Cloudflare Workers setup. For daily history and shared rate limits you add an Upstash Redis database.", "可以。代码是 MIT 协议，能直接部署到 Vercel，仓库里也有 Cloudflare Workers 的配置。需要每日历史和统一限流时，再接一个 Upstash Redis。", "نعم. الشيفرة برخصة MIT وتُنشر على Vercel، وفي المستودع إعداد لـCloudflare Workers أيضاً. وللتاريخ اليومي وحدود المعدّل المشتركة أضف قاعدة Upstash Redis.", "Oui. Le code est sous licence MIT et se déploie sur Vercel ; le dépôt contient aussi une configuration Cloudflare Workers. Pour l'historique quotidien et des limites partagées, ajoutez une base Upstash Redis.", "Да. Код под лицензией MIT и разворачивается на Vercel; в репозитории есть и настройка для Cloudflare Workers. Для ежедневной истории и общих лимитов добавьте Upstash Redis.", "Sí. El código es MIT y se despliega en Vercel; el repositorio incluye también una configuración para Cloudflare Workers. Para el historial diario y los límites compartidos, añade una base Upstash Redis."),
      },
      {
        q: loc("Can it read private repositories?", "能读取私有仓库吗？", "هل يقرأ المستودعات الخاصة؟", "Peut-elle lire des dépôts privés ?", "Читает ли он приватные репозитории?", "¿Puede leer repositorios privados?"),
        a: loc("No. It reports public Docker Hub figures only, and never asks for your Docker Hub login.", "不能。它只提供 Docker Hub 的公开数据，也不会向你要 Docker Hub 登录信息。", "لا. يعرض أرقام Docker Hub العامة فقط ولا يطلب منك تسجيل الدخول إليه أبداً.", "Non. Elle ne donne que des chiffres publics de Docker Hub et ne demande jamais votre identifiant.", "Нет. Он показывает только публичные данные Docker Hub и никогда не просит ваш логин.", "No. Solo ofrece cifras públicas de Docker Hub y nunca pide tu inicio de sesión."),
      },
    ],
    note: "disposable-test-databases",
  },

  globalpulse: {
    features: [
      {
        title: loc("Briefings on the market's clock", "按市场的作息发简报", "موجزات على توقيت السوق", "Des briefings à l'heure du marché", "Сводки по часам рынка", "Informes al ritmo del mercado"),
        body: loc(
          "Set up to 20 schedules, each with its own time zone and trading calendar: US stocks, A-shares, crypto, or simply every day. Send one before the open, one during the session and one after the close. On a market holiday, that market's schedule stays quiet.",
          "最多可以设 20 个计划，每个都有自己的时区和交易日历：美股、A 股、加密货币，或者每天都发。开盘前、盘中、收盘后都可以各来一份。遇到休市日，对应市场的计划就不会打扰你。",
          "اضبط حتى 20 جدولاً، لكلٍّ منها منطقته الزمنية وتقويم تداوله: الأسهم الأمريكية أو أسهم A أو العملات المشفّرة أو كل يوم. أرسل واحداً قبل الافتتاح وآخر أثناء الجلسة وثالثاً بعد الإغلاق. وفي عطلة السوق يبقى جدوله صامتاً.",
          "Créez jusqu'à 20 plannings, chacun avec son fuseau et son calendrier boursier : actions américaines, actions A, crypto, ou tous les jours. Un envoi avant l'ouverture, un en séance, un après la clôture. Les jours de fermeture, le planning du marché concerné reste muet.",
          "Настройте до 20 расписаний, у каждого свой часовой пояс и торговый календарь: акции США, A-акции, крипто или просто каждый день. Одна сводка до открытия, одна в течение сессии, одна после закрытия. В выходной рынка его расписание молчит.",
          "Configura hasta 20 programaciones, cada una con su zona horaria y calendario bursátil: acciones de EE. UU., acciones A, cripto o todos los días. Una antes de la apertura, otra durante la sesión y otra tras el cierre. Si el mercado cierra por festivo, su programación calla.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "08:45", label: loc("A-shares, before the open", "A 股盘前", "أسهم A قبل الافتتاح", "Actions A, avant l'ouverture", "A-акции, до открытия", "Acciones A, antes de abrir"), value: "Shanghai" },
            { tag: "09:00", label: loc("US stocks, before the open", "美股盘前", "الأسهم الأمريكية قبل الافتتاح", "Actions US, avant l'ouverture", "Акции США, до открытия", "EE. UU., antes de abrir"), value: "New York" },
            { tag: "16:15", label: loc("US stocks, after the close", "美股收盘后", "الأسهم الأمريكية بعد الإغلاق", "Actions US, après la clôture", "Акции США, после закрытия", "EE. UU., tras el cierre"), value: "New York" },
            { tag: "20:00", label: loc("Crypto, every day", "加密货币，每天", "العملات المشفّرة، يومياً", "Crypto, chaque jour", "Крипто, ежедневно", "Cripto, a diario"), value: "UTC" },
          ],
        },
      },
      {
        title: loc("Pick what goes in", "内容模块自己选", "اختر ما يدخل فيها", "Choisissez le contenu", "Выберите, что внутри", "Elige qué incluye"),
        body: loc(
          "Switch modules on per schedule: quotes, fear and greed, technical signals, news, macro events, sentiment. Gemini writes the analysis. If it is unavailable, Workers AI takes over, and if that fails too, a rule-based report still goes out, so a busy model does not cost you the briefing.",
          "每个计划可以单独开关模块：行情、恐惧与贪婪指数、技术信号、新闻、宏观事件、情绪。分析由 Gemini 撰写；它不可用时换 Workers AI 顶上，再不行也会发出一份按规则生成的报告，不会因为模型繁忙就收不到简报。",
          "فعّل الوحدات لكل جدول: الأسعار والخوف والطمع والإشارات الفنية والأخبار والأحداث الكلية والمعنويات. يكتب Gemini التحليل، فإن تعذّر تولّاه Workers AI، وإن فشل أيضاً صدر تقرير مبني على قواعد، فلا يُفقدك انشغال النموذج موجزك.",
          "Activez les modules planning par planning : cours, peur et avidité, signaux techniques, actualités, macro, sentiment. Gemini rédige l'analyse. S'il est indisponible, Workers AI prend le relais et, en dernier recours, un rapport fondé sur des règles part quand même : un modèle saturé ne vous prive pas du briefing.",
          "Включайте модули для каждого расписания: котировки, страх и жадность, технические сигналы, новости, макрособытия, настроения. Анализ пишет Gemini. Если он недоступен, подключается Workers AI, а если и он не ответил, уходит отчёт по правилам — занятая модель не лишит вас сводки.",
          "Activa módulos por programación: cotizaciones, miedo y codicia, señales técnicas, noticias, macro y sentimiento. Gemini escribe el análisis. Si no está disponible, entra Workers AI y, si también falla, sale igualmente un informe basado en reglas: un modelo saturado no te deja sin informe.",
        ),
        visual: { kind: "chips", chips: [loc("Quotes", "行情", "الأسعار", "Cours", "Котировки", "Cotizaciones"), loc("Fear & greed", "恐惧与贪婪", "الخوف والطمع", "Peur et avidité", "Страх и жадность", "Miedo y codicia"), loc("Technicals", "技术信号", "إشارات فنية", "Technique", "Теханализ", "Técnico"), loc("News", "新闻", "الأخبار", "Actualités", "Новости", "Noticias"), loc("Macro", "宏观", "الاقتصاد الكلي", "Macro", "Макро", "Macro"), loc("Sentiment", "情绪", "المعنويات", "Sentiment", "Настроения", "Sentimiento")], note: "Gemini → Workers AI → rules" },
      },
      {
        title: loc("Tells you what changed", "告诉你哪里变了", "يخبرك بما تغيّر", "Dit ce qui a changé", "Говорит, что изменилось", "Te dice qué ha cambiado"),
        body: loc(
          "Each briefing remembers the last one and ends with what is new: a view that flipped, a score that jumped, headlines that appeared or faded. Between schedules, a radar watches for sharp moves, extreme fear or greed, and bursts of news. It sends a short alert, then waits before repeating itself.",
          "每份简报都记得上一份，结尾会写明有什么变化：观点反转、评分大幅变动、新出现或已经淡出的新闻。两次计划之间，雷达会盯着价格急动、极度恐惧或贪婪，以及集中爆发的新闻，发一条短提醒，之后有冷却时间，不会反复刷屏。",
          "يتذكر كل موجز سابقه ويختم بالجديد: رأي انقلب أو درجة قفزت أو عناوين ظهرت أو تلاشت. وبين الجداول يراقب رادارٌ التحركات الحادّة والخوف أو الطمع الشديدين وتدفّق الأخبار، فيرسل تنبيهاً قصيراً ثم ينتظر قبل التكرار.",
          "Chaque briefing se souvient du précédent et se termine par les nouveautés : un avis inversé, un score qui bondit, des titres apparus ou disparus. Entre deux envois, un radar guette mouvements brusques, peur ou avidité extrêmes et rafales d'actualités. Il envoie une alerte courte, puis patiente avant de se répéter.",
          "Каждая сводка помнит предыдущую и заканчивается изменениями: перевернувшееся мнение, скачок оценки, появившиеся и ушедшие заголовки. Между расписаниями радар следит за резкими движениями, крайним страхом или жадностью и всплесками новостей. Он шлёт короткий сигнал и выдерживает паузу перед повтором.",
          "Cada informe recuerda el anterior y termina con las novedades: una opinión que gira, una puntuación que salta, titulares que aparecen o se apagan. Entre envíos, un radar vigila movimientos bruscos, miedo o codicia extremos y ráfagas de noticias. Manda un aviso breve y espera antes de repetirse.",
        ),
        visual: {
          kind: "rows",
          rows: [
            { tag: "±3%", label: loc("A watched symbol moves sharply", "关注标的大幅波动", "تحرّك حادّ لرمز مراقَب", "Un titre suivi bouge fort", "Резкое движение бумаги", "Un valor vigilado se mueve fuerte") },
            { tag: "≤20 ≥80", label: loc("Fear or greed at an extreme", "极度恐惧或极度贪婪", "خوف أو طمع شديدان", "Peur ou avidité extrême", "Крайний страх или жадность", "Miedo o codicia extremos") },
            { tag: "NEWS", label: loc("Many headlines at once", "短时间内新闻集中爆发", "عناوين كثيرة دفعة واحدة", "Beaucoup de titres d'un coup", "Много заголовков сразу", "Muchos titulares a la vez") },
          ],
        },
      },
      {
        title: loc("Arrives where you already read", "发到你常看的地方", "تصل حيث تقرأ أصلاً", "Arrive là où vous lisez déjà", "Приходит туда, где вы читаете", "Llega donde ya lees"),
        body: loc(
          "Feishu, WeChat, Telegram, email, Discord or Slack, one or several at once. Preview a message and send a test before going live, then check the delivery log for each channel. It all runs on your own Cloudflare account with Workers and KV, so there is no server to look after.",
          "飞书、微信、Telegram、邮件、Discord、Slack，选一个或同时发几个都行。正式启用前可以先预览、发一条测试，之后在投递日志里查看每个渠道的结果。全部运行在你自己的 Cloudflare 账号上，用的是 Workers 和 KV，不用维护服务器。",
          "Feishu أو WeChat أو Telegram أو البريد أو Discord أو Slack، واحدة أو عدة معاً. عاين الرسالة وأرسل اختباراً قبل التفعيل ثم راجع سجل التسليم لكل قناة. ويعمل كل ذلك على حسابك في Cloudflare باستخدام Workers وKV، فلا خادم تعتني به.",
          "Feishu, WeChat, Telegram, e-mail, Discord ou Slack, un seul ou plusieurs. Prévisualisez et envoyez un test avant la mise en service, puis consultez le journal de livraison par canal. Le tout tourne sur votre compte Cloudflare avec Workers et KV : aucun serveur à entretenir.",
          "Feishu, WeChat, Telegram, почта, Discord или Slack — один канал или несколько сразу. До запуска посмотрите превью и отправьте тест, затем проверяйте журнал доставки по каналам. Всё работает в вашем аккаунте Cloudflare на Workers и KV, без сервера на поддержке.",
          "Feishu, WeChat, Telegram, correo, Discord o Slack, uno o varios a la vez. Previsualiza y envía una prueba antes de activarlo, y luego consulta el registro de entrega por canal. Todo corre en tu propia cuenta de Cloudflare con Workers y KV, sin servidor que mantener.",
        ),
        visual: { kind: "chips", chips: [loc("Feishu", "飞书", "Feishu", "Feishu", "Feishu", "Feishu"), loc("WeChat", "微信", "WeChat", "WeChat", "WeChat", "WeChat"), "Telegram", loc("Email", "邮件", "البريد", "E-mail", "Почта", "Correo"), "Discord", "Slack"], note: loc("Preview, test, then check the log", "预览、测试，再看投递日志", "عاين واختبر ثم راجع السجل", "Aperçu, test, puis journal", "Превью, тест, затем журнал", "Vista previa, prueba y registro") },
      },
    ],
    start: {
      intro: loc("Try it on your own machine first; the docs cover deploying to Cloudflare.", "先在本机试跑，部署到 Cloudflare 的步骤见项目文档。", "جرّبه على جهازك أولاً، وتشرح الوثائق النشر على Cloudflare.", "Essayez d'abord en local ; la documentation couvre le déploiement sur Cloudflare.", "Сначала попробуйте локально; развёртывание в Cloudflare описано в документации.", "Pruébalo primero en tu máquina; la documentación explica el despliegue en Cloudflare."),
      steps: [
        { title: loc("Get the code", "获取代码", "احصل على الشيفرة", "Récupérer le code", "Получите код", "Consigue el código"), label: "bash", code: "git clone https://github.com/InnoNestX/GlobalPulse.git\ncd GlobalPulse && npm install" },
        { title: loc("Create the local config, then set ADMIN_PASSWORD in .dev.vars", "生成本地配置，然后在 .dev.vars 里设置 ADMIN_PASSWORD", "أنشئ الإعداد المحلي ثم اضبط ADMIN_PASSWORD في .dev.vars", "Créer la config locale, puis définir ADMIN_PASSWORD dans .dev.vars", "Создайте локальную конфигурацию и задайте ADMIN_PASSWORD в .dev.vars", "Crea la configuración local y define ADMIN_PASSWORD en .dev.vars"), label: "bash", code: "cp .dev.vars.example .dev.vars\ncp wrangler.example.jsonc wrangler.jsonc" },
        { title: loc("Start it and open the admin page", "启动并打开管理页", "شغّله وافتح صفحة الإدارة", "Démarrer et ouvrir l'administration", "Запустите и откройте админку", "Arráncalo y abre la administración"), label: "bash", code: "npm run dev\n# http://localhost:8787/admin" },
      ],
    },
    faq: [
      {
        q: loc("Is this investment advice?", "这算投资建议吗？", "هل هذه نصيحة استثمارية؟", "Est-ce un conseil en investissement ?", "Это инвестиционный совет?", "¿Es asesoramiento de inversión?"),
        a: loc("No. It gathers public market data and news and summarises them. The data can be late and a model can be wrong, so check anything you plan to act on. It never places orders.", "不是。它收集公开的行情和新闻并做摘要。数据可能有延迟，模型也会出错，要据此行动前请自行核实。它不会替你下单。", "لا. يجمع بيانات السوق والأخبار العامة ويلخّصها. قد تتأخر البيانات وقد يخطئ النموذج، فتحقّق من أي شيء تنوي التصرف بناءً عليه. ولا يضع أوامر أبداً.", "Non. Il rassemble des données de marché et des actualités publiques et les résume. Les données peuvent être en retard et un modèle peut se tromper : vérifiez avant d'agir. Il ne passe jamais d'ordre.", "Нет. Он собирает публичные рыночные данные и новости и делает сводку. Данные могут запаздывать, а модель — ошибаться, поэтому проверяйте всё, на что собираетесь опереться. Заявок он не выставляет.", "No. Reúne datos de mercado y noticias públicas y los resume. Los datos pueden llegar tarde y un modelo puede equivocarse, así que comprueba lo que vayas a usar. Nunca envía órdenes."),
      },
      {
        q: loc("What does it cost to run?", "运行要花多少钱？", "كم تبلغ كلفة تشغيله؟", "Combien coûte son fonctionnement ?", "Сколько стоит запуск?", "¿Cuánto cuesta tenerlo en marcha?"),
        a: loc("The code is free under the MIT licence. Cloudflare, Gemini and the data providers have their own free limits and prices, so the cost depends on how many schedules you run and which sources you switch on.", "代码按 MIT 协议免费。Cloudflare、Gemini 和各数据源有各自的免费额度和价格，实际花费取决于你开了多少计划、用了哪些数据源。", "الشيفرة مجانية برخصة MIT. ولـCloudflare وGemini ومزوّدي البيانات حدودهم المجانية وأسعارهم، فتتوقف الكلفة على عدد الجداول والمصادر التي تفعّلها.", "Le code est gratuit sous licence MIT. Cloudflare, Gemini et les fournisseurs de données ont leurs propres quotas gratuits et tarifs : le coût dépend du nombre de plannings et des sources activées.", "Код бесплатен по лицензии MIT. У Cloudflare, Gemini и поставщиков данных свои бесплатные лимиты и цены, поэтому расходы зависят от числа расписаний и включённых источников.", "El código es gratuito con licencia MIT. Cloudflare, Gemini y los proveedores de datos tienen sus propios límites gratuitos y precios, así que depende de cuántas programaciones y fuentes actives."),
      },
      {
        q: loc("Where are my settings and keys kept?", "我的配置和密钥存在哪里？", "أين تُحفظ إعداداتي ومفاتيحي؟", "Où sont gardés mes réglages et mes clés ?", "Где хранятся мои настройки и ключи?", "¿Dónde se guardan mis ajustes y claves?"),
        a: loc("In your own Cloudflare account, as secrets or in its KV store. The admin page is protected by a password you choose, and settings can be exported and imported as JSON.", "存在你自己的 Cloudflare 账号里，以 secrets 或 KV 的形式保存。管理页由你设置的密码保护，配置可以导出、导入 JSON。", "في حسابك على Cloudflare، كأسرار أو في مخزن KV. صفحة الإدارة محمية بكلمة مرور تختارها، ويمكن تصدير الإعدادات واستيرادها بصيغة JSON.", "Dans votre propre compte Cloudflare, sous forme de secrets ou dans KV. La page d'administration est protégée par le mot de passe de votre choix, et les réglages s'exportent et s'importent en JSON.", "В вашем аккаунте Cloudflare — как секреты или в хранилище KV. Админка защищена выбранным вами паролем, а настройки можно экспортировать и импортировать в JSON.", "En tu propia cuenta de Cloudflare, como secretos o en su KV. La página de administración está protegida con la contraseña que elijas, y los ajustes se exportan e importan en JSON."),
      },
    ],
    note: "ai-in-qa",
  },

  "lyra-portal": {
    features: [
      {
        title: loc("Real Playwright reports", "真实的 Playwright 报告", "تقارير Playwright حقيقية", "De vrais rapports Playwright", "Реальные отчёты Playwright", "Informes reales de Playwright"),
        body: loc("The inspection, i18n and API reports come from Lookout, the open-source pipeline behind the portal. Every run brings a summary, a step-by-step Playwright report, screenshots and a timestamped log. A red run gets a taxonomy, not a retry until it turns green.", "巡检、i18n 与 API 报告出自门户背后的开源流水线 Lookout。每次跑测都附带汇总、逐步骤的 Playwright 报告、截图和带时间戳的日志。失败的跑测会被归因分类，而不是一路重试到变绿。", "تقارير الفحص والتعريب والواجهات تأتي من Lookout، خط المعالجة مفتوح المصدر وراء البوابة. يأتي كل تشغيل بملخّص وتقرير Playwright خطوة بخطوة ولقطات وسجل مؤرَّخ. التشغيل الفاشل يُصنَّف، لا يُعاد حتى يتحوّل أخضر.", "Les rapports d'inspection, i18n et d'API viennent de Lookout, le pipeline open source derrière le portail. Chaque run apporte une synthèse, un rapport Playwright pas à pas, des captures et un journal horodaté. Un run rouge reçoit une taxonomie, pas une reprise jusqu'au vert.", "Отчёты инспекции, i18n и API создаёт Lookout, открытый пайплайн за порталом. Каждый прогон приносит сводку, пошаговый отчёт Playwright, скриншоты и журнал с метками времени. Красный прогон получает таксономию, а не повтор до зелёного.", "Los informes de inspección, i18n y API vienen de Lookout, el pipeline de código abierto detrás del portal. Cada ejecución trae un resumen, un informe de Playwright paso a paso, capturas y un registro con marcas de tiempo. Una ejecución roja recibe una taxonomía, no un reintento hasta ponerse verde."),
        visual: { kind: "rows", rows: [
            { tag: "HTML", label: loc("Report with screenshots", "带截图的报告", "تقرير بلقطات", "Rapport avec captures", "Отчёт со скриншотами", "Informe con capturas"), value: "report.html" },
            { tag: "PW", label: loc("Playwright, step by step", "Playwright 逐步骤", "Playwright خطوة بخطوة", "Playwright, pas à pas", "Playwright по шагам", "Playwright, paso a paso"), value: "index.html" },
            { tag: "LOG", label: loc("Timestamped log", "带时间戳的日志", "سجل بطوابع زمنية", "Journal horodaté", "Лог с метками времени", "Registro con hora"), value: "run.log" },
            { tag: "JSON", label: loc("Machine-readable result", "机器可读的结果", "نتيجة مقروءة آلياً", "Résultat pour machines", "Машиночитаемый результат", "Resultado legible por máquina"), value: "result.json" },
          ] },
      },
      {
        title: loc("i18n audit, page by page", "i18n 审计，逐页比对", "تدقيق التعريب، صفحة بصفحة", "Audit i18n, page par page", "Аудит i18n, страница за страницей", "Auditoría i18n, página a página"),
        body: loc("Each page is read in every language and compared with the English copy for untranslated, clipped and leaked text — the bugs a screenshot review never catches.", "每个页面都会用每种语言读一遍，并与英文原文比对，找出未翻译、被截断和串漏的文案——这些是靠人工看截图永远抓不到的缺陷。", "تُقرأ كل صفحة بكل لغة وتُقارَن بالنص الإنجليزي بحثاً عن نصوص غير مترجمة أو مقتطعة أو متسرّبة — عيوب لا تلتقطها مراجعة اللقطات أبداً.", "Chaque page est lue dans chaque langue et comparée au texte anglais pour repérer le non-traduit, le tronqué et le texte qui fuit — des bugs qu'une revue de captures ne voit jamais.", "Каждая страница читается на каждом языке и сравнивается с английским текстом на непереведённое, обрезанное и просочившееся — баги, которые проверка по скриншотам не ловит.", "Cada página se lee en cada idioma y se compara con el texto en inglés en busca de texto sin traducir, recortado y filtrado — los errores que una revisión por capturas nunca detecta."),
        visual: { kind: "rows", rows: [
            { tag: "zh", label: loc("Left in English", "没有翻译", "بقي بالإنجليزية", "Resté en anglais", "Осталось на английском", "Sin traducir"), value: "“Checkout”" },
            { tag: "fr", label: loc("Message key leaked", "漏出了文案键名", "تسرّب مفتاح الرسالة", "Clé de message visible", "Утёк ключ сообщения", "Clave de mensaje visible"), value: "cart.total" },
            { tag: "ru", label: loc("Text is clipped", "文字被截断", "النص مقطوع", "Texte tronqué", "Текст обрезан", "Texto cortado"), value: "“Оформить з…”" },
            { tag: "es", label: loc("Placeholder not filled", "占位符没有替换", "عنصر نائب لم يُملأ", "Variable non remplacée", "Заполнитель не подставлен", "Marcador sin rellenar"), value: "{name}" },
          ] },
      },
      {
        title: loc("Load and speed, measured", "压力与速度，都是实测", "الحمل والسرعة، بالقياس", "Charge et vitesse, mesurées", "Нагрузка и скорость — измерены", "Carga y velocidad, medidas"),
        body: loc("Five JMeter scenes each walk a user through a whole business — ordering, payouts, collections, the portal itself — across more than 300 interfaces, at a target of 100 requests a second. Every round opens with JMeter's own dashboard. Load runs against a local build with simulated services, and page speed is measured with Lighthouse.", "五个 JMeter 场景各自带一个用户走完整条业务——下单、代付、代收，以及门户自身——覆盖 300 多个接口，目标为每秒 100 次请求。每一轮都能打开 JMeter 原生报告。压测跑在本地构建与模拟服务上，页面速度则由 Lighthouse 实测。", "خمسة سيناريوهات JMeter يقود كلٌّ منها مستخدماً عبر عمل كامل — الطلب والصرف والتحصيل والبوابة نفسها — عبر أكثر من 300 واجهة، بهدف 100 طلب في الثانية. وتُفتح كل جولة بلوحة JMeter الأصلية. يجري الحمل على بناء محلي بخدمات محاكاة، وتُقاس سرعة الصفحة بـ Lighthouse.", "Cinq scénarios JMeter font chacun parcourir à un utilisateur un métier entier — commande, versements, encaissements, le portail lui-même — sur plus de 300 interfaces, avec un objectif de 100 requêtes par seconde. Chaque tir s'ouvre sur le tableau de bord natif de JMeter. La charge vise un build local avec des services simulés ; la vitesse des pages est mesurée avec Lighthouse.", "Пять сценариев JMeter проводят пользователя через весь процесс — заказ, выплаты, приём платежей и сам портал — это более 300 интерфейсов при цели 100 запросов в секунду. Каждый раунд открывается родным дашбордом JMeter. Нагрузка идёт на локальную сборку с имитацией сервисов, а скорость страниц измеряет Lighthouse.", "Cinco escenarios de JMeter llevan a un usuario por un negocio completo — pedidos, pagos a terceros, cobros y el propio portal — a través de más de 300 interfaces, con un objetivo de 100 peticiones por segundo. Cada ronda se abre con el panel nativo de JMeter. La carga va contra una compilación local con servicios simulados, y la velocidad de página se mide con Lighthouse."),
        visual: { kind: "bars", bars: [
            { label: loc("Shop orders", "商城下单", "طلبات المتجر", "Commandes", "Заказы", "Pedidos"), value: 110, text: "110" },
            { label: loc("Wallet payouts", "钱包代付", "مدفوعات المحفظة", "Versements", "Выплаты", "Pagos salientes"), value: 106, text: "106" },
            { label: loc("Collections", "支付代收", "التحصيل", "Encaissements", "Приём платежей", "Cobros"), value: 61, text: "61" },
            { label: loc("Portal reports", "门户报告", "تقارير البوّابة", "Rapports", "Отчёты портала", "Informes"), value: 52, text: "52" },
            { label: loc("Portal overview", "门户总览", "نظرة عامة", "Vue d'ensemble", "Обзор портала", "Vista general"), value: 48, text: "48" },
          ] },
      },
      {
        title: loc("One click in, read-only", "一键进入，只读", "دخول بنقرة واحدة، للقراءة فقط", "Un clic pour entrer, lecture seule", "Вход в один клик, только чтение", "Un clic para entrar, solo lectura"),
        body: loc("“Use demo account” signs you in without a password. The wallet, traffic and release dashboards are seeded with sample data for a cross-border shop, so every screen has something to show.", "点「Use demo account」无需密码即可进入。钱包、流量与发布看板以一套跨境店铺的示例数据填充，所以每个页面都有内容可看。", "زر «Use demo account» يُدخلك دون كلمة مرور. لوحات المحفظة والزيارات والإصدارات مزوّدة ببيانات نموذجية لمتجر عابر للحدود، فلكل شاشة ما تعرضه.", "« Use demo account » vous connecte sans mot de passe. Les tableaux de portefeuille, de trafic et de versions sont alimentés par des données d'exemple d'une boutique transfrontalière : chaque écran a quelque chose à montrer.", "«Use demo account» входит без пароля. Дашборды кошелька, трафика и релизов наполнены демонстрационными данными трансграничного магазина, так что каждому экрану есть что показать.", "«Use demo account» te da acceso sin contraseña. Los paneles de monedero, tráfico y versiones llevan datos de ejemplo de una tienda transfronteriza, así que cada pantalla tiene algo que mostrar."),
        visual: { kind: "chips", chips: [loc("Overview", "总览", "نظرة عامة", "Vue d'ensemble", "Обзор", "Resumen"), loc("Inspection", "巡检", "الفحص", "Inspection", "Инспекция", "Inspección"), "i18n", "API", loc("Load tests", "压测", "اختبارات الحمل", "Tests de charge", "Нагрузка", "Carga"), loc("Wallet", "钱包", "المحفظة", "Portefeuille", "Кошелёк", "Monedero"), loc("Traffic", "流量", "الزيارات", "Trafic", "Трафик", "Tráfico"), loc("Releases", "发布", "الإصدارات", "Versions", "Релизы", "Versiones")], note: loc("One click in, nothing to break", "一键进入，不怕点坏", "نقرة للدخول ولا شيء يتعطّل", "Un clic, rien à casser", "Один клик, ничего не сломать", "Un clic y nada que romper") },
      },
    ],
    start: {
      intro: loc("The portal needs nothing but a browser. Lookout, the pipeline that feeds it, is open source and runs with one command.", "门户用浏览器就能看。给它供数据的流水线 Lookout 是开源的，一条命令就能在本机跑起来。", "لا تحتاج البوّابة إلا إلى متصفح. أما Lookout، خط الأنابيب الذي يغذّيها، فمفتوح المصدر ويعمل بأمر واحد.", "Le portail ne demande qu'un navigateur. Lookout, le pipeline qui l'alimente, est open source et se lance en une commande.", "Порталу нужен только браузер. Lookout, конвейер, который его наполняет, — с открытым кодом и запускается одной командой.", "El portal solo necesita un navegador. Lookout, el pipeline que lo alimenta, es de código abierto y se lanza con un comando."),
      steps: [
        { title: loc("Open the portal and use the demo account", "打开门户，使用 demo 账号", "افتح البوّابة واستخدم الحساب التجريبي", "Ouvrir le portail avec le compte démo", "Откройте портал и войдите демо-аккаунтом", "Abre el portal y usa la cuenta demo"), label: "Browser", code: "https://demo.xuxuclassmate.com" },
        { title: loc("Run the whole Lookout loop locally", "在本机跑完整的 Lookout 流程", "شغّل حلقة Lookout كاملة محلياً", "Lancer toute la boucle Lookout en local", "Запустите весь цикл Lookout локально", "Ejecuta todo el ciclo de Lookout en local"), label: "bash", code: "git clone https://github.com/InnoNestX/lookout.git\ncd lookout && docker compose up --build" },
        { title: loc("See every report and alert as it arrives", "查看每份报告和告警", "شاهد كل تقرير وتنبيه عند وصوله", "Voir chaque rapport et alerte à l'arrivée", "Смотрите отчёты и оповещения по мере поступления", "Mira cada informe y alerta al llegar"), label: "Browser", code: "http://localhost:8787" },
      ],
    },
    faq: [
      {
        q: loc("Which parts are real and which are sample data?", "哪些是真实数据，哪些是示例？", "ما الحقيقي وما البيانات النموذجية؟", "Qu'est-ce qui est réel, qu'est-ce qui est fictif ?", "Что здесь реально, а что — пример?", "¿Qué es real y qué son datos de ejemplo?"),
        a: loc("The Playwright, JMeter and Lighthouse reports come from real runs. The shop, wallet, traffic and release pages are filled with sample data, and the load tests hit simulated services on a local build, never a live shop.", "Playwright、JMeter 和 Lighthouse 报告都来自真实运行。店铺、钱包、流量和发布页面是示例数据；压测打的是本地构建上的模拟服务，不是真实店铺。", "تقارير Playwright وJMeter وLighthouse من تشغيلات حقيقية. أما صفحات المتجر والمحفظة والزيارات والإصدارات فمملوءة ببيانات نموذجية، وتستهدف اختبارات الحمل خدمات محاكاة على بناء محلي لا متجراً حياً.", "Les rapports Playwright, JMeter et Lighthouse viennent de vrais runs. Les pages boutique, portefeuille, trafic et versions contiennent des données d'exemple, et les tests de charge visent des services simulés sur un build local, jamais une vraie boutique.", "Отчёты Playwright, JMeter и Lighthouse получены в реальных прогонах. Страницы магазина, кошелька, трафика и релизов заполнены примерами, а нагрузка идёт на имитацию сервисов в локальной сборке, не на живой магазин.", "Los informes de Playwright, JMeter y Lighthouse salen de ejecuciones reales. Las páginas de tienda, monedero, tráfico y versiones llevan datos de ejemplo, y las pruebas de carga van contra servicios simulados en una compilación local, nunca una tienda real."),
      },
      {
        q: loc("Can I point Lookout at my own system?", "Lookout 能测我自己的系统吗？", "هل يمكنني توجيه Lookout إلى نظامي؟", "Puis-je pointer Lookout vers mon système ?", "Можно ли направить Lookout на мою систему?", "¿Puedo apuntar Lookout a mi propio sistema?"),
        a: loc("Yes. You describe the system in one file: its pages, languages, endpoints and flows. Lookout turns that into the inspection, i18n and API suites, so there is no test code to write.", "可以。用一个文件描述你的系统：有哪些页面、语言、接口和流程，Lookout 就会生成巡检、i18n 和 API 三套测试，不用自己写测试代码。", "نعم. تصف النظام في ملف واحد: صفحاته ولغاته ونقاطه وتدفّقاته. ويحوّله Lookout إلى مجموعات الفحص وi18n وAPI، فلا شيفرة اختبار تكتبها.", "Oui. Vous décrivez le système dans un seul fichier : pages, langues, points d'accès et parcours. Lookout en tire les suites inspection, i18n et API, sans code de test à écrire.", "Да. Вы описываете систему одним файлом: страницы, языки, эндпоинты и сценарии. Lookout превращает это в наборы инспекции, i18n и API, тестовый код писать не нужно.", "Sí. Describes el sistema en un archivo: páginas, idiomas, endpoints y flujos. Lookout lo convierte en las suites de inspección, i18n y API, sin escribir código de pruebas."),
      },
      {
        q: loc("Will it flood my chat with alerts?", "会不会一直刷告警？", "هل سيُغرق محادثتي بالتنبيهات؟", "Va-t-il inonder mon chat d'alertes ?", "Не завалит ли он чат оповещениями?", "¿Llenará mi chat de alertas?"),
        a: loc("No. A new failure is announced once and the same failure stays quiet for three hours. A recovery is always announced, and a green run sends nothing.", "不会。新的失败只通知一次，同一个失败三小时内不再重复；恢复一定会通知，全绿的跑测不发消息。", "لا. يُعلن الفشل الجديد مرة واحدة ويصمت الفشل نفسه ثلاث ساعات. ويُعلن التعافي دائماً، ولا يرسل التشغيل الناجح شيئاً.", "Non. Un nouvel échec est annoncé une fois, puis le même échec se tait trois heures. Un retour à la normale est toujours annoncé, et un run vert n'envoie rien.", "Нет. О новом сбое сообщается один раз, тот же сбой молчит три часа. О восстановлении сообщается всегда, а зелёный прогон ничего не шлёт.", "No. Un fallo nuevo se anuncia una vez y el mismo fallo calla tres horas. Una recuperación se anuncia siempre, y una ejecución en verde no envía nada."),
      },
    ],
    note: "playwright-at-scale",
  },
};
