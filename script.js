let currentLang = localStorage.getItem("lang") || "en";

async function loadContent() {
  const res = await fetch("content.json");
  const data = await res.json();
  const langData = data[currentLang];

  document.documentElement.dir = langData.dir;

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    el.textContent = langData[key];
  });

  document.getElementById("langToggle").textContent =
    currentLang === "en" ? "AR" : "EN";
}

document.getElementById("langToggle").onclick = () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  localStorage.setItem("lang", currentLang);
  loadContent();
};

loadContent();


document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("active");
  });
});
