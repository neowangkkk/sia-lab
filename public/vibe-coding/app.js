const ENROLL_ENDPOINT = ""; // Paste a Cloudflare Worker or Formspree URL here.

const copy = {
  zh: {
    title: "Vibe Coding 互动学习训练营 | SIA Lab",
    description: "SIA Lab 面向九年级及以上学生开设的 12 周 Vibe Coding 互动学习训练营，设有 24 节课，结合线上互动微课、线下研讨与 Discord 助教支持。",
    navHero: "首页",
    navBackground: "背景",
    navSyllabus: "大纲",
    navMethod: "教学",
    navOutcomes: "收获",
    navEnroll: "报名",
    register: "报名与咨询",
    explore: "查看教学大纲",
    heroKicker: "SIA Lab 青少年 Vibe Coding 互动学习平台与训练营",
    heroTitle: "Vibe Coding 互动学习训练营",
    heroLead: "经过 24 次课，让学生能够借助人工智能开发应用，实现他们的公益及创新想法。",
    factLessons: "共 24 节课（12 周）",
    factMix: "每 3 节网课配 1 次线下研讨课",
    factFrequency: "每周 2 节课",
    factSupport: "平时通过 Discord 由助教支持",
    heroPlatform: "互动学习平台",
    heroVideo: "微课视频",
    heroLessonList: "本阶段学习安排",
    heroOnline1: "线上微课 1",
    heroOnline2: "线上微课 2",
    heroOnline3: "线上微课 3",
    heroMastery: "掌握进度",
    heroTarget: "理解真实问题",
    heroSeminar: "线下研讨与复习",
    methodTitle: "教学方式",
    methodIntro: "我们会提供一个专属的学习网站，学员使用个人用户名和密码登录后，即可观看微课视频并完成互动练习。",
    methodSchedule: "每周安排两节课；每隔三节网课，安排一次线下的研讨和复习课（线下研讨课）。",
    methodDuration: "每节线上微课 30–40 分钟，每次线下研讨课 60–90 分钟。",
    method1Title: "观看微课视频",
    method1: "每节微课包含 2–3 段视频，每段 5–8 分钟，讲解一个概念或示范一项操作。",
    method2Title: "完成互动练习",
    method2: "用 15–20 分钟完成有引导的互动任务，将所学用于实际情境。",
    method3Title: "检验掌握情况",
    method3: "通过随堂小测获得即时反馈，达到本节学习要求后解锁下一课。",
    method4Title: "参加线下研讨",
    method4: "回顾近期所学、展示项目进展，并根据同伴反馈改进。",
    method5Title: "向助教提问",
    method5: "平时有问题通过 Discord 由助教支持。",
    previewTitle: "学习网站功能示意",
    previewIntro: "试答一道随堂小测，查看即时反馈和掌握进度，体验下一课的解锁过程。",
    portalLabel: "学习网站",
    progressTitle: "掌握进度",
    syllabusTitle: "学习内容（教学大纲）",
    syllabusSummary: "24 节课从需求调研与精简产品需求文档（PRD）开始，逐步进入原型开发、系统架构、实现与测试，最后通过真实用户测试和结课展示检验所学。",
    backgroundTitle: "背景与开设初衷",
    backgroundIntro: "在过往与中学生沟通、开展 AI 互动编程的过程中，我们发现：尽管学生已经能够借助 AI 生成程序片段，但对系统整体环境、运行机制、配置设置以及安全等方面的综合理解，仍需要一次系统、完整的提升。",
    backgroundSelfStudy: "如果由学生自己在网上零散寻找视频，或借助 AI 碎片化地自学，不仅效率较低，而且信息的准确性也难以保证。",
    backgroundPurpose: "本训练营正是为了填补这一空白，帮助学生建立完整的系统认知与工程习惯，从而更有把握地将自己的创意与想法落地。",
    outcomesTitle: "学完之后，学生能带走什么",
    outcomesIntro: "掌握系统化进行 Vibe Coding 的 4 项核心要素。",
    outcome1Title: "需求拆解与问题定义能力",
    outcome1: "把模糊想法转化为清晰的场景、用户流程、边界条件与验收标准，而不是盲目向 AI 要代码。",
    outcome2Title: "系统环境、运行与配置理解",
    outcome2: "看懂并掌控开发环境、项目结构、运行机制与基础配置，从“能生成代码片段”迈向“理解整个系统”。",
    outcome3Title: "调试验证与安全意识",
    outcome3: "掌握测试验证、定位报错、识别常见安全与隐私隐患的方法，能够审慎检查并把关 AI 生成的内容。",
    outcome4Title: "可迁移的 AI 协作开发工作流",
    outcome4: "形成分步迭代、版本管理、文档记录与复盘的系统方法，具备独立推进后续新项目与新创意的底层能力。",
    datesTitle: "开课日期及费用请通过邮件询问详情。",
    enrollIntro: "家长和学生可通过表单登记意向，或发送邮件咨询课程与报名事宜。",
    eligibilityTitle: "学员背景要求",
    eligibility1: "九年级以上",
    eligibility2: "有编程经验更好，没有亦可",
    eligibility3: "对开发计算机程序及应用有浓厚兴趣",
    mailSubject: "Vibe Coding 互动学习训练营意向登记",
    mailIntro: "你好，我想登记 Vibe Coding 互动学习训练营的报名意向。",
    organization: "Social Intelligence and AI Lab (SIA Lab)",
    skip: "跳到主要内容", navLabel: "主导航",
    switchText: "English", switchLabel: "Switch to English", switchLang: "en",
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
    online: "线上 · 30–40 分钟", inPerson: "线下 · 60–90 分钟",
    journeyLabel: "六个学习阶段",
    tabsLabel: "教学大纲阶段",
    allLessons: "全部 24 课",
    stage: "阶段 {n}",
    lessonRange: "第 {start}–{end} 课",
    tabStage1: "第一阶段",
    tabStage2: "第二阶段",
    tabStage3: "第三阶段",
    tabStage4: "第四阶段",
    tabStage5: "第五阶段",
    tabStage6: "第六阶段",
    lesson: "第 {n} 课",
    short1: "用户需求", short2: "交互原型", short3: "系统与数据", short4: "API 与上线", short5: "验证与规划", short6: "结课展示",
    stageTitle1: "洞察用户与定义需求", stageTitle2: "AI 编程流程与交互原型", stageTitle3: "系统思维、数据流与持久化",
    stageTitle4: "账号、外部与 AI API、上线部署", stageTitle5: "验证、复杂问题调试与结课项目规划", stageTitle6: "结课项目开发、真实用户测试与成果展示日",
    lesson1: "Vibe Coding 与真实问题", lesson2: "用户流程与最小可行产品范围", lesson3: "精简产品需求文档与验收标准", lesson4: "线下课：需求评审",
    lesson5: "搭建环境与首次开发", lesson6: "模块化界面迭代", lesson7: "项目结构与前端调试", lesson8: "线下课：互测原型易用性",
    lesson9: "理解前端、后端与 API", lesson10: "数据建模与增删改查的持久化", lesson11: "应用状态与边界情况", lesson12: "线下课：系统架构与数据流评审",
    lesson13: "身份验证、访问隔离与隐私", lesson14: "外部与 AI API、密钥管理", lesson15: "Git 回滚与公开部署", lesson16: "线下课：上线链接与安全检查",
    lesson17: "按验收标准测试", lesson18: "最小复现与跳出 AI 调试循环", lesson19: "结课项目提案与两周计划", lesson20: "线下课：结课项目范围评审",
    lesson21: "打通端到端核心流程", lesson22: "真实用户测试与迭代", lesson23: "打磨应用并准备 3 分钟演示", lesson24: "线下课：成果展示日与课程总结",
    nameLabel: "家长或学生姓名", namePlaceholder: "请输入姓名", roleLabel: "身份", selectRole: "请选择身份", parent: "家长", student: "学生",
    gradeLabel: "学生年级", selectGrade: "请选择年级段", grade9_10: "9–10 年级", grade11_12: "11–12 年级", gradeOther: "其他（九年级以上）",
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
    description: "SIA Lab’s 12-week Vibe Coding Interactive Learning Training Camp for Grade 9+ students combines 24 lessons across online interactive micro-lessons and in-person seminars, with TA support on Discord.",
    navHero: "Home",
    navBackground: "Background",
    navSyllabus: "Curriculum",
    navMethod: "Teaching",
    navOutcomes: "Outcomes",
    navEnroll: "Enroll",
    register: "Enrollment & Inquiries",
    explore: "View the curriculum",
    heroKicker: "SIA Lab Youth Vibe Coding Training Camp & Interactive Learning Platform",
    heroTitle: "Vibe Coding Interactive Learning Training Camp",
    heroLead: "Over 24 lessons, students learn to build applications with AI to bring their public-interest and innovative ideas to life.",
    factLessons: "24 lessons over 12 weeks",
    factMix: "1 in-person seminar after every 3 online lessons",
    factFrequency: "2 lessons per week",
    factSupport: "TA support on Discord between sessions",
    heroPlatform: "Interactive Learning Platform",
    heroVideo: "Micro-video",
    heroLessonList: "Stage plan",
    heroOnline1: "Micro-lesson 1",
    heroOnline2: "Micro-lesson 2",
    heroOnline3: "Micro-lesson 3",
    heroMastery: "Mastery progress",
    heroTarget: "Understanding real problems",
    heroSeminar: "In-person seminar & review",
    methodTitle: "Teaching Methodology",
    methodIntro: "We provide a dedicated learning website. Students sign in with their own username and password to watch short micro-lesson videos and complete interactive exercises.",
    methodSchedule: "Students take two lessons per week. After every three online lessons, they attend one in-person seminar and review session.",
    methodDuration: "Online micro-lessons last 30–40 minutes each. In-person seminars last 60–90 minutes each.",
    method1Title: "Watch short videos",
    method1: "Each micro-lesson includes two to three 5–8 minute videos that explain a concept or demonstrate a technique.",
    method2Title: "Complete guided exercises",
    method2: "Spend 15–20 minutes on guided interactive tasks that apply the lesson to a practical scenario.",
    method3Title: "Demonstrate mastery",
    method3: "Get immediate feedback on a short quiz and unlock the next lesson after meeting the lesson objectives.",
    method4Title: "Attend the in-person seminar",
    method4: "Review recent material, present project progress, and use peer feedback to make revisions.",
    method5Title: "Ask a teaching assistant",
    method5: "Between sessions, teaching assistants answer questions on Discord.",
    previewTitle: "Learning website preview",
    previewIntro: "Try a sample quiz to see immediate feedback, track mastery progress, and unlock the next lesson.",
    portalLabel: "Learning Website",
    progressTitle: "Mastery progress",
    syllabusTitle: "Curriculum & Syllabus",
    syllabusSummary: "The 24 lessons begin with requirements discovery and a mini product requirements document (PRD). Students move through prototyping, system architecture, implementation, and verification before testing with real users and presenting their work at the final showcase.",
    backgroundTitle: "Program Background & Rationale",
    backgroundIntro: "In past conversations and AI-assisted coding sessions with middle and high school students, we found that students could already use AI to generate pieces of code. They still needed a fuller, more systematic understanding of the development environment, how programs run, configuration, and security.",
    backgroundSelfStudy: "Searching for videos or learning in fragments with AI can be inefficient, and the accuracy of the information students find is hard to guarantee.",
    backgroundPurpose: "This training camp fills that gap. It helps students build a complete understanding of systems and sound engineering habits, so they can turn their ideas into working results with greater confidence.",
    outcomesTitle: "What Students Take Away",
    outcomesIntro: "Students leave having mastered the four core elements of systematic Vibe Coding.",
    outcome1Title: "Breaking down requirements and defining problems",
    outcome1: "Turn a vague idea into clear scenarios, user flows, boundary conditions, and acceptance criteria before asking AI to generate code.",
    outcome2Title: "Understanding the system environment, runtime, and configuration",
    outcome2: "Learn how to work with the development environment, navigate the project structure, understand how the program runs, and manage basic configuration. Build on the ability to generate code snippets by understanding the whole system.",
    outcome3Title: "Debugging, verification, and security awareness",
    outcome3: "Test and verify behavior, locate errors, and spot common security and privacy risks when reviewing what AI generates.",
    outcome4Title: "A transferable AI-assisted development workflow",
    outcome4: "Develop a method for step-by-step iteration, version management, documentation, and review. Use it to pursue new projects and ideas independently.",
    datesTitle: "Please email us for upcoming start dates and tuition details.",
    enrollIntro: "Parents and students can use the form to register interest or email SIA Lab with questions about the program and enrollment.",
    eligibilityTitle: "Student Background",
    eligibility1: "Grade 9 and above",
    eligibility2: "Prior programming experience is a plus, but not required",
    eligibility3: "Strong interest in developing computer programs and applications",
    mailSubject: "Vibe Coding Interactive Learning Training Camp interest form",
    mailIntro: "Hello, I’d like to register interest in the Vibe Coding Interactive Learning Training Camp.",
    organization: "Social Intelligence and AI Lab (SIA Lab)",
    skip: "Skip to main content", navLabel: "Main navigation",
    switchText: "中文", switchLabel: "切换到中文", switchLang: "zh-CN",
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
    online: "Online (30–40 min)", inPerson: "In-person (60–90 min)",
    journeyLabel: "Six learning stages",
    tabsLabel: "Curriculum stages",
    allLessons: "All 24 Lessons",
    stage: "Stage {n}",
    lessonRange: "Lessons {start}–{end}",
    tabStage1: "Stage 1",
    tabStage2: "Stage 2",
    tabStage3: "Stage 3",
    tabStage4: "Stage 4",
    tabStage5: "Stage 5",
    tabStage6: "Stage 6",
    lesson: "L{n}",
    short1: "User needs", short2: "Prototype", short3: "Systems & data", short4: "APIs & launch", short5: "Testing & planning", short6: "Capstone",
    stageTitle1: "User Insights & Requirements Definition", stageTitle2: "AI Coding Workflow & Interactive Prototype", stageTitle3: "System Thinking, Data Flow & Persistence",
    stageTitle4: "Accounts, External/AI APIs & Live Deployment", stageTitle5: "Verification, Complex Debugging & Capstone Planning", stageTitle6: "Capstone Build, Real-User Testing & Demo Day",
    lesson1: "Vibe Coding & Real Problems", lesson2: "User Flows & MVP Scope", lesson3: "Mini PRD & Acceptance Criteria", lesson4: "In-Person: Requirements Review",
    lesson5: "Setup & First Build", lesson6: "Modular UI Iteration", lesson7: "Project Structure & Frontend Debugging", lesson8: "In-Person: Prototype Usability Swap",
    lesson9: "Frontend/Backend/API Mental Model", lesson10: "Data Modeling & CRUD Persistence", lesson11: "States & Edge Cases", lesson12: "In-Person: Architecture & Data-Flow Review",
    lesson13: "Auth, Access Isolation & Privacy", lesson14: "External & AI APIs + Secret Hygiene", lesson15: "Git Rollback & Public Deployment", lesson16: "In-Person: Live URL & Security Checkup",
    lesson17: "Testing Against Acceptance Criteria", lesson18: "Minimal Repro & Breaking AI Debug Loops", lesson19: "Capstone Proposal & 2-Week Plan", lesson20: "In-Person: Capstone Scope Review",
    lesson21: "End-to-End Core Flow", lesson22: "Real-User Testing & Iteration", lesson23: "Polish & 3-Minute Demo Prep", lesson24: "In-Person: Demo Day & Wrap-up",
    nameLabel: "Parent or student name", namePlaceholder: "Enter a name", roleLabel: "Role", selectRole: "Select a role", parent: "Parent", student: "Student",
    gradeLabel: "Student grade", selectGrade: "Select a grade range", grade9_10: "Grades 9–10", grade11_12: "Grades 11–12", gradeOther: "Other (Grade 9+)",
    emailLabel: "Email", emailPlaceholder: "Enter an email address", preferredLabel: "Preferred language", preferredZh: "中文", preferredEn: "English",
    noteLabel: "An idea the student would love to build (optional)", notePlaceholder: "Tell us a little about the idea…",
    privacy: "We only use your information to reply about the program.", submit: "Submit interest", sending: "Submitting…",
    nameError: "Enter a parent or student name.", emailError: "Enter a valid email address.", validationStatus: "Check the highlighted fields.",
    mailStatus: "Your email app should open. If it doesn’t, write to hello@sialab.org.",
    sentStatus: "We’ve received your interest form. Thank you!", failedStatus: "Your form couldn’t be submitted. Try again or write to hello@sialab.org.",
    mailNote: "An idea the student would love to build", mailChinese: "Chinese", mailEnglish: "English", empty: "Not provided",
  },
};

const stages = Array.from({ length: 6 }, (_, index) => index + 1);

function journeyMarkup() {
  return stages.map(n => `<li><button type="button" data-panel="${n}" aria-controls="panel-${n}" aria-pressed="false">
    <span class="journey-stage" data-i18n="stage" data-n="${n}"></span>
    <span data-i18n="short${n}"></span></button></li>`).join("");
}

function tabsMarkup() {
  return [...stages, "all"].map(n => `<button id="tab-${n}" type="button" role="tab" data-panel="${n}" aria-selected="false" tabindex="-1" aria-controls="panel-${n}" data-i18n="${n === "all" ? "allLessons" : `tabStage${n}`}"></button>`).join("");
}

function stageMarkup(n) {
  const start = (n - 1) * 4 + 1;
  const lessons = Array.from({ length: 4 }, (_, index) => {
    const number = start + index;
    const inPerson = index === 3;
    return `<li>
      <span class="lesson-number" data-i18n="lesson" data-n="${number}"></span>
      <span class="lesson-title" data-i18n="lesson${number}"></span>
      <span class="lesson-tag ${inPerson ? "in-person" : ""}" data-i18n="${inPerson ? "inPerson" : "online"}"></span>
    </li>`;
  }).join("");
  return `<section class="stage-card">
    <p class="eyebrow" data-i18n="lessonRange" data-start="${start}" data-end="${start + 3}"></p>
    <h3 data-i18n="stageTitle${n}"></h3>
    <ul class="lesson-list">${lessons}</ul>
  </section>`;
}

function panelsMarkup() {
  return [...stages, "all"].map(n => `<div id="panel-${n}" class="tab-panel" role="tabpanel" aria-labelledby="tab-${n}" tabindex="0" hidden>
    ${(n === "all" ? stages : [n]).map(stageMarkup).join("")}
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
