// ВАЖНО: перед публикацией замените адрес ниже на свою рабочую почту.
const ORDER_EMAIL = "roman.1980.n@mail.ru";

const form = document.getElementById("orderForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (ORDER_EMAIL === "YOUR_EMAIL@example.com") {
    status.textContent = "Сайт пока в режиме подготовки: сначала укажите свой адрес электронной почты в файле script.js.";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent("Заявка с сайта «Голос в текст»");
  const body = encodeURIComponent(
    "Имя: " + data.get("name") + "\n" +
    "Почта для ответа: " + data.get("email") + "\n" +
    "Услуга: " + data.get("service") + "\n\n" +
    "Описание задачи:\n" + data.get("details") + "\n\n" +
    "Файл записи можно приложить к этому письму вручную."
  );

  window.location.href = "mailto:" + ORDER_EMAIL + "?subject=" + subject + "&body=" + body;
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
