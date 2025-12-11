// assets/js/include.js
async function includeHTML() {
  const includeElements = document.querySelectorAll("[data-include]");

  for (let el of includeElements) {
    const file = el.getAttribute("data-include");
    try {
      const response = await fetch(file);
      if (!response.ok) {
        el.innerHTML = "Component not found: " + file;
        continue;
      }
      el.innerHTML = await response.text();
    } catch (error) {
      el.innerHTML = "Error loading component.";
      console.error("include.js error:", error);
    }
  }
}
document.addEventListener("DOMContentLoaded", includeHTML);
