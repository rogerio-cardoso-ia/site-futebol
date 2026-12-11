(function () {
  const form = document.getElementById("lead-form");
  const success = document.getElementById("form-success");
  const status = document.getElementById("form-status");
  const endpoint = (window.SITE_CONFIG && window.SITE_CONFIG.LEAD_ENDPOINT) || "";

  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function validate() {
    let ok = true;
    form.querySelectorAll("input[required]").forEach((input) => {
      const valid = input.value.trim().length > 0;
      input.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    const phone = form.elements.whatsapp.value.replace(/\D/g, "");
    if (phone.length < 10) {
      form.elements.whatsapp.classList.add("invalid");
      ok = false;
    }
    return ok;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.elements._gotcha.value) return;
    if (!validate()) {
      status.textContent = "Preencha nome e um WhatsApp válido com DDD.";
      status.classList.add("error");
      return;
    }
    status.classList.remove("error");

    const data = Object.fromEntries(new FormData(form).entries());
    delete data._gotcha;

    if (!endpoint) {
      showSuccess();
      return;
    }

    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error("Request failed");
      showSuccess();
    } catch (err) {
      status.textContent = "Não conseguimos enviar agora. Tente de novo em instantes.";
      status.classList.add("error");
      button.disabled = false;
    }
  });
})();
