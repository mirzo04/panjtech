(function () {
  "use strict";

  const WHATSAPP_NUMBER = "992770770663";

  document.querySelectorAll("[data-whatsapp-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const reply = String(data.get("reply") || "").trim();
      const service = String(data.get("service") || "").trim();
      const details = String(data.get("details") || "").trim();

      const message = [
        "Hello, PANJ TECH!",
        "",
        "New project request:",
        "Name: " + name,
        "Contact: " + reply,
        "Service: " + service,
        "Project details: " + details
      ].join("\n");

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      const status = form.querySelector(".form-status");
      if (status) status.textContent = "Opening WhatsApp…";

      window.location.href = url;
    });
  });
}());
