const DIRECTORY_STORAGE_KEY = "campusconnect_directory";
const DIRECTORY_SCHEMA_VERSION = 2;

const DEFAULT_DIRECTORY_OFFICES = [
  {
    id: 1,
    icon: "🎓",
    office: "SASSDD",
    category: "Students",
    emails: ["sasdd@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Student Affairs Services and Development Division."
  },
  {
    id: 2,
    icon: "💼",
    office: "ATAO / SASAFAO",
    category: "Students",
    emails: ["atao@nbsc.edu.ph"],
    phone: "+63 905 204 8911",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Same ATAO/SASAFAO office contact for student assistance and scholarship concerns."
  },
  {
    id: 3,
    icon: "⚖️",
    office: "Disciplinary Office",
    category: "Students",
    emails: ["ajonahon@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Student conduct and campus discipline concerns."
  },
  {
    id: 4,
    icon: "🏛️",
    office: "Registrar",
    category: "Academics",
    emails: ["nbscregistrar@nbsc.edu.ph"],
    phone: "+63 975 303 2951",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Enrollment, student records, and academic documents."
  },
  {
    id: 5,
    icon: "📚",
    office: "Learning Resource Center",
    category: "Academics",
    emails: ["lrc@nbsc.edu.ph"],
    phone: "(088) 813-1234",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Library and learning resource services."
  },
  {
    id: 6,
    icon: "🖥️",
    office: "ICS Department",
    category: "Academics",
    emails: ["smmorozco@nbsc.edu.ph", "computerstudies@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Institute of Computer Studies (including department head contact)."
  },
  {
    id: 7,
    icon: "📊",
    office: "IBM Department",
    category: "Academics",
    emails: ["mcaragandang@nbsc.edu.ph", "bsba@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Institute of Business Management (including department head contact)."
  },
  {
    id: 8,
    icon: "🏫",
    office: "ITE Department",
    category: "Academics",
    emails: ["ccroyo@nbsc.edu.ph", "famsalon@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Institute of Teacher Education (including department head contact)."
  },
  {
    id: 9,
    icon: "📖",
    office: "General Education Curricula",
    category: "Academics",
    emails: ["gec@nbsc.ph", "gmebolanio@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "General Education Curricula department (including department head contact)."
  },
  {
    id: 10,
    icon: "🏢",
    office: "Vice President for Academic Affairs",
    category: "Administration",
    emails: ["ovpaa@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Office of the Vice President for Academic Affairs."
  },
  {
    id: 11,
    icon: "⚙️",
    office: "Cashier / Cashiering Office",
    category: "Administration",
    emails: ["nlfmalinao@nbsc.edu.ph", "co@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Cashier and cashiering transactions."
  },
  {
    id: 12,
    icon: "🧾",
    office: "Accounting Office",
    category: "Administration",
    emails: ["ao@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Campus accounting office."
  },
  {
    id: 13,
    icon: "➕",
    office: "Medical and Dental Health Services",
    category: "Other Services",
    emails: ["hso@nbsc.edu.ph", "kcscacosta@nbsc.edu.ph"],
    phone: "",
    hours: "Mon–Fri, 8:00 AM – 5:00 PM",
    notes: "Medical and dental health services (including head contact)."
  }
];

let selectedDirectoryCategory = "All";

function getDirectoryEntries() {
  const savedVersion = Number(localStorage.getItem(`${DIRECTORY_STORAGE_KEY}_version`) || "0");
  const raw = localStorage.getItem(DIRECTORY_STORAGE_KEY);

  if (!raw || savedVersion !== DIRECTORY_SCHEMA_VERSION) {
    localStorage.setItem(`${DIRECTORY_STORAGE_KEY}_version`, String(DIRECTORY_SCHEMA_VERSION));
    localStorage.setItem(DIRECTORY_STORAGE_KEY, JSON.stringify(DEFAULT_DIRECTORY_OFFICES));
    return [...DEFAULT_DIRECTORY_OFFICES];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...DEFAULT_DIRECTORY_OFFICES];
  } catch (_) {
    return [...DEFAULT_DIRECTORY_OFFICES];
  }
}

function formatEmailsHtml(emails) {
  if (!Array.isArray(emails) || emails.length === 0) return "";
  return emails
    .map((email) => `<a href="mailto:${email}">${email}</a>`)
    .join(" • ");
}

function openOfficeModal(item) {
  const backdrop = document.getElementById("dir-modal-backdrop");
  const titleEl = document.getElementById("dir-modal-title");
  const bodyEl = document.getElementById("dir-modal-body");

  if (!backdrop || !titleEl || !bodyEl) return;

  const emailsList = Array.isArray(item.emails) ? item.emails : [];
  const emailBlock =
    emailsList.length > 0
      ? `<p><strong>Email:</strong> ${formatEmailsHtml(emailsList)}</p>`
      : "";
  const phoneBlock = item.phone
    ? `<p><strong>Phone:</strong> ${item.phone}</p>`
    : "";

  titleEl.textContent = item.office;
  bodyEl.innerHTML = `
    <p><strong>Category:</strong> ${item.category}</p>
    <p><strong>Notes:</strong> ${item.notes}</p>
    ${phoneBlock}
    ${emailBlock}
    <p><strong>Office Hours:</strong> ${item.hours}</p>
  `;

  backdrop.classList.add("open");
}

function closeOfficeModal() {
  const backdrop = document.getElementById("dir-modal-backdrop");
  if (backdrop) backdrop.classList.remove("open");
}

function renderDirectory() {
  const listEl = document.getElementById("directory-list");
  const countEl = document.getElementById("directory-count");
  const searchEl = document.getElementById("directory-search");

  if (!listEl) return;

  const keyword = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const entries = getDirectoryEntries();

  const filtered = entries.filter((item) => {
    const matchesCategory =
      !selectedDirectoryCategory ||
      selectedDirectoryCategory === "All" ||
      item.category === selectedDirectoryCategory;

    const emailsText = Array.isArray(item.emails) ? item.emails.join(" ") : "";
    const searchableText = [
      item.office || "",
      item.category || "",
      item.phone || "",
      emailsText,
      item.hours || "",
      item.notes || ""
    ]
      .join(" ")
      .toLowerCase();

    const matchesKeyword = !keyword || searchableText.includes(keyword);
    return matchesCategory && matchesKeyword;
  });

  if (countEl) {
    countEl.textContent =
      filtered.length === 1
        ? "Showing 1 office"
        : `Showing ${filtered.length} offices`;
  }

  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML =
      '<p style="color:#475569;padding:1rem 0;">No offices match your filter or keyword.</p>';
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "dir-card";

    const phoneMeta = item.phone ? `<span>📞 ${item.phone}</span>` : "";
    const emailMeta =
      Array.isArray(item.emails) && item.emails.length > 0
        ? `<span>✉️ ${formatEmailsHtml(item.emails)}</span>`
        : "";

    card.innerHTML = `
      <div class="dir-card-top">
        <div class="dir-card-head">
          <div class="dir-icon" aria-hidden="true">${item.icon || "🏛️"}</div>
          <div>
            <h3 class="dir-title">${item.office}</h3>
            <p class="dir-desc">${item.notes}</p>
          </div>
        </div>
        <button type="button" class="dir-details-btn">View Details →</button>
      </div>
      <div class="dir-card-meta">
        ${phoneMeta}
        ${emailMeta}
      </div>
    `;

    const detailsBtn = card.querySelector(".dir-details-btn");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", () => openOfficeModal(item));
    }

    listEl.appendChild(card);
  });
}

function initDirectoryPage() {
  const searchEl = document.getElementById("directory-search");
  const pills = document.querySelectorAll(".dir-pill");
  const closeBtn = document.getElementById("dir-modal-close");
  const backdrop = document.getElementById("dir-modal-backdrop");

  if (searchEl) {
    searchEl.addEventListener("input", renderDirectory);
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedDirectoryCategory = pill.getAttribute("data-category") || "All";
      renderDirectory();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeOfficeModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeOfficeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOfficeModal();
  });

  renderDirectory();
}

window.addEventListener("pageshow", renderDirectory);
document.addEventListener("DOMContentLoaded", initDirectoryPage);