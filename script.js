// Key para sa pag-save sa announcements sa localStorage
const STORAGE_KEY = "campusconnect_announcements_v1";

// Initial sample data (6 items para ma-verify nga 5 ra ang mo-gawas sa AC1)
const DEFAULT_ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "Class Suspension Due to Heavy Rainfall",
    date: "2026-11-26",
    shortDesc: "Classes are suspended on November 27, 2026 due to severe weather conditions.",
    fullDetails:
      "All face-to-face and online classes at Northern Bukidnon State College are suspended on Friday, November 27, 2026, due to heavy rainfall and severe weather conditions advised by local authorities."
  },
  {
    id: "ann-2",
    title: "Enrollment Schedule for 2nd Semester",
    date: "2026-11-25",
    shortDesc: "Please be guided with the enrollment schedule for 2nd Semester AY 2026-2027.",
    fullDetails:
      "Enrollment for the 2nd Semester of AY 2026-2027 will open per year level and program. Please check your student portal and clear any registrar or accounting requirements ahead of your schedule."
  },
  {
    id: "ann-3",
    title: "BSIT Midterm Exam Schedule",
    date: "2026-11-24",
    shortDesc: "See the official schedule for BSIT Midterm Examinations.",
    fullDetails:
      "The official examination rooms, proctor assignments, and time slots for BSIT Midterm Examinations are now posted. Arrive at least 15 minutes early and bring your valid NBSC ID."
  },
  {
    id: "ann-4",
    title: "University Library Updates",
    date: "2026-11-23",
    shortDesc: "Review new resource and quiet study guidelines.",
    fullDetails:
      "The NBSC Library has updated its operating hours, digital repository access, and quiet zone guidelines to support students during exam and research weeks."
  },
  {
    id: "ann-5",
    title: "Scholarship Program Call",
    date: "2026-11-22",
    shortDesc: "Applications open for AY 2026-2027 grant.",
    fullDetails:
      "Qualified NBSC students may now submit requirements for the AY 2026-2027 scholarship grant through the Student Affairs and Scholarship Office before the deadline."
  },
  {
    id: "ann-6",
    title: "Campus Gate ID & Visitor Pass Reminder",
    date: "2026-11-20",
    shortDesc: "Reminder on wearing IDs inside campus premises.",
    fullDetails:
      "All students, faculty, and staff are reminded to wear their visible school IDs upon entry, while visitors must log in and secure a visitor pass at the main gate."
  }
];

// Nag-load sa announcements gikan sa localStorage; kung wala pa, nag-seed og default data
function loadAnnouncements() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ANNOUNCEMENTS));
  return DEFAULT_ANNOUNCEMENTS;
}

// Nag-format sa YYYY-MM-DD ngadto sa readable date like "Nov 26, 2026"
function formatDisplayDate(dateStr) {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

// Nag-sort (newest first), nag-kuha og top 5 (AC1), ug nag-render sa title, date, ug shortDesc (AC2)
function renderLatestAnnouncements() {
  const listEl = document.getElementById("announcements-list");
  if (!listEl) return;

  const announcements = loadAnnouncements();
  const topFive = [...announcements]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  listEl.innerHTML = topFive
    .map(
      (item) => `
      <button type="button" class="announcement-item" data-id="${item.id}">
        <div class="announcement-main">
          <h3>${item.title}</h3>
          <p>${item.shortDesc}</p>
        </div>
        <span class="announcement-date">${formatDisplayDate(item.date)}</span>
      </button>
    `
    )
    .join("");
}

// Nag-open sa modal ug nag-populate sa full details sa napiling announcement (AC3)
function openAnnouncementModal(announcementId) {
  const modal = document.getElementById("announcement-modal");
  const titleEl = document.getElementById("modal-title");
  const dateEl = document.getElementById("modal-date");
  const detailsEl = document.getElementById("modal-details");
  if (!modal || !titleEl || !dateEl || !detailsEl) return;

  const announcements = loadAnnouncements();
  const selected = announcements.find((item) => item.id === announcementId);
  if (!selected) return;

  titleEl.textContent = selected.title;
  dateEl.textContent = formatDisplayDate(selected.date);
  detailsEl.textContent = selected.fullDetails;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

// Nag-close sa announcement modal
function closeAnnouncementModal() {
  const modal = document.getElementById("announcement-modal");
  if (!modal) return;
  if (typeof modal.close === "function") {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

// Nag-wire up sa click events sa list items ug sa Close buttons sa modal
function setupAnnouncementEvents() {
  const listEl = document.getElementById("announcements-list");
  const closeBtn = document.getElementById("close-modal");
  const closeBtnX = document.getElementById("close-modal-x");

  if (listEl) {
    listEl.addEventListener("click", (event) => {
      const cardBtn = event.target.closest(".announcement-item");
      if (!cardBtn) return;
      openAnnouncementModal(cardBtn.dataset.id);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeAnnouncementModal);
  }

  if (closeBtnX) {
    closeBtnX.addEventListener("click", closeAnnouncementModal);
  }
}

// Nag-initialize sa page pag-load sa DOM
document.addEventListener("DOMContentLoaded", () => {
  renderLatestAnnouncements();
  setupAnnouncementEvents();
});