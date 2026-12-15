// Mémorise la langue choisie (FR / EN)
document.querySelectorAll(".lang-switch a").forEach(function (a) {
  a.addEventListener("click", function () {
    try { localStorage.setItem("finox-lang", a.dataset.lang); } catch (e) {}
  });
});

// Formulaire de démo : validation simple, envoi vers Zoho CRM dans l'iframe cachée
(function () {
  var form = document.getElementById("demo-form");
  var ok = document.getElementById("demo-ok");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    var valid = true;
    form.querySelectorAll("input[required]").forEach(function (el) {
      el.classList.remove("error");
      if (!el.value.trim() || !el.checkValidity()) { el.classList.add("error"); valid = false; }
    });
    if (!valid) { e.preventDefault(); return; }
    setTimeout(function () { form.style.display = "none"; ok.classList.add("show"); }, 400);
  });
})();
