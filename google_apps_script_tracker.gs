/**
 * Google Apps Script لاستقبال إجابات الطلاب ودرجاتهم وتخزينها في ملف Google Sheets
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName("Submissions");
    if (!sheet) {
      sheet = ss.insertSheet("Submissions");
      sheet.appendRow([
        "Timestamp", "StudentName", "Grade", "ExamId",
        "ExamTitle", "AutoScore", "TotalAuto", "TotalExam", "PercentageAuto", "AnswersJSON"
      ]);
    }
    const data = JSON.parse(e.postData.contents || "{}");
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.studentName || "",
      data.grade || "",
      data.examId || "",
      data.examTitle || "",
      data.score ?? "",
      data.totalAuto ?? "",
      data.total ?? "",
      (data.percentage ?? "") + "%",
      JSON.stringify(data.answers || {})
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
