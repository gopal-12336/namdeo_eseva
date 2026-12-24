const WHATSAPP_NUMBER = "919993910647";
let currentLang = "hi"; // Default Hindi

// One-click Hindi <-> English Switch
function toggleLanguage() {
  currentLang = currentLang === "hi" ? "en" : "hi";
  document.documentElement.lang = currentLang;

  const btn = document.getElementById("langToggle");
  btn.textContent = currentLang === "hi" ? "English" : "हिंदी";

  // Update all text elements
  document.querySelectorAll("[data-hi][data-en]").forEach((el) => {
    el.innerHTML = el.getAttribute(`data-${currentLang}`);
  });

  // Update placeholders
  document.querySelectorAll("[data-placeholder-hi][data-placeholder-en]").forEach((input) => {
    input.placeholder = input.getAttribute(`data-placeholder-${currentLang}`);
  });
}

// Direct WhatsApp button from any Bento Card
function openWhatsApp(serviceName) {
  const message =
    currentLang === "hi"
      ? `नमस्ते नामदेव ई-सेवा, मुझे "${serviceName}" के बारे में जानकारी / काम करवाना है।`
      : `Hello Namdeo E-Seva, I need information / assistance with "${serviceName}".`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Live Service Search Filter
const searchInput = document.getElementById("serviceSearch");
const cards = document.querySelectorAll(".bento-card:not(.contact-bento)");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  cards.forEach((card) => {
    const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
    const text = card.innerText.toLowerCase();

    if (keywords.includes(query) || text.includes(query)) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleCount === 0 ? "block" : "none";
});

// Direct Inquiry Form to WhatsApp
const inquiryForm = document.getElementById("inquiryForm");
inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const service = document.getElementById("custService").value.trim();

  const message =
    currentLang === "hi"
      ? `नमस्ते नामदेव ई-सेवा,\nमेरा नाम: ${name}\nकाम / सर्विस: ${service}\nकृपया जानकारी दें।`
      : `Hello Namdeo E-Seva,\nName: ${name}\nService Needed: ${service}\nPlease share details.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});
