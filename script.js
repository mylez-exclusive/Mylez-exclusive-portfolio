// Keep the copyright year current without changing the page content structure.
const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}
