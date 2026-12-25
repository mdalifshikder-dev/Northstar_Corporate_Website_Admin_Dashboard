// Admin dashboard demo. Contact submissions are read from browser localStorage.
const rows = document.getElementById("messageRows");
function loadMessages() {
  const messages = JSON.parse(
    localStorage.getItem("northstarMessages") || "[]",
  );
  document.getElementById("totalMessages").textContent = messages.length;
  document.getElementById("messageBadge").textContent = messages.length;
  if (!messages.length) {
    rows.innerHTML =
      '<tr><td colspan="5" class="empty">No messages yet. Submit the contact form on your website to test this area.</td></tr>';
    return;
  }
  rows.innerHTML = messages
    .map(
      (m, i) => `<tr>
    <td><strong>${escapeHTML(m.name)}</strong><small>${escapeHTML(m.email)}</small></td>
    <td>${escapeHTML(m.message)}</td><td>${escapeHTML(m.date)}</td>
    <td><span class="status">Received</span></td>
    <td><button class="delete-btn" data-delete="${i}">Delete</button></td></tr>`,
    )
    .join("");
}
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
rows.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  const messages = JSON.parse(
    localStorage.getItem("northstarMessages") || "[]",
  );
  messages.splice(Number(button.dataset.delete), 1);
  localStorage.setItem("northstarMessages", JSON.stringify(messages));
  loadMessages();
});
document
  .getElementById("refreshMessages")
  .addEventListener("click", loadMessages);
document.getElementById("year").textContent = new Date().getFullYear();
loadMessages();
