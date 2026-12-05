document.getElementById("printButton")?.addEventListener("click", () => window.print());

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const toast = document.getElementById("toast");
let toastTimer = null;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const copyBtn = document.getElementById("copyEmailButton");
let copyResetTimer = null;
copyBtn?.addEventListener("click", async () => {
  const email = "fahrezakautsar9@gmail.com";
  let copied = false;
  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand("copy");
      ta.remove();
    } catch {
      copied = false;
    }
  }
  copyBtn.textContent = copied ? "Copied ✓" : email;
  clearTimeout(copyResetTimer);
  copyResetTimer = setTimeout(() => {
    copyBtn.textContent = "Copy Email";
  }, 2200);
  showToast(copied ? "Email copied: " + email : email);
});
