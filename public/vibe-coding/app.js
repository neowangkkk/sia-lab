const ENROLL_ENDPOINT = ""; // Paste a Cloudflare Worker or Formspree URL here.

const copy = {
  zh: {
    title: "Vibe Coding 互动学习训练营 | SIA Lab",
    description: "SIA Lab 面向初中和高中学生开设的 12 周 Vibe Coding 互动学习训练营，设有 24 节课，结合线上互动微课、线下研讨与 Discord 助教支持。",
    navOverview: "课程体系",
    navMethod: "教学方式",
    navSyllabus: "教学大纲",
    navBackground: "项目背景",
    navEnroll: "报名",
    register: "报名与咨询",
    explore: "查看教学大纲",
    heroKicker: "SIA Lab 青少年 Vibe Coding 互动学习平台与训练营",
    heroTitle: "Vibe Coding 互动学习训练营",
    heroLead: "面向初中和高中学生的系统课程，结合线上互动学习平台与线下研讨，教授如何借助 AI 开发应用。",
    factWeeks: "12 周系统课程",
    factLessons: "24 节课",
    factMix: "6 个“3+1”混合周期 = 18 节线上互动微课 + 6 次线下研讨/复习",
    factOnlineDuration: "每节线上课 30–40 分钟",
    factInPersonDuration: "每次线下课 60–90 分钟",
    factFrequency: "每周 2 节课",
    factSupport: "Discord 助教支持",
    heroPlatform: "互动学习平台",
    heroVideo: "微课视频",
    heroLessonList: "本周期学习安排",
    heroMastery: "掌握进度",
    heroTarget: "理解真实问题",
    heroSeminar: "线下研讨与复习",
    overviewTitle: "课程体系与整体结构",
    overviewIntro: "12 周课程共 24 节课，分为 6 个为期两周的学习周期。每周安排 2 节课，每个周期由 3 节线上互动微课和 1 次线下研讨与复习组成。",
    loopTitle: "3+1 混合学习循环",
    loopOnline: "线上互动微课",
    loopOnlineDetail: "学生在平台完成三节微课，依次学习概念、练习应用并检查掌握情况。",
    loopInPerson: "线下研讨与复习",
    loopInPersonDetail: "每个周期以线下研讨与复习收尾。平时有问题可通过 Discord 由助教支持，协助学生完成周期内的学习任务。",
    methodTitle: "教学方式与互动学习平台",
    methodIntro: "每个周期将概念学习、动手练习和反馈结合起来，学生把所学逐步应用到项目中。",
    method1Title: "观看微课视频",
    method1: "每节微课包含 2–3 段视频，每段 5–8 分钟，讲解一个概念或示范一项操作。",
    method2Title: "完成互动练习",
    method2: "用 15–20 分钟完成有引导的互动任务，将所学用于实际情境。",
    method3Title: "检验掌握情况",
    method3: "通过随堂小测获得即时反馈，达到本节学习要求后解锁下一阶段。",
    method4Title: "参加线下研讨",
    method4: "回顾本周期的学习内容、展示项目进展，并根据同伴反馈改进。",
    method5Title: "向助教提问",
    method5: "平时遇到问题可通过 Discord 提问，由助教提供支持与答疑。",
    previewTitle: "学习平台概念预览",
    previewIntro: "试答一道随堂小测，查看即时反馈和掌握进度，体验下一课的解锁过程。",
    portalLabel: "SIA Lab 学习平台",
    progressTitle: "掌握进度",
    syllabusTitle: "教学大纲",
    syllabusSummary: "24 节课从周期 1 的需求调研与精简产品需求文档（PRD）开始，逐步进入原型开发、系统实现与测试，并在周期 6 完成交付、真实用户测试与结课展示。",
    backgroundTitle: "项目背景与开设初衷",
    backgroundIntro: "训练营旨在帮助学生把自己的创意系统化地实现为可运行的应用。课程从理解真实用户的需求开始，引导学生定义问题、规划功能，再通过开发、测试与迭代完成自己的项目。",
    problem1Title: "语法学习与项目实践脱节",
    problem1: "如果长时间停留在语法练习，学生很难把所学用于自己想解决的问题。",
    problem2Title: "AI 生成的代码难以调试与整合",
    problem2: "代码片段可以很快生成，但学生需要学习如何定位错误，并将各部分整合成可维护的应用。",
    problem3Title: "视频学习缺少互动反馈",
    problem3: "长视频如果缺少动手练习和及时反馈，学生很难判断自己是否掌握了内容。",
    outcomesTitle: "学完之后，学生能带走什么",
    outcome1Title: "可访问的应用",
    outcome1: "一个可运行、可通过链接分享的应用。",
    outcome2: "记录用户需求、功能范围和验收标准。",
    outcome3Title: "调试与验证方法",
    outcome3: "用于定位问题、验证修复和检查需求是否达成的方法。",
    outcome4Title: "结课项目演示",
    outcome4: "在成果展示日介绍项目目标，并现场演示应用。",
    datesTitle: "开课日期及费用待公布。",
    enrollIntro: "家长和学生可通过表单登记意向，或发送邮件咨询课程与报名事宜。",
    mailSubject: "Vibe Coding 互动学习训练营意向登记",
    mailIntro: "你好，我想登记 Vibe Coding 互动学习训练营的报名意向。",
    organization: "Social Intelligence and AI Lab (SIA Lab)",
    skip: "跳到主要内容", navLabel: "主导航",
    switchText: "English", switchLabel: "Switch to English", switchLang: "en",
    loopAlt: "每两周进行三节线上微课，掌握后解锁线下课，再进入下一周期。平时有问题通过Discord由助教支持。",
    loopOnline1: "线上微课 1", loopOnline2: "线上微课 2", loopOnline3: "线上微课 3", loopUnlock: "掌握后解锁",
    loopMeeting: "线下课", loopNext: "进入下一周期", loopSupport: "平时有问题通过Discord由助教支持",
    portalLesson: "第 2 课 · 35 分钟线上微课",
    askTa: "在 Discord 上问助教", taTip: "正式课程中，这个按钮会打开班级 Discord 频道。",
    videoLabel: "第 2 段视频（共 3 段） · 6 分钟",
    video1: "视频 1", video2: "视频 2", video3: "视频 3", exercise: "练习", quiz: "小测",
    locked: "通过小测，解锁下一课", unlocked: "下一课已解锁",
    quizTitle: "随堂小测", quizQuestion: "要做一个学校社团报名应用，哪个版本最适合作为最小可行产品？",
    quizA: "先做聊天、积分和个性化社团推荐。", quizB: "让学生查看社团列表并提交报名。", quizC: "只展示社团标志，暂时不能报名。",
    quizWide: "再试试。聊天和积分可以以后加，先让学生完成报名。",
    quizCore: "答对了！查看社团并提交报名，正好满足核心需求。",
    quizNarrow: "再试试。社团标志能帮学生认识社团，但应用还得能报名。",
    journeyLabel: "六个学习周期", tabsLabel: "课程周期", allLessons: "全部 24 节课",
    cycle: "周期 {n}", weeks: "第 {start}–{end} 周", lesson: "第 {n} 课",
    online: "线上 · 30–40 分钟", inPerson: "线下 · 60–90 分钟",
    short1: "用户需求", short2: "交互原型", short3: "系统与数据", short4: "API 与上线", short5: "验证与规划", short6: "结课展示",
    cycle1: "洞察用户与定义需求", cycle2: "AI 编程流程与交互原型", cycle3: "系统思维、数据流与持久化",
    cycle4: "账号、外部与 AI API、上线部署", cycle5: "验证、复杂问题调试与结课项目规划", cycle6: "结课项目开发、真实用户测试与成果展示日",
    lesson1: "Vibe Coding 与真实问题", lesson2: "用户流程与最小可行产品范围", lesson3: "精简产品需求文档与验收标准", lesson4: "线下课：需求评审",
    lesson5: "搭建环境与首次开发", lesson6: "模块化界面迭代", lesson7: "项目结构与前端调试", lesson8: "线下课：互测原型易用性",
    lesson9: "理解前端、后端与 API", lesson10: "数据建模与增删改查的持久化", lesson11: "应用状态与边界情况", lesson12: "线下课：系统架构与数据流评审",
    lesson13: "身份验证、访问隔离与隐私", lesson14: "外部与 AI API、密钥管理", lesson15: "Git 回滚与公开部署", lesson16: "线下课：上线链接与安全检查",
    lesson17: "按验收标准测试", lesson18: "最小复现与跳出 AI 调试循环", lesson19: "结课项目提案与两周计划", lesson20: "线下课：结课项目范围评审",
    lesson21: "打通端到端核心流程", lesson22: "真实用户测试与迭代", lesson23: "打磨应用并准备 3 分钟演示", lesson24: "线下课：成果展示日与课程总结",
    outcome2Title: "一页产品需求文档",
    nameLabel: "家长或学生姓名", namePlaceholder: "请输入姓名", roleLabel: "身份", selectRole: "请选择身份", parent: "家长", student: "学生",
    gradeLabel: "学生年级", selectGrade: "请选择年级段", middle: "6–8 年级（初中）", high: "9–12 年级（高中）",
    emailLabel: "邮箱", emailPlaceholder: "请输入邮箱", preferredLabel: "首选语言", preferredZh: "中文", preferredEn: "English",
    noteLabel: "学生想做的应用点子（选填）", notePlaceholder: "简单说说这个点子……",
    privacy: "我们只会用这些信息回复你有关课程的咨询。", submit: "提交意向", sending: "正在提交…",
    nameError: "请输入家长或学生的姓名。", emailError: "请输入有效的邮箱地址。", validationStatus: "请检查表单中标出的信息。",
    mailStatus: "邮件应用应该会打开。如果没有，请写信至 hello@sialab.org。",
    sentStatus: "已收到你的意向登记。谢谢！", failedStatus: "暂时无法提交。请重试，或写信至 hello@sialab.org。",
    mailNote: "学生想做的应用点子", mailChinese: "中文", mailEnglish: "英语", empty: "未填写",
  },
  en: {
    title: "Vibe Coding Interactive Learning Training Camp | SIA Lab",
    description: "SIA Lab’s 12-week Vibe Coding Interactive Learning Training Camp for middle and high school students combines 24 lessons across online interactive micro-lessons and in-person seminars, with TA support on Discord.",
    navOverview: "Overview",
    navMethod: "Teaching Method",
    navSyllabus: "Syllabus",
    navBackground: "Background",
    navEnroll: "Enroll",
    register: "Enroll & inquire",
    explore: "View the curriculum",
    heroKicker: "SIA Lab Youth Vibe Coding Training Camp & Interactive Learning Platform",
    heroTitle: "Vibe Coding Interactive Learning Training Camp",
    heroLead: "This structured program teaches AI-assisted application development to middle and high school students through an online interactive learning platform and in-person sessions.",
    factWeeks: "12-week structured program",
    factLessons: "24 lessons",
    factMix: "6 × “3+1” hybrid cycles = 18 online interactive micro-lessons + 6 in-person seminars/reviews",
    factOnlineDuration: "30–40 min per online lesson",
    factInPersonDuration: "60–90 min per in-person session",
    factFrequency: "2 lessons per week",
    factSupport: "Discord TA support",
    heroPlatform: "Interactive Learning Platform",
    heroVideo: "Micro-video",
    heroLessonList: "Cycle plan",
    heroMastery: "Mastery progress",
    heroTarget: "Understanding real problems",
    heroSeminar: "In-person seminar & review",
    overviewTitle: "Program Overview & Structure",
    overviewIntro: "The 12-week program comprises 24 lessons across six two-week cycles. Students complete two lessons per week. Each cycle includes three online interactive micro-lessons and one in-person seminar and review.",
    loopTitle: "The 3+1 hybrid learning cycle",
    loopOnline: "Online interactive micro-lessons",
    loopOnlineDetail: "Students complete three online lessons in sequence, learning new concepts, applying them in exercises, and checking their understanding.",
    loopInPerson: "In-person seminar and review",
    loopInPersonDetail: "Each cycle concludes with an in-person seminar and review. Between sessions, teaching assistants answer questions on Discord as students work through the cycle.",
    methodTitle: "Teaching Methodology & Interactive Platform",
    methodIntro: "Each cycle combines instruction, hands-on practice, and feedback so students can apply what they learn to their projects.",
    method1Title: "Watch short videos",
    method1: "Each micro-lesson includes two to three 5–8 minute videos that explain a concept or demonstrate a technique.",
    method2Title: "Complete guided exercises",
    method2: "Spend 15–20 minutes on guided interactive tasks that apply the lesson to a practical scenario.",
    method3Title: "Demonstrate mastery",
    method3: "Get immediate feedback on a short quiz and unlock the next stage after meeting the lesson objectives.",
    method4Title: "Attend the in-person seminar",
    method4: "Review the cycle’s material, present project progress, and use peer feedback to make revisions.",
    method5Title: "Ask a teaching assistant",
    method5: "Post questions on Discord whenever you get stuck between sessions for teaching assistant support.",
    previewTitle: "Platform concept preview",
    previewIntro: "Try a sample quiz to see immediate feedback, track mastery progress, and unlock the next lesson.",
    portalLabel: "SIA Lab Learning Platform",
    progressTitle: "Mastery progress",
    syllabusTitle: "Curriculum & Syllabus",
    syllabusSummary: "The 24 lessons begin with requirements discovery and a mini product requirements document (PRD) in Cycle 1. Students progress through prototyping, implementation, and testing, then deliver, test with real users, and present a capstone project in Cycle 6.",
    backgroundTitle: "Program Background & Rationale",
    backgroundIntro: "The training camp gives students a structured way to turn their own ideas into working applications. They begin by understanding real user needs, then define the problem, plan features, and develop, test, and refine their projects.",
    problem1Title: "Syntax without application",
    problem1: "Extended syntax practice can delay the point at which students apply what they learn to a problem they want to solve.",
    problem2Title: "Difficulty debugging and integrating AI-generated code",
    problem2: "AI can generate code snippets quickly. Students need practice diagnosing errors and integrating those pieces into a maintainable application.",
    problem3Title: "Limited feedback in video-based learning",
    problem3: "Long videos with few opportunities for practice or timely feedback make it difficult for students to assess their understanding.",
    outcomesTitle: "What students take away",
    outcome1Title: "A deployed application",
    outcome1: "A working application students can share via a public link.",
    outcome2: "A concise record of user needs, feature scope, and acceptance criteria.",
    outcome3Title: "Debugging and verification methods",
    outcome3: "Methods for isolating bugs, verifying fixes, and checking whether the application meets its requirements.",
    outcome4Title: "A capstone presentation",
    outcome4: "A live demonstration of the application and an explanation of the project’s goals at Demo Day.",
    datesTitle: "Program dates and fees will be announced.",
    enrollIntro: "Parents and students can use the form to register interest or email SIA Lab with questions about the program and enrollment.",
    mailSubject: "Vibe Coding Interactive Learning Training Camp interest form",
    mailIntro: "Hello, I’d like to register interest in the Vibe Coding Interactive Learning Training Camp.",
    organization: "Social Intelligence and AI Lab (SIA Lab)",
    skip: "Skip to main content", navLabel: "Main navigation",
    switchText: "中文", switchLabel: "切换到中文", switchLang: "zh-CN",
    loopAlt: "Three online micro-lessons, followed by a mastery unlock and an in-person session, then the next cycle. Teaching assistant support on Discord between sessions.",
    loopOnline1: "Micro-lesson 1", loopOnline2: "Micro-lesson 2", loopOnline3: "Micro-lesson 3", loopUnlock: "Mastery unlock",
    loopMeeting: "In-person", loopNext: "Next cycle", loopSupport: "TA support on Discord between sessions",
    portalLesson: "Lesson 2 · 35-minute online lesson",
    askTa: "Ask a TA on Discord", taTip: "In the course, this opens your class Discord channel.",
    videoLabel: "Video 2 of 3 · 6 min",
    video1: "Video 1", video2: "Video 2", video3: "Video 3", exercise: "Exercise", quiz: "Quiz",
    locked: "Pass the quiz to unlock the next lesson", unlocked: "Next lesson unlocked",
    quizTitle: "Quick check", quizQuestion: "Which is the best MVP for a school-club sign-up app?",
    quizA: "Start with chat, points, and personalized club recommendations.", quizB: "Let students browse a club list and submit a sign-up.", quizC: "Show club logos and leave sign-ups for later.",
    quizWide: "Try again. Chat and points can wait until students can sign up.",
    quizCore: "Correct! Browsing and signing up cover the core need.",
    quizNarrow: "Try again. Logos help students recognize clubs, but they still need a way to sign up.",
    journeyLabel: "Six learning cycles", tabsLabel: "Syllabus cycles", allLessons: "All 24 lessons",
    cycle: "Cycle {n}", weeks: "Weeks {start}–{end}", lesson: "L{n}",
    online: "Online (30–40 min)", inPerson: "In-person (60–90 min)",
    short1: "User needs", short2: "Prototype", short3: "Systems & data", short4: "APIs & launch", short5: "Testing & planning", short6: "Capstone",
    cycle1: "User Insights & Requirements Definition", cycle2: "AI Coding Workflow & Interactive Prototype", cycle3: "System Thinking, Data Flow & Persistence",
    cycle4: "Accounts, External/AI APIs & Live Deployment", cycle5: "Verification, Complex Debugging & Capstone Planning", cycle6: "Capstone Build, Real-User Testing & Demo Day",
    lesson1: "Vibe Coding & Real Problems", lesson2: "User Flows & MVP Scope", lesson3: "Mini PRD & Acceptance Criteria", lesson4: "In-Person: Requirements Review",
    lesson5: "Setup & First Build", lesson6: "Modular UI Iteration", lesson7: "Project Structure & Frontend Debugging", lesson8: "In-Person: Prototype Usability Swap",
    lesson9: "Frontend/Backend/API Mental Model", lesson10: "Data Modeling & CRUD Persistence", lesson11: "States & Edge Cases", lesson12: "In-Person: Architecture & Data-Flow Review",
    lesson13: "Auth, Access Isolation & Privacy", lesson14: "External & AI APIs + Secret Hygiene", lesson15: "Git Rollback & Public Deployment", lesson16: "In-Person: Live URL & Security Checkup",
    lesson17: "Testing Against Acceptance Criteria", lesson18: "Minimal Repro & Breaking AI Debug Loops", lesson19: "Capstone Proposal & 2-Week Plan", lesson20: "In-Person: Capstone Scope Review",
    lesson21: "End-to-End Core Flow", lesson22: "Real-User Testing & Iteration", lesson23: "Polish & 3-Minute Demo Prep", lesson24: "In-Person: Demo Day & Wrap-up",
    outcome2Title: "A one-page mini PRD",
    nameLabel: "Parent or student name", namePlaceholder: "Enter a name", roleLabel: "Role", selectRole: "Select a role", parent: "Parent", student: "Student",
    gradeLabel: "Student grade", selectGrade: "Select a grade range", middle: "Grades 6–8 (middle school)", high: "Grades 9–12 (high school)",
    emailLabel: "Email", emailPlaceholder: "Enter an email address", preferredLabel: "Preferred language", preferredZh: "中文", preferredEn: "English",
    noteLabel: "An idea the student would love to build (optional)", notePlaceholder: "Tell us a little about the idea…",
    privacy: "We only use your information to reply about the program.", submit: "Submit interest", sending: "Submitting…",
    nameError: "Enter a parent or student name.", emailError: "Enter a valid email address.", validationStatus: "Check the highlighted fields.",
    mailStatus: "Your email app should open. If it doesn’t, write to hello@sialab.org.",
    sentStatus: "We’ve received your interest form. Thank you!", failedStatus: "Your form couldn’t be submitted. Try again or write to hello@sialab.org.",
    mailNote: "An idea the student would love to build", mailChinese: "Chinese", mailEnglish: "English", empty: "Not provided",
  },
};

const loopNodes = ["loopOnline1", "loopOnline2", "loopOnline3", "loopUnlock", "loopMeeting"];

function loopMarkup(vertical) {
  const prefix = vertical ? "loop-mobile" : "loop-wide";
  const nodeWidth = vertical ? 210 : 156;
  const width = vertical ? 320 : 1024;
  const supportY = vertical ? 385 : 147;
  const nodes = loopNodes.map((key, index) => {
    const x = vertical ? 18 : 18 + index * 208;
    const y = vertical ? 10 + index * 69 : 10;
    const arrow = index === loopNodes.length - 1 ? "" : vertical
      ? `<path d="M${x + 105} ${y + 42}v22" marker-end="url(#${prefix}-arrow)"/>`
      : `<path d="M${x + nodeWidth} 31h42" marker-end="url(#${prefix}-arrow)"/>`;
    return `<g class="loop-node loop-node-${index}"><rect x="${x}" y="${y}" width="${nodeWidth}" height="42" rx="11"/>
      <text x="${x + nodeWidth / 2}" y="${y + 27}" data-i18n="${key}"></text></g>${arrow}`;
  }).join("");
  const returnPath = vertical ? "M228 307h46v-82m0-113V31h-39" : "M928 52v57H599m-174 0H96V59";
  return `<svg class="loop-diagram ${prefix}" viewBox="0 0 ${width} ${supportY + 56}" role="img" data-i18n-aria="loopAlt">
    <defs><marker id="${prefix}-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="m0 0 8 4-8 4z"/></marker></defs>
    ${nodes}
    <path class="loop-return" d="${returnPath}" marker-end="url(#${prefix}-arrow)"/>
    <text x="${vertical ? 274 : 512}" y="${vertical ? 169 : 115}" ${vertical ? 'transform="rotate(-90 274 169)"' : ""} data-i18n="loopNext"></text>
    <rect class="loop-support" x="0" y="${supportY}" width="${width}" height="46" rx="12"/>
    <text class="loop-support-label" x="${width / 2}" y="${supportY + 29}" data-i18n="loopSupport"></text>
  </svg>`;
}

const cycles = Array.from({ length: 6 }, (_, index) => index + 1);

function journeyMarkup() {
  return cycles.map(n => `<li><button type="button" data-panel="${n}" aria-controls="panel-${n}" aria-pressed="false">
    <span class="journey-cycle" data-i18n="cycle" data-n="${n}"></span>
    <span data-i18n="short${n}"></span></button></li>`).join("");
}

function tabsMarkup() {
  return [...cycles, "all"].map(n => `<button id="tab-${n}" type="button" role="tab" data-panel="${n}" aria-selected="false" tabindex="-1" aria-controls="panel-${n}" data-i18n="${n === "all" ? "allLessons" : "cycle"}" data-n="${n}"></button>`).join("");
}

function cycleMarkup(n) {
  const start = 2 * n - 1;
  const lessons = Array.from({ length: 4 }, (_, index) => {
    const number = (n - 1) * 4 + index + 1;
    const inPerson = index === 3;
    return `<li>
      <span class="lesson-number" data-i18n="lesson" data-n="${number}"></span>
      <span class="lesson-title" data-i18n="lesson${number}"></span>
      <span class="lesson-tag ${inPerson ? "in-person" : ""}" data-i18n="${inPerson ? "inPerson" : "online"}"></span>
    </li>`;
  }).join("");
  return `<section class="cycle-card">
    <p class="eyebrow" data-i18n="weeks" data-start="${start}" data-end="${start + 1}"></p>
    <h3 data-i18n="cycle${n}"></h3>
    <ul class="lesson-list">${lessons}</ul>
  </section>`;
}

function panelsMarkup() {
  return [...cycles, "all"].map(n => `<div id="panel-${n}" class="tab-panel" role="tabpanel" aria-labelledby="tab-${n}" tabindex="0" hidden>
    ${(n === "all" ? cycles : [n]).map(cycleMarkup).join("")}
  </div>`).join("");
}

function translate(language, key, values = {}) {
  return copy[language][key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

function mailtoURL(data, language) {
  const t = key => translate(language, key);
  const value = key => key ? t(key) : t("empty");
  const fields = [
    ["nameLabel", data.name], ["roleLabel", value(data.role)],
    ["gradeLabel", value(data.grade)], ["emailLabel", data.email],
    ["preferredLabel", t(data.preferredLanguage === "zh" ? "mailChinese" : "mailEnglish")],
    ["mailNote", data.note || t("empty")],
  ];
  const separator = language === "zh" ? "：" : ": ";
  const body = [t("mailIntro"), "", ...fields.map(([key, entry]) => t(key) + separator + entry)]
    .join("\n").replace(/\r\n?|\n/g, "\r\n");
  return `mailto:hello@sialab.org?subject=${encodeURIComponent(t("mailSubject"))}&body=${encodeURIComponent(body)}`;
}

function initialize() {
  const select = selector => document.querySelector(selector);
  const selectAll = selector => [...document.querySelectorAll(selector)];
  select("#loop-diagrams").innerHTML = loopMarkup(false) + loopMarkup(true);
  select("#journey").innerHTML = journeyMarkup();
  select("#syllabus-tabs").innerHTML = tabsMarkup();
  select("#syllabus-panels").innerHTML = panelsMarkup();

  let language = new URL(location.href).searchParams.get("lang") === "en" ? "en" : "zh";
  let preferredLanguageEdited = false;
  let answer = "";
  let unlocked = false;
  let formStatus = "";
  let submitting = false;
  const errors = new Map();
  const form = select("#enroll-form");
  const formButton = select("#enroll-submit");
  const preferredLanguage = select("#preferred-language");
  const answerButtons = selectAll(".quiz-options button");
  const tabs = selectAll('[role="tab"]');
  const journeyButtons = selectAll("#journey button");
  const t = key => translate(language, key);

  function renderQuiz() {
    const answers = { wide: "quizWide", core: "quizCore", narrow: "quizNarrow" };
    const feedback = select("#quiz-feedback");
    feedback.textContent = answer ? t(answers[answer]) : "";
    feedback.dataset.result = answer === "core" ? "correct" : answer ? "retry" : "";
    const progress = select("#progress");
    progress.classList.toggle("is-unlocked", unlocked);
    progress.setAttribute("aria-valuenow", unlocked ? "5" : "4");
    const status = select("#unlock-status");
    status.classList.toggle("is-unlocked", unlocked);
    status.textContent = t(unlocked ? "unlocked" : "locked");
    answerButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.answer === answer));
    });
  }

  function renderForm() {
    for (const id of ["name", "email"]) {
      const input = form.elements.namedItem(id);
      const message = select(`#${id}-error`);
      const error = errors.get(id);
      input.setAttribute("aria-invalid", String(Boolean(error)));
      message.hidden = !error;
      message.textContent = error ? t(error) : "";
    }
    select("#form-status").textContent = formStatus ? t(formStatus) : "";
    select("#form-status").dataset.error = String(["failedStatus", "validationStatus"].includes(formStatus));
    formButton.textContent = t(submitting ? "sending" : "submit");
    formButton.disabled = submitting;
  }

  function renderLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    const attributes = {
      "data-i18n": null, "data-i18n-aria": "aria-label", "data-i18n-content": "content",
      "data-i18n-placeholder": "placeholder", "data-i18n-lang": "lang",
    };
    for (const [source, target] of Object.entries(attributes)) {
      for (const element of selectAll(`[${source}]`)) {
        const value = translate(language, element.getAttribute(source), element.dataset);
        if (target) element.setAttribute(target, value);
        else element.textContent = value;
      }
    }
    select("#language-switch").lang = t("switchLang");
    if (!preferredLanguageEdited) preferredLanguage.value = language;
    renderQuiz();
    renderForm();
  }

  function activateTab(panel) {
    tabs.forEach(tab => {
      const active = tab.dataset.panel === panel;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    });
    journeyButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.panel === panel));
    });
  }

  select("#language-switch").addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
    renderLanguage();
  });

  journeyButtons.forEach(button => button.addEventListener("click", () => {
    activateTab(button.dataset.panel);
    select(`#tab-${button.dataset.panel}`).focus();
  }));
  tabs.forEach(tab => tab.addEventListener("click", () => activateTab(tab.dataset.panel)));
  select("#syllabus-tabs").addEventListener("keydown", event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0, End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    activateTab(tabs[next].dataset.panel);
    tabs[next].focus();
  });

  answerButtons.forEach(button => button.addEventListener("click", () => {
    answer = button.dataset.answer;
    unlocked ||= answer === "core";
    renderQuiz();
  }));
  select("#ta-button").addEventListener("click", event => {
    const tip = select("#ta-tip");
    tip.hidden = !tip.hidden;
    event.currentTarget.setAttribute("aria-expanded", String(!tip.hidden));
  });

  preferredLanguage.addEventListener("change", () => { preferredLanguageEdited = true; });
  form.addEventListener("input", event => {
    if (errors.delete(event.target.name)) {
      if (errors.size === 0) formStatus = "";
      renderForm();
    }
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submitting) return;
    const data = Object.fromEntries(new FormData(form));
    data.name = data.name.trim();
    data.email = data.email.trim();
    data.note = data.note.trim();
    errors.clear();
    if (!data.name) errors.set("name", "nameError");
    if (!data.email || !form.elements.email.validity.valid) errors.set("email", "emailError");
    if (errors.size) {
      formStatus = "validationStatus";
      renderForm();
      form.elements.namedItem(errors.keys().next().value).focus();
      return;
    }

    if (!ENROLL_ENDPOINT) {
      formStatus = "mailStatus";
      renderForm();
      location.href = mailtoURL(data, language);
      return;
    }

    submitting = true;
    formStatus = "sending";
    renderForm();
    try {
      const response = await fetch(ENROLL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, language }),
      });
      formStatus = response.ok ? "sentStatus" : "failedStatus";
    } catch {
      formStatus = "failedStatus";
    } finally {
      submitting = false;
      renderForm();
    }
  });

  activateTab("1");
  renderLanguage();

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.animate([{ opacity: 0.75, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], {
          duration: 300, easing: "ease-out",
        });
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    selectAll(".section h2").forEach(heading => observer.observe(heading));
  }
}

if (typeof document !== "undefined") initialize();
