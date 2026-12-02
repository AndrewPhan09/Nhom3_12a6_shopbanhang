document.getElementById("submitQuestion").addEventListener("click", () => {
  const textarea = document.getElementById("faqTextarea");
  if (textarea.value.trim() === "") {
    alert("Vui lòng nhập câu hỏi trước khi gửi.");
    textarea.focus();
    return;
  }
  alert("Câu hỏi của bạn đã được gửi thành công");
  location.reload();
});