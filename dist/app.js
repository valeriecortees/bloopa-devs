const $ = (selector) => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const nav = $("nav");
const menu = $(".hamburger");
const bubble = $(".bubble");

const guide = $("#guide");
const dialog = $("dialog");
const form = $("#inquiry");
const review = $("#review");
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
  if (!event.target.closest(".bubble,#guide") || event.target.closest("#guide a")) setGuide(false);
});
const header = $("header");
const hero = $(".hero");
function onScroll() {
  header.classList.toggle("past", scrollY > 12);
  bubble.hidden = !!hero && scrollY < hero.offsetHeight * 0.72 && guide.hidden;
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

function setGuide(open) {
  guide.hidden = !open;
  bubble.setAttribute("aria-expanded", String(open));
  if (open) {
    setMenu(false);
    guide.querySelector("button").focus({ preventScroll: true });
  }
}
bubble.addEventListener(
  "focus",
  () => {
    bubble.style.animation = "none";
  },
  { once: true },
);
bubble.onclick = () => setGuide(guide.hidden);
function closeGuide() {
  setGuide(false);
  bubble.focus({ preventScroll: true });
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
          : intent === "the Clute beta"
            ? "What would you like Clute to help with? (optional)"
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

function setupCalculator(root) {
  const inputs = Array.from(root.querySelectorAll("input"));
  const amount = root.querySelector("output strong");
  const explanation = root.querySelector("output span:last-child");
  const usd = Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    signDisplay: "exceptZero",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  const count = Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
  function updateImpact() {
    const invalid = inputs.find((field) => !field.validity.valid);
    if (invalid) {
      amount.textContent = "—";
      explanation.textContent = invalid.validationMessage;
      return;
    }
    const [visits, price, start, end] = inputs.map((field) => field.valueAsNumber);
    const baseline = (visits * start) / 100;
    const scenario = (visits * end) / 100;
    const delta = Math.round((scenario - baseline) * price * 100) / 100;
    amount.textContent = usd.format(delta || 0);
    explanation.textContent =
      count.format(baseline) + " to " + count.format(scenario) + " bookings per month";
  }
  root.addEventListener("input", updateImpact);
  window.addEventListener("pageshow", updateImpact);
  updateImpact();
}
if ($(".calculator")) setupCalculator($(".calculator"));

// The process is an illustration, never a measure of a real download or order.
function mountJourney(root) {
  const slider = root.querySelector("input");
  const meter = root.querySelector(".meter");
  const fill = root.querySelector(".fill");
  const steps = Array.from(root.querySelectorAll(".phase"));
  let motion = 0,
    value = 0,
    started = false;
  let lastProgress = -1,
    lastStep = -1;
  function render(n) {
    value = Math.min(100, Math.max(n, 0));
    const progress = Math.round(value);
    const current = Math.max(0, Math.ceil(progress / 25) - 1);
    // Keep the eyes visible at the start and use the whole remaining track.
    fill.style.width = "calc(" + value + "% + " + 52 * (1 - value / 100) + "px)";
    if (progress !== lastProgress) {
      lastProgress = progress;
      slider.value = progress;
    }
    if (current !== lastStep) {
      lastStep = current;
      slider.setAttribute("aria-valuetext", steps[current].textContent.trim());
      for (const [i, step] of steps.entries()) step.setAttribute("aria-pressed", String(i === current));
    }
  }
  function moveTo(n, duration) {
    cancelAnimationFrame(motion);
    started = true;
    if (reduced.matches) {
      render(n);
      return;
    }
    const start = performance.now(),
      begin = value;
    function move(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const curve = duration > 1000 ? (1 - Math.cos(Math.PI * t)) / 2 : t * t * (3 - 2 * t);
      render(begin + (n - begin) * curve);
      if (t < 1) motion = requestAnimationFrame(move);
    }
    motion = requestAnimationFrame(move);
  }
  function scrub() {
    cancelAnimationFrame(motion);
    started = true;
    render(slider.valueAsNumber);
  }
  slider.addEventListener("pointerdown", scrub);
  slider.addEventListener("input", scrub);
  for (const button of steps)
    button.addEventListener("click", () => moveTo(Number(button.dataset.stage), 530));
  const replay = root.querySelector(".replay");
  replay.addEventListener("click", () => {
    if (reduced.matches) {
      moveTo(value >= 100 ? 0 : 100, 0);
      return;
    }
    render(0);
    moveTo(100, 4200);
  });
  reduced.addEventListener("change", () => {
    if (reduced.matches) moveTo(100, 0);
  });
  if (reduced.matches || !("IntersectionObserver" in window)) render(100);
  else {
    render(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          if (!started) moveTo(100, 4200);
        }
      },
      { threshold: 0.9 },
    );
    observer.observe(meter);
  }
}
if ($(".pathway")) mountJourney($(".pathway"));
