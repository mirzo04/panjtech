(function () {
  "use strict";

  const WHATSAPP_NUMBER = "992770770663";
  const labels = {
    ru: {
      greeting: "Здравствуйте, PANJ TECH!",
      heading: "Новая заявка на проект:",
      name: "Имя",
      contact: "Контакт",
      service: "Услуга",
      details: "Описание проекта",
      opening: "Открываем WhatsApp…"
    },
    en: {
      greeting: "Hello, PANJ TECH!",
      heading: "New project request:",
      name: "Name",
      contact: "Contact",
      service: "Service",
      details: "Project details",
      opening: "Opening WhatsApp…"
    },
    tj: {
      greeting: "Салом, PANJ TECH!",
      heading: "Дархости нави лоиҳа:",
      name: "Ном",
      contact: "Тамос",
      service: "Хизмат",
      details: "Тавсифи лоиҳа",
      opening: "WhatsApp кушода мешавад…"
    }
  };

  document.querySelectorAll("[data-whatsapp-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const reply = String(data.get("reply") || "").trim();
      const service = String(data.get("service") || "").trim();
      const details = String(data.get("details") || "").trim();
      const lang = document.documentElement.lang || "ru";
      const text = labels[lang] || labels.ru;

      const message = [
        text.greeting,
        "",
        text.heading,
        text.name + ": " + name,
        text.contact + ": " + reply,
        text.service + ": " + service,
        text.details + ": " + details
      ].join("\n");

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      const status = form.querySelector(".form-status");
      if (status) status.textContent = text.opening;
      window.location.href = url;
    });
  });
}());
