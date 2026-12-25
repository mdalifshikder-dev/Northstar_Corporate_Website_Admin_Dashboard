// Main corporate website interactions
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((link) =>
    link.addEventListener("click", () => nav.classList.remove("open")),
  );

// Demo contact form: stores submissions locally so the admin page can display them.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const messages = JSON.parse(
    localStorage.getItem("northstarMessages") || "[]",
  );
  messages.unshift({ ...data, date: new Date().toLocaleString(), read: false });
  localStorage.setItem("northstarMessages", JSON.stringify(messages));
  event.currentTarget.reset();
  document.getElementById("formNote").textContent =
    "Thanks! Your demo message has been saved. Open the Admin portal to view it.";
});
