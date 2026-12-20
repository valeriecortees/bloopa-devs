const $ = (query) => document.querySelector(query);
const all = (query) => Array.from(document.querySelectorAll(query));
const site = document.body.dataset.site;
const restaurant = site === "restaurant";
const barber = site === "barber";
const clinic = site === "clinic";
const home = site === "homecare";
const dog = site === "dog";
const hours = JSON.parse($("#hours").textContent);
const demoToggle = $(".demo-toggle");
const demoChoices = $("#demo-choices");
function openDemos(open) {
  demoChoices.hidden = !open;
  demoToggle.setAttribute("aria-expanded", String(open));
}
demoToggle.onclick = () => openDemos(demoChoices.hidden);
document.addEventListener("click", (e) => {
  if (!e.target.closest(".demo-tools")) openDemos(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !demoChoices.hidden) {
    openDemos(false);
    demoToggle.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest(".demo-tools")) openDemos(false);
});
const siteNav = $(".site-nav");
function colorNav() {
  siteNav.classList.toggle("scrolled", window.scrollY > 32);
}
addEventListener("scroll", colorNav, { passive: true });
addEventListener("pageshow", colorNav);
colorNav();
const phoneDialog = $("#call-demo");
for (const button of all("[data-phone]")) button.onclick = () => phoneDialog.showModal();
$("#switcher").onchange = (e) => location.assign(e.target.value);
window.addEventListener("pageshow", () => ($("#switcher").value = site + ".html"));
for (const button of all("[data-close]")) button.onclick = () => button.closest("dialog").close();
for (const modal of all("dialog"))
  modal.onclick = (e) => {
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    if (
      e.target === modal &&
      (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom)
    )
      modal.close();
  };
for (const filter of all("[data-course]"))
  filter.onclick = () => {
    const selection = filter.dataset.course;
    for (const button of all("[data-course]")) button.setAttribute("aria-pressed", String(filter === button));
    for (const item of all("[data-type]"))
      item.hidden = selection !== "All" && item.dataset.type !== selection;
  };
for (const button of all("[data-option]"))
  button.onclick = () => {
    for (const option of all("[data-option]")) option.setAttribute("aria-pressed", String(option === button));
    for (const [i, card] of all(".match").entries()) card.hidden = i !== Number(button.dataset.option);
  };
const photos = all("[data-pic]");
let index = 0;
function showPhoto(at) {
  index = (at + photos.length) % photos.length;
  const picture = photos[index].querySelector("img");
  $("#photo img").src = picture.src;
  $("#photo img").alt = picture.alt;
  $("#photo span").textContent = index + 1 + " / " + photos.length;
}
photos.forEach(
  (button, i) =>
    (button.onclick = () => {
      showPhoto(i);
      $("#photo").showModal();
    }),
);
$("#next").onclick = () => showPhoto(index + 1);
$("#prev").onclick = () => showPhoto(index - 1);
$("#photo").onkeydown = (e) => {
  if (e.key === "ArrowLeft") showPhoto(index - 1);
  if (e.key === "ArrowRight") showPhoto(index + 1);
};
if ($("#ask"))
  $("#ask").onclick = () => {
    $("#sent").hidden = true;
    $("#message").hidden = false;
    $("#inquire").showModal();
  };
$("#message").onsubmit = (e) => {
  e.preventDefault();
  $("#message").hidden = true;
  $("#sent").hidden = false;
};
const booking = $("#booking");
const plan = $("#plan");
const fields = plan.elements;
const { service, variant, addon, repeat } = fields;
const day = fields.namedItem("date");
const time = fields.namedItem("time");
const title = $("#book-title");
const initialTitle = title.textContent;
const pacific = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const dollars = (value) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
// Build the next 14 open dates using the business's calendar, independent of visitor time zone.
function setDates() {
  const parts = Object.fromEntries(pacific.formatToParts(new Date()).map((item) => [item.type, item.value]));
  const start = Date.UTC(+parts.year, parts.month - 1, +parts.day);
  day.replaceChildren();
  for (let i = 1; day.options.length < 14 && i < 40; i++) {
    const date = new Date(start + i * 86400000);
    if (!hours[date.getUTCDay()]) continue;
    day.add(new Option(dateFormat.format(date), date.toISOString().slice(0, 10)));
  }
}
function setTimes(duration) {
  const prior = time.value;
  const date = new Date(day.value + "T00:00:00Z");
  const [open, close] = hours[date.getUTCDay()];
  time.replaceChildren();
  const interval = restaurant || clinic ? 30 : 60;
  for (let minute = open * 60; minute + duration <= close * 60; minute += interval) {
    if (minute > open * 60 && (minute / interval + date.getUTCDate() + variant.selectedIndex) % 5 === 0)
      continue;
    const label =
      (Math.floor(minute / 60) % 12 || 12) +
      ":" +
      String(minute % 60).padStart(2, "0") +
      (minute < 720 ? " am" : " pm");
    time.add(new Option(label, label));
  }
  if ([...time.options].some((item) => item.value === prior)) time.value = prior;
  plan.querySelector("button").disabled = !time.options.length;
}
function setVisible(control, container, visible) {
  if (!control) return;
  control.disabled = !visible;
  $(container).hidden = !visible;
}
function update() {
  const choice = service.selectedIndex;
  setVisible(
    addon,
    "#extra",
    barber
      ? choice < 3 || choice === 5
      : dog
        ? choice < 4
        : home
          ? [0, 1, 3, 5].includes(choice)
          : choice !== 5,
  );
  setVisible(variant, "#variation", dog ? choice < 4 : home ? [0, 1, 2, 5].includes(choice) : true);
  setVisible(repeat, "#frequency", choice === 0);
  if (restaurant) {
    $("#estimate").textContent = variant.value + " · " + service.value + " · 90 minutes";
    setTimes(90);
    return;
  }
  let { cost, duration } = service.selectedOptions[0].dataset;
  cost = Number(cost);
  duration = Number(duration);
  if ((dog || home) && !variant.disabled) {
    const size = variant.selectedIndex;
    cost += (dog ? [0, 12, 24, 40] : [0, 25, 60, 100])[size];
    duration += size * (dog ? 15 : 30);
  }
  if (repeat && !repeat.disabled) cost *= [1, 0.85, 0.9, 0.95][repeat.selectedIndex];
  if (addon?.checked && !addon.disabled) {
    cost += Number(addon.dataset.cost);
    duration += Number(addon.dataset.duration);
  }
  const estimate =
    clinic && variant.selectedIndex === 1
      ? "Coverage check needed"
      : dollars(cost) + (clinic ? " self-pay" : home ? " per visit" : " estimated");
  $("#estimate").textContent = estimate + " · " + duration + " minutes";
  setTimes(duration);
}
function stage(id, label) {
  for (const screen of [plan, $("#recap"), $("#result")]) screen.hidden = screen.id !== id;
  title.textContent = label;
  booking.scrollTop = 0;
  title.focus({ preventScroll: true });
}
for (const button of all("[data-book]"))
  button.onclick = () => {
    if (phoneDialog.open) phoneDialog.close();
    plan.reset();
    service.selectedIndex = Number(button.dataset.book || 0);
    if (button.dataset.barber) variant.selectedIndex = Number(button.dataset.barber);
    setDates();
    update();
    booking.showModal();
    stage("plan", initialTitle);
  };
plan.onchange = (event) => {
  if (event.target !== time) update();
};
plan.onsubmit = (e) => {
  e.preventDefault();
  const extras = [];
  if (!variant.disabled) extras.push(variant.value);
  if (addon?.checked && !addon.disabled) extras.push($("#extra").textContent.split("·")[0].trim());
  if (repeat && !repeat.disabled) extras.push(repeat.value);
  const details = [
    service.selectedOptions[0].textContent.split(" · ")[0],
    ...extras,
    day.selectedOptions[0].textContent + " at " + time.value + " PT",
    restaurant ? "90 minutes" : $("#estimate").textContent,
  ];
  $("#summary").textContent = details.join("\n");
  stage("recap", "Review your " + (restaurant ? "table" : home ? "estimate" : "visit"));
};
$("#revise").onclick = () => stage("plan", initialTitle);
$("#complete").onclick = () => {
  $("#receipt").textContent = $("#summary").textContent;
  stage("result", "Demo complete");
};

const mast = $(".masthead");
if (mast) {
  const toggle = $(".brand-toggle");
  const lists = all(".brand-links details");
  function closeMenus(except) {
    for (const menu of lists) if (menu !== except) menu.open = false;
  }
  function expand(open) {
    mast.classList.toggle("expanded", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (!open) closeMenus();
  }
  toggle.onclick = () => expand(!mast.classList.contains("expanded"));
  for (const menu of lists)
    menu.addEventListener("toggle", () => {
      if (menu.open) closeMenus(menu);
    });
  document.addEventListener("click", (e) => {
    if (!mast.contains(e.target) || e.target.closest("a,[data-book],[data-phone]")) expand(false);
    else closeMenus(e.target.closest("details"));
  });
  document.addEventListener("focusin", (e) => {
    if (!mast.contains(e.target)) expand(false);
    else closeMenus(e.target.closest("details"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !mast.contains(document.activeElement)) return;
    const open = lists.find((menu) => menu.open);
    if (open) {
      open.open = false;
      open.querySelector("summary").focus();
    } else if (mast.classList.contains("expanded")) {
      expand(false);
      toggle.focus();
    }
  });
}
const motion = $(".spa-motion");
if (motion) {
  const frames = all(".spa-frame");
  const track = $(".spa-slides");
  const control = $(".spa-play");
  let showing = 0;
  let running = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;
  function schedule() {
    clearTimeout(timer);
    if (running && !document.hidden && !document.querySelector("dialog[open]"))
      timer = setTimeout(() => display(showing + 1), 3700);
  }
  function display(index) {
    showing = (index + frames.length) % frames.length;
    track.style.transform = "translateX(" + -showing * 100 + "%)";
    frames.forEach((frame, i) => {
      frame.toggleAttribute("inert", i !== showing);
      $('[data-spa-slide="' + i + '"]').setAttribute("aria-pressed", String(i === showing));
    });
    schedule();
  }
  function animate(enabled) {
    running = enabled;
    track.setAttribute("aria-live", running ? "off" : "polite");
    control.classList.toggle("paused", !running);
    control.setAttribute("aria-label", running ? "Pause slides" : "Play slides");
    schedule();
  }
  animate(running);
  display(0);
  control.onclick = () => animate(!running);
  function choose(at) {
    animate(false);
    display(at);
  }
  for (const button of all("[data-spa-slide]")) {
    const index = button.dataset.spaSlide;
    button.onclick = () =>
      choose(index === "prev" ? showing - 1 : index === "next" ? showing + 1 : Number(index));
  }
  motion.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    choose(showing + (e.key === "ArrowRight" ? 1 : -1));
    $('[data-spa-slide="' + showing + '"]').focus({ preventScroll: true });
  });
  motion.addEventListener("focusin", (e) => {
    if (e.target.closest(".spa-frame")) animate(false);
  });
  let x;
  motion.addEventListener("touchstart", (e) => (x = e.touches[0].clientX), { passive: true });
  motion.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (Math.abs(dx) > 45) choose(showing + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", schedule);
  for (const dialog of all("dialog")) dialog.addEventListener("close", schedule);
  $("[data-dismiss-offer]").onclick = () => ($(".offer-line").hidden = true);
  $(".signup").onsubmit = (e) => {
    e.preventDefault();
    $(".signup button").hidden = true;
    $(".signup input").hidden = true;
    $(".signup small").hidden = false;
  };
  const targets = all("[data-focus]");
  const panels = all(".spa-rec-item");
  for (const [idx, target] of targets.entries()) {
    target.onclick = () => {
      panels.forEach((card, i) => {
        card.hidden = i !== idx;
        targets[i].setAttribute("aria-pressed", String(i === idx));
      });
      $(".spa-rec").scrollIntoView?.({ block: "nearest" });
    };
  }
}
