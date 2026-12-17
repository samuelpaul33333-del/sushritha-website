/* ===== SETTING =====
   Paste your Formspree form link between the quotes, for example:
   var FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
   While it is empty, the form opens the visitor's email app instead. */
var FORM_ENDPOINT = "";
var CLIENT_EMAIL = "infosushritha@gmail.com";

(function () {
  var views = document.querySelectorAll(".view");
  var links = document.querySelectorAll("#menu a");
  var menu = document.getElementById("menu");
  var btn = document.querySelector(".menu-btn");

  function closeMenu() {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }

  /* Show one page at a time, based on the address (#home, #about ...) */
  function showView() {
    var id = location.hash.slice(1);
    if (id === "main") return; /* "Skip to content" link */
    var found = false;
    views.forEach(function (v) { if (v.id === id) found = true; });
    if (!found) id = "home";
    views.forEach(function (v) { v.classList.toggle("active", v.id === id); });
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    closeMenu();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);
  window.addEventListener("load", function () { window.scrollTo(0, 0); });
  showView();

  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  links.forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  document.getElementById("year").textContent = new Date().getFullYear();

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var send = form.querySelector("button");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = data.get("name").trim();
    var email = data.get("email").trim();
    var message = data.get("message").trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email and message.";
      return;
    }

    if (!FORM_ENDPOINT) {
      location.href = "mailto:" + CLIENT_EMAIL +
        "?subject=" + encodeURIComponent("Website enquiry from " + name) +
        "&body=" + encodeURIComponent(message + "\n\nName: " + name + "\nEmail: " + email);
      status.textContent = "Your email app should open. Press send there. If nothing opens, email " + CLIENT_EMAIL + ".";
      return;
    }

    send.disabled = true;
    status.textContent = "Sending...";
    fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        status.textContent = "Message sent. We will get back to you soon.";
      })
      .catch(function () {
        status.textContent = "Message not sent. Please email " + CLIENT_EMAIL + " or call us.";
      })
      .then(function () { send.disabled = false; });
  });
})();
