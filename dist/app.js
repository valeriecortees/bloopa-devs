const $ = (selector) => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const nav = $("nav");
const menu = $(".hamburger");
const bubble = $(".bubble");
const mascot = $(".mascot");
const guide = $("#guide");
const dialog = $("dialog");
const form = $("#inquiry");
const review = $("#review");
const beta = $("#beta");
let lenis = null;
// The form and navigation work immediately, before optional smooth scrolling is ready.
function enableMotion() {
  if (reduced.matches || !window.Lenis || lenis) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.115, anchors: { offset: -8 }, allowNestedScroll: true });
  if (dialog.open) lenis.stop();
}
enableMotion();
document.addEventListener("DOMContentLoaded", enableMotion, { once: true });
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
  if (event.target.closest('a[href="faq.html#beta"]') && beta && location.pathname.endsWith("/faq.html"))
    beta.open = true;
  if (!event.target.closest(".mascot,.bubble,#guide") || event.target.closest("#guide a")) setGuide(false);
});
function revealBeta() {
  if (location.hash === "#beta" && beta) beta.open = true;
}
revealBeta();
addEventListener("hashchange", revealBeta);
const header = $("header");
const hero = $(".hero");
let last = 0;
let settle;
function onScroll() {
  header.classList.toggle("past", scrollY > 12);
  bubble.hidden = !!hero && scrollY < hero.offsetHeight * 0.72 && guide.hidden;
  if (mascot && !reduced.matches && scrollY < innerHeight) {
    const tilt = Math.max(-6, Math.min(6, (scrollY - last) * 0.22));
    mascot.style.setProperty("--tilt", tilt + "deg");
    clearTimeout(settle);
    settle = setTimeout(() => mascot.style.removeProperty("--tilt"), 140);
  }
  last = scrollY;
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();
let guideTrigger;
function setGuide(open) {
  guide.hidden = !open;
  for (const btn of [bubble, mascot].filter(Boolean)) btn.setAttribute("aria-expanded", String(open));
  if (open) {
    setMenu(false);
    guide.querySelector("button").focus({ preventScroll: true });
  }
}
for (const btn of [mascot, bubble].filter(Boolean))
  btn.onclick = () => {
    guideTrigger = btn;
    setGuide(guide.hidden);
  };
function closeGuide() {
  setGuide(false);
  guideTrigger?.focus({ preventScroll: true });
}
$("#guide .close").onclick = closeGuide;
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.open) {
    if (!guide.hidden) closeGuide();
    if (nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  }
});
const filters = document.querySelectorAll("[data-filter]");
for (const button of filters) {
  button.addEventListener("click", () => {
    for (const tab of filters) tab.setAttribute("aria-pressed", String(tab === button));
    for (const tile of document.querySelectorAll(".tile")) {
      tile.hidden = button.dataset.filter !== "0" && tile.dataset.category !== button.dataset.filter;
    }
  });
}
const fields = form.elements;
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "local time";
const recipients = "valcortes@berkeley.edu,qdecast1@jh.edu";
let intent;
function edit() {
  dialog.setAttribute("aria-labelledby", "dialog-title");
  review.hidden = true;
  form.hidden = false;
  dialog.scrollTop = 0;
  fields.person.focus({ preventScroll: true });
}
document.querySelectorAll("[data-intent]").forEach(
  (button) =>
    (button.onclick = () => {
      if (!guide.hidden) closeGuide();
      if (intent && intent !== button.dataset.intent) fields.notes.value = "";
      intent = button.dataset.intent;
      const call = intent === "Call";
      const preview = intent === "Preview";
      const question = intent === "Question";
      $("#dialog-title").textContent = call
        ? "Book a free call"
        : preview
          ? "Get a free preview"
          : question
            ? "Ask us anything"
            : "Ask about " + intent;
      $("#explain").textContent = call
        ? "Propose a time for a 15-minute intro. Send your request by email and we’ll confirm a time with you."
        : preview
          ? "Tell us a little about your business. You’ll review and send an email to both founders. No commitment."
          : "Review your message, then send it by email to Val and Roice.";
      $("#time").hidden = $("#time").disabled = !call;
      $("#zone").textContent = "Your time zone · " + zone.replaceAll("_", " ");
      const today = new Date();
      fields.day.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      $("#prompt").textContent = question
        ? "What would you like to know?"
        : call
          ? "Anything we should know? (optional)"
          : "What should customers be able to do on your site? (optional)";
      fields.notes.required = question;
      dialog.showModal();
      edit();
      lenis?.stop();
    }),
);
dialog.onclose = () => lenis?.start();
dialog.onclick = (e) => {
  const b = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
  )
    dialog.close();
};
$("dialog .close").onclick = () => dialog.close();
form.oninput = () => {
  fields.hour.setCustomValidity("");
  fields.notes.setCustomValidity("");
};
form.onsubmit = (event) => {
  event.preventDefault();
  const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
  const call = intent === "Call";
  const appointment = call ? new Date(data.day + "T" + data.hour) : null;
  if (
    call &&
    (!(appointment.getTime() > Date.now()) || appointment.getHours() !== Number(data.hour.slice(0, 2)))
  ) {
    fields.hour.setCustomValidity("Choose a valid time in the future.");
    return form.reportValidity();
  }
  if (intent === "Question" && !data.notes) {
    fields.notes.setCustomValidity("Please enter a question.");
    return form.reportValidity();
  }
  const subject = $("#dialog-title").textContent + " — " + data.company;
  const message = ["Hi Val and Roice,", "", subject, "From: " + data.person, "Reply to: " + data.email];
  if (call)
    message.push(
      "Preferred time: " +
        appointment.toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" }) +
        " (" +
        zone +
        ")",
      "Please confirm by email.",
    );
  if (data.notes) message.push("", data.notes);
  message.push("", "You can contact me about this request.");
  const body = message.join("\n");
  $("pre").textContent = body;
  $("#mail").href =
    "mailto:" + recipients + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  $("#gmail").href =
    "https://mail.google.com/mail/?" +
    new URLSearchParams({ view: "cm", fs: "1", to: recipients, su: subject, body });
  $("#review [role=status]").textContent = "";
  form.hidden = true;
  review.hidden = false;
  dialog.setAttribute("aria-labelledby", "review-title");
  dialog.scrollTop = 0;
  $("#mail").focus({ preventScroll: true });
};
$("#edit").onclick = edit;
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText("To: " + recipients + "\n" + $("pre").textContent);
    $("#review [role=status]").textContent = "Request and email addresses copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("pre"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("#review [role=status]").textContent = "Select Copy to copy the highlighted request.";
  }
};

if (location.hash === "#preview") {
  const example = new URLSearchParams(location.search).get("example");
  const project = Array.from(document.querySelectorAll(".tile")).find(
    (tile) => tile.getAttribute("href") === example + ".html",
  );
  $("[data-intent=Preview]").click();
  if (project)
    fields.notes.value = "I liked your " + project.querySelector("h3").textContent.toLowerCase() + " demo. ";
  history.replaceState(null, "", location.pathname);
}
