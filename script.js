const WHATSAPP_NUMBER = "919993910647";

// Direct WhatsApp button from any Bento Card
function openWhatsApp(serviceName) {
  const message = `Namaste Namdeo E-Seva, mujhe "${serviceName}" ke baare mein jankari / kaam karwana hai.`;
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

  const message = `Namaste Namdeo E-Seva,\nMera naam: ${name}\nKaam / Service: ${service}\nKripaya jankari dein.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});
