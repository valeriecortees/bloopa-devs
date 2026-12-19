const modal = document.querySelector("dialog");
const booking = document.querySelector("form");
const sample = document.querySelector("#sample");
const service = booking.elements.service;
document.querySelectorAll("[data-choice]").forEach((button) => {
  button.onclick = () => {
    service.selectedIndex = Number(button.dataset.choice);
    booking.hidden = false;
    sample.hidden = true;
    modal.showModal();
  };
});
booking.onsubmit = (e) => {
  e.preventDefault();
  sample.querySelector("p").textContent =
    service.value + " · " + booking.elements.slot.value + ". This is a concept. No appointment was made.";
  booking.hidden = true;
  sample.hidden = false;
  sample.querySelector("button").focus();
};
document.querySelectorAll("[data-close]").forEach((button) => (button.onclick = () => modal.close()));
