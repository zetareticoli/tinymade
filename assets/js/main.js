// tinymade — landing page interactions

(function () {
  "use strict";

  /* ---------- Light switch ---------- */

  var lightSwitch = document.querySelector("[data-switch]");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var switchTimer;

  if (lightSwitch) {
    lightSwitch.addEventListener("click", function () {
      var isOn = lightSwitch.getAttribute("aria-checked") === "true";
      lightSwitch.setAttribute("aria-checked", isOn ? "false" : "true");
      var root = document.documentElement;
      root.classList.add("is-switching");
      window.clearTimeout(switchTimer);
      switchTimer = window.setTimeout(function () { root.classList.remove("is-switching"); }, 900);
      root.classList.toggle("is-on", !isOn);
      if (themeColor) themeColor.setAttribute("content", isOn ? "#141414" : "#D9D2C8");
    });
  }

  /* ---------- Email signup ---------- */
  // Set data-endpoint on the form to a real list (Kit, Formspree, Buttondown…)
  // to send signups. Without it, the form only simulates a successful signup.

  var form = document.querySelector("[data-signup]");
  if (!form) return;

  var input = form.querySelector("input[type='email']");
  var field = form.querySelector(".field");
  var button = form.querySelector("button[type='submit']");
  var errorInvalid = document.getElementById("signup-error-invalid");
  var errorOffline = document.getElementById("signup-error-offline");
  var errorFailed = document.getElementById("signup-error-failed");
  var done = document.getElementById("signup-done");
  var buttonLabel = button.textContent;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var sending = false;

  function showError(el) {
    [errorInvalid, errorOffline, errorFailed].forEach(function (e) {
      e.hidden = e !== el;
    });
    var hasError = Boolean(el);
    field.classList.toggle("is-invalid", hasError);
    input.setAttribute("aria-invalid", hasError ? "true" : "false");
    input.setAttribute("aria-describedby", hasError ? "signup-hint " + el.id : "signup-hint");
  }

  function setSending(state) {
    sending = state;
    button.disabled = state;
    button.textContent = state ? "Sending…" : buttonLabel;
  }

  function finish() {
    setSending(false);
    form.hidden = true;
    done.hidden = false;
  }

  input.addEventListener("input", function () {
    if (field.classList.contains("is-invalid")) showError(null);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (sending) return;

    var email = input.value.trim();
    input.value = email;

    if (!EMAIL.test(email)) {
      showError(errorInvalid);
      input.focus();
      return;
    }
    if (navigator.onLine === false) {
      showError(errorOffline);
      return;
    }

    showError(null);
    setSending(true);

    var endpoint = form.getAttribute("data-endpoint");
    if (!endpoint) {
      window.setTimeout(finish, 800);
      return;
    }

    fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Request failed");
        finish();
      })
      .catch(function () {
        setSending(false);
        showError(navigator.onLine === false ? errorOffline : errorFailed);
      });
  });
})();
