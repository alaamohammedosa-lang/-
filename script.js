// ملف JavaScript — منطق الاختبار والمؤقت والنتيجة.

/* =========================================================
// تنفيذ جزء من منطق الاختبار.
   1) إعدادات الاختبار — عدلي هذه الأشياء فقط غالبًا
// تنفيذ جزء من منطق الاختبار.
   ========================================================= */

// إعدادات الاختبار: الوقت والعنوان ورابط إرسال النتائج.
const CONFIG = {
// غيّري النص هنا لتعديل العنوان أو التعليمات.
  title: "اختبار اللغة العربية",
// غيّري النص هنا لتعديل العنوان أو التعليمات.
  subtitle: "بسم الله نبدأ، خذ نفسًا هادئًا وأجب بعناية.",

  // وقت كل سؤال بالثواني
// غيّري 30 لتغيير مدة السؤال بالثواني.
  questionTime: 30,

  // الوقت الكلي بالدقائق
// غيّري 20 لتغيير مدة الاختبار الكلية بالدقائق.
  totalTestMinutes: 20,

  // اسم المادة/الاختبار الذي سيظهر في النتائج
// تنفيذ جزء من منطق الاختبار.
  activityName: "اختبار اللغة العربية",

  // ضعي هنا رابط Google Apps Script لاحقًا إذا أردتِ إرسال النتائج
  // مثال: "https://script.google.com/macros/s/XXXX/exec"
// تنفيذ جزء من منطق الاختبار.
  resultsEndpoint: "https://script.google.com/macros/s/AKfycbylpTOmaxOnre2FB6ysvSshkAZ-wvmhjXGDSGHMvFraCPcasCcOzSUZasp0z2njymlDpg/exec"
// تنفيذ جزء من منطق الاختبار.
};


/* =========================================================
// تنفيذ جزء من منطق الاختبار.
   2) الطلاب
// تنفيذ جزء من منطق الاختبار.
   الاسم + الرمز الخاص بكل طالب
// تنفيذ جزء من منطق الاختبار.
   ========================================================= */

// قائمة الطلاب المسموح لهم بالدخول.
const STUDENTS = [
// تنفيذ جزء من منطق الاختبار.
  { name: "أحمد محمد علي", code: "AR-1001" },
// تنفيذ جزء من منطق الاختبار.
  { name: "سارة خالد حسن", code: "AR-1002" },
// تنفيذ جزء من منطق الاختبار.
  { name: "ريم عبدالله صالح", code: "AR-1003" },
// تنفيذ جزء من منطق الاختبار.
  { name: "مريم علي أحمد", code: "AR-1004" }
// تنفيذ جزء من منطق الاختبار.
];


/* =========================================================
// تنفيذ جزء من منطق الاختبار.
   3) الأسئلة
// تنفيذ جزء من منطق الاختبار.
   answer يبدأ من 0:
// تنفيذ جزء من منطق الاختبار.
   0 = الخيار الأول
// تنفيذ جزء من منطق الاختبار.
   1 = الخيار الثاني
// تنفيذ جزء من منطق الاختبار.
   2 = الخيار الثالث
// تنفيذ جزء من منطق الاختبار.
   3 = الخيار الرابع
// تنفيذ جزء من منطق الاختبار.
   ========================================================= */

// قائمة الأسئلة والإجابات الصحيحة.
const QUESTIONS = [
// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "النحو",
// نص السؤال الذي سيظهر للطالب.
    question: "ما نوع كلمة «الطالب» في الجملة: حضر الطالبُ مبكرًا؟",
// خيارات الإجابة.
    options: ["اسم", "فعل", "حرف", "صفة"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 0
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "النحو",
// نص السؤال الذي سيظهر للطالب.
    question: "أي الجمل الآتية جملة اسمية؟",
// خيارات الإجابة.
    options: ["كتبَ محمدٌ الدرسَ", "السماءُ صافيةٌ", "ذهبَ الطالبُ", "اقرأْ كتابك"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 1
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "الإملاء",
// نص السؤال الذي سيظهر للطالب.
    question: "أي الكلمات الآتية كُتبت كتابة صحيحة؟",
// خيارات الإجابة.
    options: ["مسأله", "مسألة", "مسئلة", "مساله"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 1
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "القراءة",
// نص السؤال الذي سيظهر للطالب.
    question: "ما الفكرة الأساسية من النص الجيد عادةً؟",
// خيارات الإجابة.
    options: ["فكرة بعيدة عن الموضوع", "المعنى الرئيس الذي يدور حوله النص", "أطول كلمة في النص", "آخر جملة فقط"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 1
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "المفردات",
// نص السؤال الذي سيظهر للطالب.
    question: "ما مرادف كلمة «سعيد»؟",
// خيارات الإجابة.
    options: ["حزين", "فرح", "غاضب", "متعب"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 1
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "المفردات",
// نص السؤال الذي سيظهر للطالب.
    question: "ما ضد كلمة «الهدوء»؟",
// خيارات الإجابة.
    options: ["السكون", "الراحة", "الضجيج", "الطمأنينة"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 2
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "الأساليب",
// نص السؤال الذي سيظهر للطالب.
    question: "أي جملة مما يأتي تتضمن أسلوب أمر؟",
// خيارات الإجابة.
    options: ["هل قرأت الدرس؟", "احفظْ درسك جيدًا.", "ما أجملَ السماء!", "الطالب مجتهد."],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 1
// تنفيذ جزء من منطق الاختبار.
  },

// تنفيذ جزء من منطق الاختبار.
  {
// تنفيذ جزء من منطق الاختبار.
    section: "الأساليب",
// نص السؤال الذي سيظهر للطالب.
    question: "أي علامة ترقيم تناسب نهاية السؤال؟",
// خيارات الإجابة.
    options: ["،", ".", "؟", ":"],
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: 2
// تنفيذ جزء من منطق الاختبار.
  }
// تنفيذ جزء من منطق الاختبار.
];


/* =========================================================
// تنفيذ جزء من منطق الاختبار.
   4) الكود الداخلي — لا تحتاجين لتعديله
// تنفيذ جزء من منطق الاختبار.
   ========================================================= */

// اختصار للوصول إلى عناصر HTML بالمعرّف.
const $ = id => document.getElementById(id);

// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let questions = [];
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let current = 0;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let selected = null;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let answers = [];
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let remaining = 0;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let questionTimer = null;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let totalTimer = null;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let totalRemaining = 0;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let student = null;
// متغير يحفظ حالة الاختبار ويمكن تغييره أثناء التشغيل.
let finished = false;

// تغيير النص الظاهر في الصفحة.
$("testTitle").textContent = CONFIG.title;
// تغيير النص الظاهر في الصفحة.
$("testSubtitle").textContent = CONFIG.subtitle;

// دالة تنفذ مهمة محددة في الاختبار.
function normalizeCode(code){
// إعادة نتيجة من الدالة.
  return code.trim().toUpperCase();
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function findStudent(name, code){
// تنفيذ جزء من منطق الاختبار.
  const n = name.trim().replace(/\s+/g, " ");
// تنفيذ جزء من منطق الاختبار.
  const c = normalizeCode(code);
// إعادة نتيجة من الدالة.
  return STUDENTS.find(s =>
// تنفيذ جزء من منطق الاختبار.
    s.name.trim().replace(/\s+/g, " ") === n && normalizeCode(s.code) === c
// تنفيذ جزء من منطق الاختبار.
  );
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function lockKey(code){
// إعادة نتيجة من الدالة.
  return "arabic_quiz_attempt_" + normalizeCode(code);
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function shuffle(array){
// تنفيذ جزء من منطق الاختبار.
  const arr = [...array];
// تكرار الأمر على مجموعة عناصر.
  for(let i = arr.length - 1; i > 0; i--){
// تنفيذ جزء من منطق الاختبار.
    const j = Math.floor(Math.random() * (i + 1));
// تنفيذ جزء من منطق الاختبار.
    [arr[i], arr[j]] = [arr[j], arr[i]];
// تنفيذ جزء من منطق الاختبار.
  }
// إعادة نتيجة من الدالة.
  return arr;
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function showScreen(id){
// تكرار الأمر على مجموعة عناصر.
  ["startScreen","quizScreen","resultScreen"].forEach(x => {
// تنفيذ جزء من منطق الاختبار.
    $(x).classList.toggle("hidden", x !== id);
// تنفيذ جزء من منطق الاختبار.
  });
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function backendReady(){
  return CONFIG.resultsEndpoint && !CONFIG.resultsEndpoint.includes("PASTE_APPS_SCRIPT_URL_HERE");
}

function callBackend(action, data){
  return new Promise((resolve, reject) => {
    if(!backendReady()){
      reject(new Error("لم تتم إضافة رابط Google Apps Script بعد."));
      return;
    }
    const callbackName = "quizCallback_" + Date.now() + "_" + Math.random().toString(36).slice(2);
    const script = document.createElement("script");
    const params = new URLSearchParams({ action, callback: callbackName, ...data });
    const cleanup = () => { delete window[callbackName]; script.remove(); };
    window[callbackName] = result => { cleanup(); resolve(result); };
    script.onerror = () => {
      cleanup();
      // مسار احتياطي للإرسال: يفيد عند منع المتصفح تشغيل رد JSONP.
      if(action === "submit"){
        const beacon = new Image();
        beacon.src = CONFIG.resultsEndpoint + "?" + params.toString();
        setTimeout(() => resolve({
          ok: true,
          message: "تم إرسال النتيجة إلى نظام النتائج. تحققي من البريد وجدول النتائج."
        }), 1200);
      }else{
        reject(new Error("تعذر الاتصال بنظام النتائج."));
      }
    };
    script.src = CONFIG.resultsEndpoint + "?" + params.toString();
    document.body.appendChild(script);
  });
}

async function claimRemoteAttempt(name, code){
  return await callBackend("claim", { name, code });
}

async function startQuiz(){
// تنفيذ جزء من منطق الاختبار.
  const name = $("studentName").value.trim().replace(/\s+/g, " ");
// تنفيذ جزء من منطق الاختبار.
  const code = normalizeCode($("studentCode").value);

// تغيير النص الظاهر في الصفحة.
  $("startError").textContent = "";

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(!name || !code){
// تغيير النص الظاهر في الصفحة.
    $("startError").textContent = "يرجى إدخال اسم الطالب والرمز الخاص به.";
// إعادة نتيجة من الدالة.
    return;
// تنفيذ جزء من منطق الاختبار.
  }

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(QUESTIONS.length === 0){
// تغيير النص الظاهر في الصفحة.
    $("startError").textContent = "لم تتم إضافة الأسئلة بعد.";
// إعادة نتيجة من الدالة.
    return;
// تنفيذ جزء من منطق الاختبار.
  }

// تنفيذ جزء من منطق الاختبار.
  const found = findStudent(name, code);

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(!found){
// تغيير النص الظاهر في الصفحة.
    $("startError").textContent = "الاسم والرمز غير متطابقين. تأكد من البيانات.";
// إعادة نتيجة من الدالة.
    return;
// تنفيذ جزء من منطق الاختبار.
  }

// حفظ أو قراءة منع المحاولة من نفس المتصفح.
  if(localStorage.getItem(lockKey(code))){
// تغيير النص الظاهر في الصفحة.
    $("startError").textContent = "تم استخدام هذا الرمز من قبل، ولا يمكن بدء محاولة جديدة.";
// إعادة نتيجة من الدالة.
    return;
// تنفيذ جزء من منطق الاختبار.
  }

// تنفيذ جزء من منطق الاختبار.
  student = found;
// حفظ أو قراءة منع المحاولة من نفس المتصفح.
  localStorage.setItem(lockKey(code), "started");

// تنفيذ جزء من منطق الاختبار.
  questions = shuffle(QUESTIONS).map(q => ({
// تنفيذ جزء من منطق الاختبار.
    ...q,
// خيارات الإجابة.
    options: shuffle(q.options.map((text, i) => ({
// تنفيذ جزء من منطق الاختبار.
      text,
// تنفيذ جزء من منطق الاختبار.
      correct: i === q.answer
// تنفيذ جزء من منطق الاختبار.
    })))
// تنفيذ جزء من منطق الاختبار.
  }));

// تنفيذ جزء من منطق الاختبار.
  current = 0;
// تنفيذ جزء من منطق الاختبار.
  answers = [];
// تنفيذ جزء من منطق الاختبار.
  finished = false;

// تنفيذ جزء من منطق الاختبار.
  totalRemaining = CONFIG.totalTestMinutes * 60;
// تنفيذ جزء من منطق الاختبار.
  startTotalTimer();

// تغيير النص الظاهر في الصفحة.
  $("studentLabel").textContent = "الطالب: " + student.name;
// تنفيذ جزء من منطق الاختبار.
  showScreen("quizScreen");
// تنفيذ جزء من منطق الاختبار.
  renderQuestion();
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function updateTotalTimer(){
  const minutes = Math.floor(totalRemaining / 60);
  const seconds = totalRemaining % 60;
  const label = $("totalTimerLabel");
  if(label){
    label.textContent = "الوقت الكلي: " + minutes + ":" + String(seconds).padStart(2, "0");
  }
}

function startTotalTimer(){
// إيقاف المؤقت.
  clearInterval(totalTimer);

// مؤقت ينفذ الأمر كل ثانية.
  totalTimer = setInterval(() => {
// تنفيذ جزء من منطق الاختبار.
    totalRemaining--;

// التحقق من شرط وتنفيذ التصرف المناسب.
    if(totalRemaining <= 0){
// إيقاف المؤقت.
      clearInterval(totalTimer);
// تنفيذ جزء من منطق الاختبار.
      finishQuiz();
// تنفيذ جزء من منطق الاختبار.
    }
// تنفيذ جزء من منطق الاختبار.
  }, 1000);
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function renderQuestion(){
// إيقاف المؤقت.
  clearInterval(questionTimer);

// تنفيذ جزء من منطق الاختبار.
  selected = null;
// تنفيذ جزء من منطق الاختبار.
  remaining = CONFIG.questionTime;

// تنفيذ جزء من منطق الاختبار.
  const q = questions[current];

// تغيير النص الظاهر في الصفحة.
  $("questionCounter").textContent =
// تنفيذ جزء من منطق الاختبار.
    `السؤال ${current + 1} من ${questions.length}`;

// تنفيذ جزء من منطق الاختبار.
  $("progressBar").style.width =
// تنفيذ جزء من منطق الاختبار.
    ((current / questions.length) * 100) + "%";

// تغيير النص الظاهر في الصفحة.
  $("sectionLabel").textContent = q.section || "السؤال";
// تغيير النص الظاهر في الصفحة.
  $("questionText").textContent = q.question;
// تنفيذ جزء من منطق الاختبار.
  $("options").innerHTML = "";
// تنفيذ جزء من منطق الاختبار.
  $("nextBtn").disabled = true;

// تغيير النص الظاهر في الصفحة.
  $("nextBtn").textContent =
// تنفيذ جزء من منطق الاختبار.
    current === questions.length - 1 ? "إنهاء الاختبار" : "السؤال التالي";

// تكرار الأمر على مجموعة عناصر.
  q.options.forEach((opt, i) => {
// تنفيذ جزء من منطق الاختبار.
    const btn = document.createElement("button");
// تنفيذ جزء من منطق الاختبار.
    btn.className = "option";
// تنفيذ جزء من منطق الاختبار.
    btn.type = "button";
// تغيير النص الظاهر في الصفحة.
    btn.textContent = opt.text;
// ربط حدث مثل النقر أو الضغط بزر.
    btn.addEventListener("click", () => chooseAnswer(i));
// تنفيذ جزء من منطق الاختبار.
    $("options").appendChild(btn);
// تنفيذ جزء من منطق الاختبار.
  });

// تنفيذ جزء من منطق الاختبار.
  updateTimer();

// مؤقت ينفذ الأمر كل ثانية.
  questionTimer = setInterval(() => {
// تنفيذ جزء من منطق الاختبار.
    remaining--;
// تنفيذ جزء من منطق الاختبار.
    updateTimer();

// التحقق من شرط وتنفيذ التصرف المناسب.
    if(remaining <= 0){
// إيقاف المؤقت.
      clearInterval(questionTimer);

// التحقق من شرط وتنفيذ التصرف المناسب.
      if(selected === null){
// تنفيذ جزء من منطق الاختبار.
        answers.push({
// نص السؤال الذي سيظهر للطالب.
          question: q.question,
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
          answer: "انتهى الوقت",
// تنفيذ جزء من منطق الاختبار.
          correctAnswer: q.options.find(x => x.correct)?.text || "",
// تنفيذ جزء من منطق الاختبار.
          isCorrect: false
// تنفيذ جزء من منطق الاختبار.
        });
// تنفيذ جزء من منطق الاختبار.
      }

// تنفيذ جزء من منطق الاختبار.
      nextQuestion();
// تنفيذ جزء من منطق الاختبار.
    }
// تنفيذ جزء من منطق الاختبار.
  }, 1000);
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function updateTimer(){
// تغيير النص الظاهر في الصفحة.
  $("timer").textContent = remaining + " ثانية";
// تنفيذ جزء من منطق الاختبار.
  $("timer").style.color =
// تنفيذ جزء من منطق الاختبار.
    remaining <= 5 ? "var(--danger)" : "var(--success)";
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function chooseAnswer(index){
// إعادة نتيجة من الدالة.
  if(selected !== null || finished) return;

// تنفيذ جزء من منطق الاختبار.
  selected = index;

// تكرار الأمر على مجموعة عناصر.
  [...$("options").children].forEach((btn, i) => {
// تنفيذ جزء من منطق الاختبار.
    btn.disabled = true;
// التحقق من شرط وتنفيذ التصرف المناسب.
    if(i === index) btn.classList.add("selected");
// تنفيذ جزء من منطق الاختبار.
  });

// تنفيذ جزء من منطق الاختبار.
  const q = questions[current];
// تنفيذ جزء من منطق الاختبار.
  const opt = q.options[index];

// تنفيذ جزء من منطق الاختبار.
  answers.push({
// نص السؤال الذي سيظهر للطالب.
    question: q.question,
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
    answer: opt.text,
// تنفيذ جزء من منطق الاختبار.
    correctAnswer: q.options.find(x => x.correct)?.text || "",
// تنفيذ جزء من منطق الاختبار.
    isCorrect: !!opt.correct
// تنفيذ جزء من منطق الاختبار.
  });

// تنفيذ جزء من منطق الاختبار.
  $("nextBtn").disabled = false;
// تنفيذ جزء من منطق الاختبار.
}

// دالة تنفذ مهمة محددة في الاختبار.
function nextQuestion(){
// إيقاف المؤقت.
  clearInterval(questionTimer);

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(answers.length < current + 1){
// تنفيذ جزء من منطق الاختبار.
    const q = questions[current];

// تنفيذ جزء من منطق الاختبار.
    answers.push({
// نص السؤال الذي سيظهر للطالب.
      question: q.question,
// رقم الإجابة الصحيحة: صفر للأول، واحد للثاني، وهكذا.
      answer: "انتهى الوقت",
// تنفيذ جزء من منطق الاختبار.
      correctAnswer: q.options.find(x => x.correct)?.text || "",
// تنفيذ جزء من منطق الاختبار.
      isCorrect: false
// تنفيذ جزء من منطق الاختبار.
    });
// تنفيذ جزء من منطق الاختبار.
  }

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(current < questions.length - 1){
// تنفيذ جزء من منطق الاختبار.
    current++;
// تنفيذ جزء من منطق الاختبار.
    renderQuestion();
// تنفيذ جزء من منطق الاختبار.
  }else{
// تنفيذ جزء من منطق الاختبار.
    finishQuiz();
// تنفيذ جزء من منطق الاختبار.
  }
// تنفيذ جزء من منطق الاختبار.
}

// ربط حدث مثل النقر أو الضغط بزر.
$("nextBtn").addEventListener("click", () => {
// إعادة نتيجة من الدالة.
  if(selected === null) return;
// تنفيذ جزء من منطق الاختبار.
  nextQuestion();
// تنفيذ جزء من منطق الاختبار.
});

// دالة تنفذ مهمة محددة في الاختبار.
function finishQuiz(){
// إعادة نتيجة من الدالة.
  if(finished) return;

// تنفيذ جزء من منطق الاختبار.
  finished = true;

// إيقاف المؤقت.
  clearInterval(questionTimer);
// إيقاف المؤقت.
  clearInterval(totalTimer);

// تنفيذ جزء من منطق الاختبار.
  const total = questions.length;
// تنفيذ جزء من منطق الاختبار.
  const score = answers.reduce(
// تنفيذ جزء من منطق الاختبار.
    (sum, item) => sum + (item.isCorrect ? 1 : 0), 0
// تنفيذ جزء من منطق الاختبار.
  );

// تنفيذ جزء من منطق الاختبار.
  const percent = total
// تنفيذ جزء من منطق الاختبار.
    ? Math.round((score / total) * 100)
// تنفيذ جزء من منطق الاختبار.
    : 0;

// تنفيذ جزء من منطق الاختبار.
  $("progressBar").style.width = "100%";
// تغيير النص الظاهر في الصفحة.
  $("resultName").textContent = "الطالب: " + student.name;
// تغيير النص الظاهر في الصفحة.
  $("score").textContent = `${score} / ${total}`;
// تغيير النص الظاهر في الصفحة.
  $("percent").textContent = `${percent}%`;

// التحقق من شرط وتنفيذ التصرف المناسب.
  if(percent >= 90){
// تغيير النص الظاهر في الصفحة.
    $("finalMessage").textContent =
// تنفيذ جزء من منطق الاختبار.
      "أحسنت، أداء مميز. بارك الله في جهدك وكتب لك مزيدًا من النجاح.";
// تنفيذ جزء من منطق الاختبار.
  }else if(percent >= 75){
// تغيير النص الظاهر في الصفحة.
    $("finalMessage").textContent =
// تنفيذ جزء من منطق الاختبار.
      "أحسنت، نتيجة طيبة. واصل المراجعة والتقدم.";
// تنفيذ جزء من منطق الاختبار.
  }else if(percent >= 50){
// تغيير النص الظاهر في الصفحة.
    $("finalMessage").textContent =
// تنفيذ جزء من منطق الاختبار.
      "جهد طيب، وبالمراجعة والمثابرة تستطيع الوصول إلى الأفضل.";
// تنفيذ جزء من منطق الاختبار.
  }else{
// تغيير النص الظاهر في الصفحة.
    $("finalMessage").textContent =
// تنفيذ جزء من منطق الاختبار.
      "لا تيأس، راجع دروسك وحاول مرة أخرى في فرصك القادمة. وفقك الله.";
// تنفيذ جزء من منطق الاختبار.
  }

// تنفيذ جزء من منطق الاختبار.
  showScreen("resultScreen");
// تنفيذ جزء من منطق الاختبار.
  sendResult(score, total, percent);
// تنفيذ جزء من منطق الاختبار.
}

// دالة قد تنتظر ردًا من الإنترنت.
async function sendResult(score, total, percent){
  $("sendStatus").textContent = "جارٍ إرسال النتيجة...";
  try{
    const remote = await callBackend("submit", {
      name: student.name,
      code: student.code,
      score: String(score),
      total: String(total),
      percentage: String(percent),
      answers: answers.map(item => item.isCorrect ? "صحيح" : "خطأ").join(", ")
    });
    $("sendStatus").textContent = remote.message || "تم إرسال النتيجة.";
  }catch(error){
    $("sendStatus").textContent = "تعذر إرسال النتيجة: " + error.message;
  }
}

$("startBtn").addEventListener("click", startQuiz);

// ربط حدث مثل النقر أو الضغط بزر.
$("studentCode").addEventListener("keydown", e => {
// التحقق من شرط وتنفيذ التصرف المناسب.
  if(e.key === "Enter") startQuiz();
// تنفيذ جزء من منطق الاختبار.
});

// ربط حدث مثل النقر أو الضغط بزر.
$("studentName").addEventListener("keydown", e => {
// التحقق من شرط وتنفيذ التصرف المناسب.
  if(e.key === "Enter") $("studentCode").focus();
// تنفيذ جزء من منطق الاختبار.
});
