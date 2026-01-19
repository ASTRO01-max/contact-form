const form = document.getElementById("registerForm");
const hint = document.getElementById("hint");

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

const emailIcon = email?.closest(".field__control")?.querySelector("i");

const ACTIVE_LINE = "#A91079";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  const right = document.querySelector(".right");

  if (container) {
    container.style.gap = "24px";
    container.style.padding = "60px 50px";
  }

  if (right) {
    right.style.alignItems = "flex-start";
  }

  updateLineColor(email);
  updateLineColor(password);
  updateLineColor(confirm);
  updateEmailUI();
});

function updateLineColor(inputEl) {
  if (!inputEl) return;
  const val = inputEl.value.trim();
  inputEl.style.borderBottomColor = val === "" ? "" : ACTIVE_LINE;
}

function setEmailIconEmpty() {
  if (!emailIcon) return;
  emailIcon.className = "fa-solid fa-circle-exclamation field__icon";
  emailIcon.style.color = ACTIVE_LINE;
}

function setEmailIconOk() {
  if (!emailIcon) return;
  emailIcon.className = "fa-regular fa-circle-check field__icon";
  emailIcon.style.color = "";
}

function isGmailOk(v) {
  const val = (v ?? "").trim().toLowerCase();
  return val !== "" && val.endsWith("@gmail.com");
}

function updateEmailUI() {
  if (!email) return;

  updateLineColor(email);

  const val = email.value;
  if (isGmailOk(val)) setEmailIconOk();
  else setEmailIconEmpty();
}

[email, password, confirm].forEach((inp) => {
  if (!inp) return;

  inp.addEventListener("input", () => {
    updateLineColor(inp);
    if (inp === email) updateEmailUI();
  });

  inp.addEventListener("blur", () => {
    updateLineColor(inp);
    if (inp === email) updateEmailUI();
  });
});

function toggleInputType(input, btn) {
  if (!input || !btn) return;

  if (input.type === "password") {
    input.type = "text";
    btn.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  } else {
    input.type = "password";
    btn.innerHTML = '<i class="fa-regular fa-eye"></i>';
  }
}

if (togglePassword) {
  togglePassword.addEventListener("click", () => toggleInputType(password, togglePassword));
}
if (toggleConfirm) {
  toggleConfirm.addEventListener("click", () => toggleInputType(confirm, toggleConfirm));
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    hint.textContent = "";
    hint.style.color = "";

    const emailVal = email?.value ?? "";
    if (!isGmailOk(emailVal)) {
      updateEmailUI();
      hint.textContent = "Email @gmail.com bilan tugashi kerak!";
      return;
    }

    if (password.value !== confirm.value) {
      hint.textContent = "Parol va tasdiqlash paroli bir xil emas!";
      return;
    }

    if (password.value.length < 6) {
      hint.textContent = "Parol kamida 6 ta belgidan iborat bo‘lsin!";
      return;
    }

    hint.style.color = "green";
    hint.textContent = "Muvaffaqiyatli saqlandi ✅";
  });
}
