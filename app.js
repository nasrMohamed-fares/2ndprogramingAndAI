const EXAMS = [
  {
    id: "ai-sec2-01",
    title: "اختبار البرمجة والذكاء الاصطناعي (نموذج 1)",
    gradeHint: "الصف الثاني الثانوي / الصف الثاني بكالوريا",
    questions: [
      {
        id: "q1",
        type: "mcq",
        text: "أي مما يلي يُعد من أبرز خصائص التعلم الآلي (Machine Learning)؟",
        options: [
          "كتابة قواعد شرطية يدوية لكل حالة دون بيانات",
          "استخلاص الأنماط وتحسين الأداء من البيانات تلقائيًا",
          "إيقاف عمل المعالج أثناء التخزين",
          "حذف قواعد البيانات بعد التدريب"
        ],
        answerIndex: 1,
        points: 2
      },
      {
        id: "q2",
        type: "mcq",
        text: "ما ناتج التعبير المنطقي في بايثون: len(['AI', 'ML', 'NLP']) == 3 ؟",
        options: ["False", "True", "Error", "3"],
        answerIndex: 1,
        points: 2
      },
      {
        id: "q3",
        type: "mcq",
        text: "في قواعد البيانات العلائقية، ما وظيفة المفتاح الأساسي (Primary Key)؟",
        options: [
          "تكرار السجلات لتسريع البحث",
          "تمييز كل سجل في الجدول بصورة فريدة ومنع التكرار",
          "تشفير ملفات الصور فقط",
          "حذف العلاقات بين الجداول"
        ],
        answerIndex: 1,
        points: 2
      },
      {
        id: "q4",
        type: "mcq",
        text: "أي أداة تُستخدم لتتبع الإصدارات ونشر صفحات الويب الثابتة للاختبارات؟",
        options: ["Git & GitHub Pages", "Paint", "Notepad فقط", "BIOS"],
        answerIndex: 0,
        points: 2
      },
      {
        id: "q5",
        type: "essay",
        text: "سؤال مقالي: اشرح بإيجاز أهمية تنظيف البيانات قبل تدريب نموذج الذكاء الاصطناعي، مع ذكر مثالين عمليين.",
        lines: 4,
        points: 4
      }
    ]
  },
  {
    id: "ict-prep3-01",
    title: "اختبار تكنولوجيا المعلومات والاتصالات (ICT - نموذج 1)",
    gradeHint: "الصف الثالث الإعدادي",
    questions: [
      {
        id: "q1",
        type: "mcq",
        text: "ما البروتوكول المسؤول عن تأمين تصفح الويب عبر التشفير؟",
        options: ["HTTP", "HTTPS", "FTP", "SMTP"],
        answerIndex: 1,
        points: 2
      },
      {
        id: "q2",
        type: "mcq",
        text: "أي مما يلي يُعد من ممارسات الأمان الرقمي السليمة؟",
        options: [
          "مشاركة كلمة المرور الأساسية في مجموعات الدردشة",
          "تفعيل المصادقة الثنائية (2FA)",
          "تجاهل تحديثات النظام الأمنية",
          "فتح مرفقات مجهولة المصدر"
        ],
        answerIndex: 1,
        points: 2
      },
      {
        id: "q3",
        type: "essay",
        text: "سؤال مقالي: اذكر فائدتين للنسخ الاحتياطي السحابي (Cloud Backup) في حماية بيانات المدرسة والطلاب.",
        lines: 3,
        points: 4
      }
    ]
  }
];

const examSelect = document.getElementById("examSelect");
const questionsContainer = document.getElementById("questionsContainer");
const examTitle = document.getElementById("examTitle");
const examMeta = document.getElementById("examMeta");
const examForm = document.getElementById("examForm");
const resultBox = document.getElementById("resultBox");

function loadSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(PLATFORM_CONFIG.STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveSubmissionLocal(record) {
  const rows = loadSubmissions();
  rows.push(record);
  localStorage.setItem(PLATFORM_CONFIG.STORAGE_KEY, JSON.stringify(rows));
}

function populateExams() {
  examSelect.innerHTML = EXAMS.map(e => `<option value="${e.id}">${e.title}</option>`).join("");
  renderExam(EXAMS[0].id);
}

function renderExam(examId) {
  const exam = EXAMS.find(e => e.id === examId) || EXAMS[0];
  const totalPoints = exam.questions.reduce((acc, q) => acc + q.points, 0);
  examTitle.textContent = exam.title;
  examMeta.textContent = `الفئة المقترحة: ${exam.gradeHint} | عدد الأسئلة: ${exam.questions.length} | الدرجة الكلية: ${totalPoints}`;

  document.getElementById("printExamTitle").textContent = exam.title;
  document.getElementById("printTotal").textContent = totalPoints;
  document.getElementById("printStudentName").textContent = document.getElementById("studentName").value.trim();
  document.getElementById("printGrade").textContent = document.getElementById("gradeLevel").value;

  questionsContainer.innerHTML = exam.questions.map((q, idx) => {
    if (q.type === "essay") {
      const linesHtml = Array.from({ length: q.lines || 4 })
        .map(() => `<div class="essay-line"></div>`)
        .join("");
      return `
        <div class="question">
          <h3>${idx + 1}. ${q.text} <span class="muted">(${q.points} درجات — يُصحّح يدويًا)</span></h3>
          <textarea class="essay-textarea" name="${q.id}" rows="${q.lines || 4}" placeholder="اكتب إجابتك هنا..."></textarea>
          <div class="essay-lines">${linesHtml}</div>
        </div>
      `;
    }
    return `
      <div class="question">
        <h3>${idx + 1}. ${q.text} <span class="muted">(${q.points} درجات)</span></h3>
        ${q.options.map((opt, oIdx) => `
          <label class="option">
            <input type="radio" name="${q.id}" value="${oIdx}" required />
            <span>${opt}</span>
          </label>
        `).join("")}
      </div>
    `;
  }).join("");
  resultBox.style.display = "none";
}

function toCsv(rows) {
  const headers = ["Timestamp", "StudentName", "Grade", "ExamId", "ExamTitle", "AutoScore", "TotalAuto", "TotalExam", "PercentageAuto", "AnswersJSON"];
  const escape = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [headers.map(escape).join(",")];
  for (const r of rows) {
    lines.push([
      r.timestamp, r.studentName, r.grade, r.examId, r.examTitle,
      r.score, r.totalAuto, r.total, r.percentage + "%", JSON.stringify(r.answers)
    ].map(escape).join(","));
  }
return "\uFEFF" + lines.join("\n");
}

function toXml(rows) {
 const esc = s => String(s ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const items = rows.map(r => `
  <submission>
    <timestamp>${esc(r.timestamp)}</timestamp>
  </submission>`).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<submissions>\n${items}\n</submissions>`;
  
    <timestamp>${esc(r.timestamp)}</timestamp>
    <studentName>${esc(r.studentName)}</studentName>
    <grade>${esc(r.grade)}</grade>
    <examId>${esc(r.examId)}</examId>
    <examTitle>${esc(r.examTitle)}</examTitle>
    <autoScore>${esc(r.score)}</autoScore>
    <totalAuto>${esc(r.totalAuto)}</totalAuto>
    <totalExam>${esc(r.total)}</totalExam>
    <percentageAuto>${esc(r.percentage)}</percentageAuto>
  </submission>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<submissions>${items}
</submissions>`;
}

function triggerDownload(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

examSelect.addEventListener("change", () => renderExam(examSelect.value));
document.getElementById("studentName").addEventListener("input", () => {
  document.getElementById("printStudentName").textContent = document.getElementById("studentName").value.trim();
});
document.getElementById("gradeLevel").addEventListener("change", () => {
  document.getElementById("printGrade").textContent = document.getElementById("gradeLevel").value;
});

document.getElementById("printExamBtn").addEventListener("click", () => {
  document.getElementById("printStudentName").textContent = document.getElementById("studentName").value.trim();
  document.getElementById("printGrade").textContent = document.getElementById("gradeLevel").value;
  window.print();
});

examForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const studentName = document.getElementById("studentName").value.trim();
  const grade = document.getElementById("gradeLevel").value;
  const exam = EXAMS.find(item => item.id === examSelect.value) || EXAMS[0];

  let score = 0;
  let totalAuto = 0;
  const total = exam.questions.reduce((acc, q) => acc + q.points, 0);
  const answers = {};

  for (const q of exam.questions) {
    if (q.type === "essay") {
      const textEl = document.querySelector(`textarea[name="${q.id}"]`);
      answers[q.id] = { type: "essay", text: textEl ? textEl.value.trim() : "" };
    } else {
      totalAuto += q.points;
      const chosen = document.querySelector(`input[name="${q.id}"]:checked`);
      const chosenIdx = chosen ? Number(chosen.value) : -1;
      answers[q.id] = {
        type: "mcq",
        chosenIndex: chosenIdx,
        chosenText: chosenIdx >= 0 ? q.options[chosenIdx] : "",
        correctIndex: q.answerIndex,
        isCorrect: chosenIdx === q.answerIndex
      };
      if (chosenIdx === q.answerIndex) score += q.points;
    }
  }

  const percentage = totalAuto > 0 ? ((score / totalAuto) * 100).toFixed(1) : "0.0";
  const record = {
    timestamp: new Date().toISOString(),
    studentName,
    grade,
    examId: exam.id,
    examTitle: exam.title,
    score,
    totalAuto,
    total,
    percentage,
    answers
  };

  saveSubmissionLocal(record);

  let webhookStatus = "تم الحفظ محليًا في المتصفح (جاهز للتصدير CSV/XML).";
  if (PLATFORM_CONFIG.SHEETS_WEBHOOK_URL) {
    try {
      await fetch(PLATFORM_CONFIG.SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      webhookStatus = "تم إرسال الإجابة والدرجة إلى ملف المتابعة المركزي (Google Sheets).";
    } catch {
      webhookStatus = "تعذر الاتصال بالملف المركزي؛ تم حفظ النتيجة محليًا.";
    }
  }

  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <strong>تم تسجيل نتيجة الطالب: ${studentName}</strong><br/>
    درجة الأسئلة الموضوعية: <strong>${score} / ${totalAuto}</strong> (${percentage}%) — الدرجة الكلية مع المقالي: <strong>${total}</strong><br/>
    <span class="muted">${webhookStatus}</span>
  `;
});

document.getElementById("downloadCsvBtn").addEventListener("click", () => {
  const rows = loadSubmissions();
  if (!rows.length) return alert("لا توجد إجابات مسجلة بعد.");
  triggerDownload(toCsv(rows), "student_exam_results.csv", "text/csv;charset=utf-8;");
});

document.getElementById("downloadXmlBtn").addEventListener("click", () => {
  const rows = loadSubmissions();
  if (!rows.length) return alert("لا توجد إجابات مسجلة بعد.");
  triggerDownload(toXml(rows), "student_exam_results.xml", "application/xml;charset=utf-8;");
});

populateExams();
