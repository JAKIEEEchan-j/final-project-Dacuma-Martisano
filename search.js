const FAQ_ANNOUNCEMENTS_KEY = "campusconnect_announcements";

const CAMPUS_FAQS = [
  {
    id: "faq-1",
    category: "Students",
    question: "Where can I check enrollment schedules and student records?",
    answer: "Check official notices under Announcements or visit the Registrar and Student Records (RSR) and Student Affairs Services and Development Division (SASDD).",
    linkText: "View Announcements",
    linkHref: "announcements.html"
  },
  {
    id: "faq-2",
    category: "Students",
    question: "How do I inquire about scholarships, UniFAST, or TES allowances?",
    answer: "Look for scholarship announcements and coordinate with the Students Accounts, Scholarship Aides, and Financial Assistance Office (SASAFAO) with your required ID copies.",
    linkText: "Go to Directory",
    linkHref: "directory.html"
  },
  {
    id: "faq-3",
    category: "Academics",
    question: "Where do I find academic curriculum, college, or course updates?",
    answer: "Academic advisories are posted under the Academics category in Announcements and shared through respective academic offices.",
    linkText: "Filter Academics",
    linkHref: "announcements.html"
  },
  {
    id: "faq-4",
    category: "Health Services",
    question: "Who handles medical or dental clinic concerns on campus?",
    answer: "Health advisories and clinic updates fall under Health Services through the Medical and Dental Clinic / Health Services.",
    linkText: "View Services",
    linkHref: "services.html"
  },
  {
    id: "faq-5",
    category: "Portal & Help",
    question: "How do administrators post or remove announcements?",
    answer: "Admins can log in via the Login button on the top bar, then use the Admin Post form, Delete button on cards, or Reset Defaults in the Announcements page.",
    linkText: "Admin Login",
    linkHref: "login.html"
  }
];

function getStoredAnnouncementsForSearch() {
  const raw = localStorage.getItem(FAQ_ANNOUNCEMENTS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function renderFaqAndSearch() {
  const faqListEl = document.getElementById("faq-results-list");
  const annListEl = document.getElementById("faq-announcements-list");
  const inputEl = document.getElementById("faq-search-input");
  const categoryEl = document.getElementById("faq-category-filter");

  if (!faqListEl || !annListEl) return;

  const query = inputEl ? inputEl.value.trim().toLowerCase() : "";
  const selectedCategory = categoryEl ? categoryEl.value : "All";

  const filteredFaqs = CAMPUS_FAQS.filter((faq) => {
    const catOk =
      !selectedCategory ||
      selectedCategory === "All" ||
      faq.category === selectedCategory;

    const text = `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase();
    const queryOk = !query || text.includes(query);
    return catOk && queryOk;
  });

  faqListEl.innerHTML = "";
  if (filteredFaqs.length === 0) {
    faqListEl.innerHTML =
      '<p style="color:#475569;padding:0.5rem 0;">No matching FAQs found.</p>';
  } else {
    filteredFaqs.forEach((faq) => {
      const card = document.createElement("article");
      card.className = "announcement-card";
      card.innerHTML = `
        <div class="announcement-meta">
          <span class="announcement-badge">${faq.category}</span>
          <span>FAQ</span>
        </div>
        <h3>${faq.question}</h3>
        <p>${faq.answer}</p>
        <p style="margin-top:0.6rem;">
          <a href="${faq.linkHref}" style="font-weight:600;">${faq.linkText} →</a>
        </p>
      `;
      faqListEl.appendChild(card);
    });
  }

  const allAnnouncements = getStoredAnnouncementsForSearch();
  const filteredAnns = allAnnouncements.filter((item) => {
    const catOk =
      !selectedCategory ||
      selectedCategory === "All" ||
      selectedCategory === "Portal & Help" ||
      item.category === selectedCategory;

    const text = [
      item.title || "",
      item.category || "",
      item.office || "",
      item.body || ""
    ]
      .join(" ")
      .toLowerCase();

    const queryOk = !query || text.includes(query);
    return catOk && queryOk;
  });

  annListEl.innerHTML = "";
  if (filteredAnns.length === 0) {
    annListEl.innerHTML =
      '<p style="color:#475569;padding:0.5rem 0;">No matching announcements found.</p>';
  } else {
    filteredAnns.forEach((item) => {
      const card = document.createElement("article");
      card.className = "announcement-card";
      const badge = item.office ? `${item.category} • ${item.office}` : item.category;
      card.innerHTML = `
        <div class="announcement-meta">
          <span class="announcement-badge">${badge}</span>
          <span>Posted: ${item.date || ""}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
        <p style="margin-top:0.6rem;">
          <a href="announcements.html" style="font-weight:600;">Open in Announcements →</a>
        </p>
      `;
      annListEl.appendChild(card);
    });
  }
}

function initFaqSearchPage() {
  const inputEl = document.getElementById("faq-search-input");
  const categoryEl = document.getElementById("faq-category-filter");
  const clearBtn = document.getElementById("faq-clear-btn");

  if (inputEl) inputEl.addEventListener("input", renderFaqAndSearch);
  if (categoryEl) categoryEl.addEventListener("change", renderFaqAndSearch);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (inputEl) inputEl.value = "";
      if (categoryEl) categoryEl.value = "All";
      renderFaqAndSearch();
      if (inputEl) inputEl.focus();
    });
  }

  renderFaqAndSearch();
}

window.addEventListener("storage", (event) => {
  if (event.key === FAQ_ANNOUNCEMENTS_KEY) {
    renderFaqAndSearch();
  }
});

window.addEventListener("pageshow", renderFaqAndSearch);
document.addEventListener("DOMContentLoaded", initFaqSearchPage);