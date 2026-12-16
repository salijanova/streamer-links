const copyBtn = document.getElementById("copyBtn");
const cardNumber = "8600 0000 0000 0000";

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(cardNumber);

  const originalText = copyBtn.textContent;
  copyBtn.textContent = "Nusxalandi!";
  copyBtn.style.backgroundColor = "#16a34a";

  setTimeout(() => {
    copyBtn.textContent = originalText;
    copyBtn.style.backgroundColor = "#2563eb";
  }, 2000);
});