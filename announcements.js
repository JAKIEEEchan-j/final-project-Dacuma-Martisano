const ADMIN_SESSION_KEY = "campusconnect_is_admin_logged_in";
const ANNOUNCEMENTS_STORAGE_KEY = "campusconnect_announcements";

// Listahan sa mga offices matag category
const OFFICES_BY_CATEGORY = {
  Academics: [
    "Northern Bukidnon State College Official",
    "Office of the Vice President for Academic Affairs (OVPAA)",
    "Institute for Business Management (IBM)",
    "Institute for Computer Studies (ICS)",
    "Institute for Teacher Education (ITE)",
    "Department General Education Curricula",
    "PATHFIT Office"
  ],
  Students: [
    "Student Affairs Services and Development Division (SASDD)",
    "Students Accounts, Scholarship Aides, and Financial Assistance Office (SASAFAO)",
    "Appraisal, Testing and Admission Office (ATAO)",
    "Registrar and Student Records (RSR)",
    "Kalampusan Office",
    "Learning Resource Center (LRC)",
    "National Service Training Program (NSTP)",
    "Alumni Affairs Office",
    "Guidance and Counseling Office",
    "Disciplinary Office"
  ],
  "Health Services": [
    "Medical and Dental Clinic / Health Services"
  ]
};

// Default sample announcements kung wala pay sulod ang localStorage
const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Enrollment Schedule for 2nd Semester AY 2026-2027",
    category: "Students",
    office: "Registrar and Student Records (RSR)",
    body: "Online and on-site enrollment for regular and irregular students starts next Monday. Please bring your validated ID and clearance.",
    date: "Dec 3, 2026"
  },
  {
    id: 2,
    title: "UniFAST & TES Allowance Claiming Notice",
    category: "Students",
    office: "Students Accounts, Scholarship Aides, and Financial Assistance Office (SASAFAO)",
    body: "Grantees are advised to visit the office with two photocopies of their School ID.",
    date: "Dec 1, 2026"
  }
];

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

function getAnnouncements() {
  const stored = localStorage.getItem(ANNOUNCEMENTS_STORAGE_KEY);
  let list;
  if (!stored) {
    localStorage.setItem(ANNOUNCEMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_ANNOUNCEMENTS));
    list = [...DEFAULT_ANNOUNCEMENTS];
  } else {
    list = JSON.parse(stored);
  }

  // I-sort gikan sa pinakabag-o padulong sa daan
  return list.sort((a, b) => {
    const timeA = Date.parse(a.date) || 0;
    const timeB = Date.parse(b.date) || 0;
    if (timeB !== timeA) return timeB - timeA;
    return (b.id || 0) - (a.id || 0);
  });
}

function saveAnnouncements(announcements) {
  localStorage.setItem(ANNOUNCEMENTS_STORAGE_KEY, JSON.stringify(announcements));
}

function getShortDescription(item, maxLength = 85) {
  const text = (item.shortDesc || item.body || "").trim();
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "...";
}

function syncTitleCounter() {
  const titleInput = document.getElementById("ann-title");
  const titleCount = document.getElementById("ann-title-count");
  if (!titleInput || !titleCount) return;
  titleCount.textContent = `${titleInput.value.length}/100`;
}

function syncCategoryFilterUI(category) {
  const normalized = category || "All";
  const selectEl = document.getElementById("ann-category-filter");
  if (selectEl && selectEl.value !== normalized) {
    selectEl.value = normalized;
  }

  document.querySelectorAll(".ann-sidebar-btn").forEach((btn) => {
    const btnCat = btn.getAttribute("data-category") || "All";
    btn.classList.toggle("active", btnCat === normalized);
  });
}

/**
 * Nagafilter sa announcements base sa napiling category ug search keyword.
 */
function getFilteredAnnouncements(announcements) {
  const categoryFilterEl = document.getElementById("ann-category-filter");
  const searchInputEl = document.getElementById("ann-search");

  const selectedCategory = categoryFilterEl ? categoryFilterEl.value : "All";
  const query = searchInputEl ? searchInputEl.value.trim().toLowerCase() : "";

  return announcements.filter((item) => {
    const matchesCategory =
      !selectedCategory ||
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const haystack = [
      item.title || "",
      item.category || "",
      item.office || "",
      item.body || ""
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || haystack.includes(query);

    return matchesCategory && matchesSearch;
  });
}

function handleCategoryChange() {
  const categorySelect = document.getElementById("ann-category");
  const officeGroup = document.getElementById("office-group");
  const officeSelect = document.getElementById("ann-office");

  if (!categorySelect || !officeGroup || !officeSelect) return;

  const selectedCategory = categorySelect.value;
  officeSelect.innerHTML = '<option value="">-- Select Office --</option>';

  if (!selectedCategory || !OFFICES_BY_CATEGORY[selectedCategory]) {
    officeGroup.hidden = true;
    return;
  }

  OFFICES_BY_CATEGORY[selectedCategory].forEach((officeName) => {
    const option = document.createElement("option");
    option.value = officeName;
    option.textContent = officeName;
    officeSelect.appendChild(option);
  });

  if (OFFICES_BY_CATEGORY[selectedCategory].length === 1) {
    officeSelect.value = OFFICES_BY_CATEGORY[selectedCategory][0];
  }

  officeGroup.hidden = false;
}

/**
 * Nagarender sa filtered announcements sa pages/announcements.html.
 */
function renderAnnouncements() {
  if (!document.getElementById("post-announcement-form")) return;

  const listEl = document.getElementById("announcements-list");
  const countEl = document.getElementById("ann-count");
  if (!listEl) return;

  const allAnnouncements = getAnnouncements();
  const announcements = getFilteredAnnouncements(allAnnouncements);
  const adminActive = isAdminLoggedIn();
  listEl.innerHTML = "";

  if (countEl) {
    countEl.textContent =
      announcements.length === 1
        ? "Showing 1 announcement"
        : `Showing ${announcements.length} announcements`;
  }

  if (announcements.length === 0) {
    listEl.innerHTML =
      '<div class="announcement-card"><p class="empty-state" style="color:#475569;">No matching announcements found.</p></div>';
    return;
  }

  announcements.forEach((item) => {
    const card = document.createElement("article");
    card.className = "announcement-card";

    const badgeText = item.office
      ? `${item.category} • ${item.office}`
      : item.category;

    const deleteBtnHtml = adminActive
      ? `<button type="button" class="btn-delete-ann" data-id="${item.id}" style="margin-top:0.65rem;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;padding:0.25rem 0.65rem;border-radius:6px;font-size:0.78rem;font-weight:600;cursor:pointer;">Delete</button>`
      : "";

    card.innerHTML = `
      <div class="announcement-meta">
        <span class="announcement-badge">${badgeText}</span>
        <span>Posted: ${item.date}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
      ${deleteBtnHtml}
    `;

    if (adminActive) {
      const delBtn = card.querySelector(".btn-delete-ann");
      if (delBtn) {
        delBtn.addEventListener("click", () => handleDeleteAnnouncement(item.id));
      }
    }

    listEl.appendChild(card);
  });
}

function handleDeleteAnnouncement(id) {
  const updated = getAnnouncements().filter((item) => item.id !== id);
  saveAnnouncements(updated);
  renderAnnouncements();
}

function handleResetDefaults() {
  saveAnnouncements([...DEFAULT_ANNOUNCEMENTS]);
  const postForm = document.getElementById("post-announcement-form");
  const officeGroup = document.getElementById("office-group");
  const errorEl = document.getElementById("post-error");
  if (postForm) postForm.reset();
  if (officeGroup) officeGroup.hidden = true;
  if (errorEl) {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }
  syncTitleCounter();
  renderAnnouncements();
}

function updateAdminPanelVisibility() {
  const adminSection = document.getElementById("admin-post-section");
  if (!adminSection) return;

  adminSection.hidden = !isAdminLoggedIn();
}

function handlePostAnnouncement(event) {
  event.preventDefault();

  const titleInput = document.getElementById("ann-title");
  const categoryInput = document.getElementById("ann-category");
  const officeInput = document.getElementById("ann-office");
  const bodyInput = document.getElementById("ann-body");
  const officeGroup = document.getElementById("office-group");
  const errorEl = document.getElementById("post-error");

  const title = titleInput.value.trim();
  const category = categoryInput.value.trim();
  const office = officeInput ? officeInput.value.trim() : "";
  const body = bodyInput.value.trim();

  if (!title || !category || !office || !body) {
    errorEl.textContent = "Please fill in the title, category, office, and announcement details.";
    errorEl.hidden = false;
    return;
  }

  errorEl.textContent = "";
  errorEl.hidden = true;

  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const newAnnouncement = {
    id: Date.now(),
    title,
    category,
    office,
    body,
    date: today
  };

  const announcements = getAnnouncements();
  announcements.unshift(newAnnouncement);
  saveAnnouncements(announcements);

  event.target.reset();
  if (officeGroup) {
    officeGroup.hidden = true;
  }
  syncTitleCounter();
  renderAnnouncements();
}

function handleAdminLogout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  updateAdminPanelVisibility();
  renderAnnouncements();
}

function initAnnouncementsPage() {
  if (!document.getElementById("post-announcement-form")) return;

  updateAdminPanelVisibility();
  renderAnnouncements();
  syncTitleCounter();

  const titleInput = document.getElementById("ann-title");
  if (titleInput) {
    titleInput.addEventListener("input", syncTitleCounter);
  }

  const categorySelect = document.getElementById("ann-category");
  if (categorySelect) {
    categorySelect.addEventListener("change", handleCategoryChange);
  }

  const postForm = document.getElementById("post-announcement-form");
  if (postForm) {
    postForm.addEventListener("submit", handlePostAnnouncement);
  }

  const logoutBtn = document.getElementById("admin-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleAdminLogout);
  }

  const resetBtn = document.getElementById("admin-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", handleResetDefaults);
  }

  const searchInput = document.getElementById("ann-search");
  if (searchInput) {
    searchInput.addEventListener("input", renderAnnouncements);
  }

  const categoryFilter = document.getElementById("ann-category-filter");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {
      syncCategoryFilterUI(categoryFilter.value);
      renderAnnouncements();
    });
  }

  document.querySelectorAll(".ann-sidebar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncCategoryFilterUI(btn.getAttribute("data-category") || "All");
      renderAnnouncements();
    });
  });

  const subForm = document.getElementById("ann-subscribe-form");
  const subEmail = document.getElementById("ann-subscribe-email");
  const subStatus = document.getElementById("ann-subscribe-status");
  if (subForm && subEmail && subStatus) {
    subForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailVal = subEmail.value.trim();
      if (!emailVal) return;
      localStorage.setItem("campusconnect_subscriber_email", emailVal);
      subStatus.textContent = `Subscribed: ${emailVal}`;
      subEmail.value = "";
    });
  }
}

function renderHomeAnnouncements(limit = 5) {
  if (document.getElementById("post-announcement-form")) return;

  const homeListEl =
    document.getElementById("home-announcements-list") ||
    document.getElementById("announcements-list");
  if (!homeListEl) return;

  const announcements = getAnnouncements().slice(0, limit);
  homeListEl.innerHTML = "";

  if (announcements.length === 0) {
    homeListEl.innerHTML = '<p style="padding:1rem;color:#475569;">No announcements available yet.</p>';
    return;
  }

  announcements.forEach((item) => {
    const row = document.createElement("div");
    row.className = "announcement-item";

    row.innerHTML = `
      <div class="announcement-main">
        <h3>${item.title}</h3>
        <p>${getShortDescription(item)}</p>
      </div>
      <span class="announcement-date">${item.date}</span>
    `;

    row.style.cursor = "pointer";
    row.addEventListener("click", () => openAnnouncementModal(item));

    homeListEl.appendChild(row);
  });
}

function openAnnouncementModal(item) {
  const modal = document.getElementById("announcement-modal");
  const titleEl = document.getElementById("modal-title");
  const dateEl = document.getElementById("modal-date");
  const detailsEl = document.getElementById("modal-details");

  if (!modal || !titleEl || !dateEl || !detailsEl) return;

  titleEl.textContent = item.title;
  dateEl.textContent = `Posted: ${item.date}`;

  const officeLine = item.office
    ? `<p style="margin-bottom:0.5rem;"><strong>Category & Office:</strong> ${item.category} • ${item.office}</p>`
    : `<p style="margin-bottom:0.5rem;"><strong>Category:</strong> ${item.category}</p>`;

  detailsEl.innerHTML = `
    ${officeLine}
    <p>${item.body}</p>
  `;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function setupAnnouncementModalClose() {
  const modal = document.getElementById("announcement-modal");
  const closeBtn = document.getElementById("close-modal");
  const closeXBtn = document.getElementById("close-modal-x");

  if (!modal) return;

  [closeBtn, closeXBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        if (typeof modal.close === "function") {
          modal.close();
        } else {
          modal.removeAttribute("open");
        }
      });
    }
  });
}

// Live sync across tabs / navigation
window.addEventListener("storage", (event) => {
  if (event.key === ANNOUNCEMENTS_STORAGE_KEY) {
    renderHomeAnnouncements(5);
    renderAnnouncements();
  }
});

window.addEventListener("pageshow", () => {
  renderHomeAnnouncements(5);
  renderAnnouncements();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    renderHomeAnnouncements(5);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initAnnouncementsPage();
  renderHomeAnnouncements(5);
  setupAnnouncementModalClose();
});