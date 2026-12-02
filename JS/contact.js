document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Tin nhắn của bạn đã được gửi thành công");
  location.reload();
});