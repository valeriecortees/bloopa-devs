const $ = (selector) => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const nav = $("nav");
const menu = $(".hamburger");
const dialog = $("dialog");
const form = $("#inquiry");
const review = $("#review");
let lenis = null;
// The form and navigation work immediately, before optional smooth scrolling is ready.
function enableMotion() {
  if (reduced.matches || !window.Lenis || lenis) return;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.175,
    wheelMultiplier: 1.24,
    anchors: {
      // Resolve after resizes, matching the fixed navigation and room for Bloopa.
      get offset() {
        return -$("header").offsetHeight - 40;
      },
    },
    allowNestedScroll: true,
  });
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
});
const header = $("header");
function onScroll() {
  header.classList.toggle("past", scrollY > 12);
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.open) {
    if (nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  }
});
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
        ? "Suggest a time to discuss your website, budget and timeline with our team. We’ll confirm the 15-minute call by email."
        : preview
          ? "Tell us a little about your business. You’ll review and send an email to our team. No commitment."
          : "Review your message, then send it by email to our team.";
      $("#time").hidden = $("#time").disabled = !call;
      $("#zone").textContent = "Your time zone · " + zone.replaceAll("_", " ");
      const today = new Date();
      fields.day.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      $("#prompt").textContent = question
        ? "What would you like to know?"
        : call
          ? "What would you like to discuss? (optional)"
          : intent === "the Bloopa beta"
            ? "What would you like Bloopa to help with? (optional)"
            : intent === "monthly site care"
              ? "What updates do you need most often? (optional)"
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
  const subject = "Sova · " + $("#dialog-title").textContent + " — " + data.company;
  const message = ["Hi Sova team,", "", subject, "From: " + data.person, "Reply to: " + data.email];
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
  const project = Array.from(document.querySelectorAll("[data-example]")).find(
    (tile) => tile.getAttribute("href") === example + ".html",
  );
  $("[data-intent=Preview]").click();
  const chosen = new URLSearchParams(location.search).get("tier");
  if (["Starter", "Growth", "Pro"].includes(chosen))
    fields.notes.value = "I tried the Sunnyday " + chosen + " demo. I’d like to see how it would work for my business.";
  if (project) fields.notes.value = "I liked your " + project.dataset.example.toLowerCase() + " demo. ";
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

// Rotate just one site at a time. Manual navigation hands timing to the reader.
function setupShowcase(root) {
  const track = root.querySelector(".reel-track");
  const slides = Array.from(track.children);
  const caption = root.querySelector(".reel-caption");
  const picks = Array.from(root.querySelectorAll("[data-slide]"));
  const play = root.querySelector(".playback");
  const frame = root.querySelector(".browser-frame");
  let current = 0,
    paused = reduced.matches,
    inside = false,
    visible = true,
    timer;
  function schedule() {
    clearTimeout(timer);
    if (visible && !paused && !inside && !document.hidden) timer = setTimeout(() => show(current + 1), 2000);
  }
  function pause(next) {
    paused = next;
    play.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    play.querySelector("path").setAttribute("d", paused ? "M7 5l11 7-11 7Z" : "M8 5v14M16 5v14");
    caption.setAttribute("aria-live", paused ? "polite" : "off");
    schedule();
  }
  function show(index, manual = false) {
    if (manual) pause(true);
    const last = current;
    current = (index + slides.length) % slides.length;
    // Wrap with a single slide transition instead of rewinding the entire strip.
    for (const [i, slide] of slides.entries()) {
      slide.inert = i !== current;
      picks[i].setAttribute("aria-pressed", String(i === current));
      caption.children[i].hidden = i !== current;
    }
    if (current !== last) {
      const direction = index < last ? -1 : 1;
      for (const [i, slide] of slides.entries()) {
        for (const anim of slide.getAnimations?.() || []) anim.cancel();
        slide.style.visibility = i === current ? "visible" : "hidden";
        if (!reduced.matches && (i === current || i === last) && slide.animate) {
          slide.animate(
            [
              {
                transform: "translateX(" + (i === current ? direction * 100 : 0) + "%)",
                visibility: "visible",
              },
              {
                transform: "translateX(" + (i === current ? 0 : -direction * 100) + "%)",
                visibility: "visible",
              },
            ],
            { duration: 300, easing: "cubic-bezier(.2,.74,.19,1)" },
          );
        }
      }
    }
    schedule();
  }
  play.onclick = () => pause(!paused);
  for (const button of root.querySelectorAll("[data-dir]"))
    button.onclick = () => show(current + Number(button.dataset.dir), true);
  picks.forEach((button, i) => (button.onclick = () => show(i, true)));
  // A resting mouse shouldn't prevent autoplay. Freeze the target during a press.
  frame.addEventListener("pointerdown", () => {
    inside = true;
    schedule();
  });
  for (const event of ["pointerup", "pointercancel"]) window.addEventListener(event, () => {
    if (!inside) return;
    inside = false;
    schedule();
  });
  frame.addEventListener("mouseleave", () => {
    inside = false;
    schedule();
  });
  root.addEventListener("focusin", (e) => {
    if (e.target !== play && e.target.matches(":focus-visible")) pause(true);
  });
  root.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    show(current + (e.key === "ArrowRight" ? 1 : -1), true);
    picks[current].focus({ preventScroll: true });
  });
  // Horizontal trackpad swipes move one site. Leave vertical wheel gestures to the page.
  let wheelTime = 0,
    amount = 0,
    moved = false;
  frame.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.25) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.timeStamp - wheelTime > 160 || Math.sign(amount) !== Math.sign(event.deltaX)) {
        amount = 0;
        moved = false;
      }
      wheelTime = event.timeStamp;
      amount += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
      if (!moved && Math.abs(amount) > 25) {
        moved = true;
        show(current + Math.sign(amount), true);
      }
    },
    { passive: false },
  );
  let origin;
  frame.addEventListener(
    "touchstart",
    (e) => {
      origin = e.touches.length === 1 ? e.touches[0] : null;
      inside = true;
      schedule();
    },
    { passive: true },
  );
  function endSwipe(e) {
    if (origin && e.type === "touchend") {
      const x = origin.clientX - e.changedTouches[0].clientX,
        y = origin.clientY - e.changedTouches[0].clientY;
      if (Math.abs(x) > 24 && Math.abs(x) > Math.abs(y) * 1.3) show(current + Math.sign(x), true);
    }
    inside = false;
    origin = null;
    schedule();
  }
  frame.addEventListener("touchend", endSwipe, { passive: true });
  frame.addEventListener("touchcancel", endSwipe, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", () => {
    if (reduced.matches) pause(true);
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(frame);
  pause(paused);
}
if ($(".showcase")) setupShowcase($(".showcase"));

const drafts = {
  hours: [
    "We’re staying open until 8 on Fridays.",
    "I’ve drafted new hours for your contact page.",
    "Friday · 9 am – 8 pm",
  ],
  menu: [
    "Add a $5 iced matcha to our drinks.",
    "I’ve added it to a draft of the drinks menu.",
    "Iced matcha · $5",
  ],
  notice: [
    "Let people know we’re closed on July 4.",
    "I’ve drafted a notice for the top of your site.",
    "We’ll be closed on July 4.",
  ],
};
for (const pick of document.querySelectorAll("[data-draft]")) {
  pick.onclick = () => {
    const [request, reply, draft] = drafts[pick.dataset.draft];
    for (const other of document.querySelectorAll("[data-draft]"))
      other.setAttribute("aria-pressed", String(other === pick));
    $(".sample-chat").textContent = request;
    $(".sample-reply span").textContent = reply;
    $(".sample-draft span").textContent = draft;
    if (!reduced.matches)
      $(".dash-example").animate?.(
        [
          { opacity: 0.3, transform: "translateY(7px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 340 },
      );
  };
}
const planButtons = document.querySelectorAll("[data-plan]");
planButtons.forEach((button, i) =>
  button.addEventListener("click", () => {
    planButtons.forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
    document.querySelectorAll(".schedule-plan").forEach((panel, index) => {
      panel.hidden = index !== i;
    });
  }),
);

// Let the little greeting follow the pointer, including on the mirrored left edge.
// It never intercepts a click. Stop doing work once the greeting has gone away.
const peek = $(".peek");
if (peek && !reduced.matches) {
  const eyes = peek.querySelector(".peek-eyes");
  const follow = event => {
    const screen = peek.getScreenCTM();
    if (!screen) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(screen.inverse());
    const x = point.x - 314, y = point.y - 233, reach = Math.hypot(x, y, 165);
    eyes.style.transform = `translate(${x / reach * 31}px, ${y / reach * 21}px)`;
  };
  const stop = () => window.removeEventListener("pointermove", follow);
  const start = () => window.addEventListener("pointermove", follow, {passive: true});
  peek.addEventListener("animationstart", start);
  peek.addEventListener("animationend", stop);
  peek.addEventListener("animationcancel", stop);
  window.addEventListener("pageshow", event => {
    if (event.persisted) for (const animation of peek.getAnimations()) {
      animation.currentTime = 0;
      animation.play();
    }
  });
}
