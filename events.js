const EVENT_ADMIN_SESSION_KEY = "campusconnect_is_admin_logged_in";
const EVENTS_STORAGE_KEY = "campusconnect_events";
const EVENTS_SCHEMA_VERSION = 1;

const DEFAULT_EVENTS = [
  {
    id: 1,
    title: "NBSC Foundation Day",
    category: "College Events",
    status: "Upcoming",
    dateISO: "2026-12-27",
    dateLabel: "Dec 27, 2026",
    monthShort: "DEC",
    dayNum: "27",
    time: "8:00 AM – 5:00 PM",
    venue: "NBSC Gymnasium",
    organizer: "Office of the Vice President for Academic Affairs & SASSDD",
    summary: "Join us in celebrating the NBSC Foundation Day with campus-wide programs and student showcases.",
    details: "Opening program starts at 8:00 AM at the NBSC Gymnasium, followed by department presentations and afternoon awarding."
  },
  {
    id: 2,
    title: "Student Culture and Arts Festival",
    category: "Student Activities",
    status: "Upcoming",
    dateISO: "2026-12-15",
    dateLabel: "Dec 15, 2026",
    monthShort: "DEC",
    dayNum: "15",
    time: "6:00 PM – 10:00 PM",
    venue: "NBSC Quadrangle",
    organizer: "SASSDD & Student Organizations",
    summary: "Showcase your talents and creativity in music, dance, visual arts, and literary competitions.",
    details: "Participating student groups must confirm stage rehearsal schedules with SASSDD two days prior to the event."
  },
  {
    id: 3,
    title: "Inter-Department Sports Fest",
    category: "Student Activities",
    status: "Featured",
    dateISO: "2026-12-10",
    dateLabel: "Dec 10, 2026",
    monthShort: "DEC",
    dayNum: "10",
    time: "7:00 AM – 5:00 PM",
    venue: "NBSC Sports Complex",
    organizer: "PATHFIT Office & SASSDD",
    summary: "Unite and compete in basketball, volleyball, badminton, and track events across ICS, IBM, and ITE.",
    details: "Parade of athletes begins at 7:00 AM. Team captains must submit player rosters and medical clearances before match day."
  },
  {
    id: 4,
    title: "Academic Research & Capstone Colloquium",
    category: "Academic",
    status: "Upcoming",
    dateISO: "2026-12-18",
    dateLabel: "Dec 18, 2026",
    monthShort: "DEC",
    dayNum: "18",
    time: "9:00 AM – 4:00 PM",
    venue: "Learning Resource Center Audio-Visual Room",
    organizer: "ICS, IBM, ITE & General Education Curricula",
    summary: "Presentation of student research papers, IT capstone systems, and community extension proposals.",
    details: "Open to all NBSC students and faculty advisers. Registration starts at 8:30 AM outside the LRC AVR."
  }
];

let selectedEventCategory = "All";
let calendarYear = 2026;
let calendarMonth = 11; // 0-indexed: 11 = December

function isEventAdminLoggedIn() {
  return sessionStorage.getItem(EVENT_ADMIN_SESSION_KEY) === "true";
}

function getEvents() {
  const savedVersion = Number(localStorage.getItem(`${EVENTS_STORAGE_KEY}_version`) || "0");
  const raw = localStorage.getItem(EVENTS_STORAGE_KEY);

  if (!raw || savedVersion !== EVENTS_SCHEMA_VERSION) {
    localStorage.setItem(`${EVENTS_STORAGE_KEY}_version`, String(EVENTS_SCHEMA_VERSION));
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(DEFAULT_EVENTS));
    return [...DEFAULT_EVENTS];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_EVENTS];
  } catch (_) {
    return [...DEFAULT_EVENTS];
  }
}

function saveEvents(events) {
  localStorage.setItem(`${EVENTS_STORAGE_KEY}_version`, String(EVENTS_SCHEMA_VERSION));
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
}

function parseISODateParts(dateISO) {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const monthShort = dt.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const dayNum = String(d).padStart(2, "0");
  const dateLabel = dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return { monthShort, dayNum, dateLabel, year: y, monthIndex: m - 1 };
}

function openEventModal(item) {
  const backdrop = document.getElementById("event-modal-backdrop");
  const titleEl = document.getElementById("event-modal-title");
  const bodyEl = document.getElementById("event-modal-body");

  if (backdrop && titleEl && bodyEl) {
    titleEl.textContent = item.title;
    bodyEl.innerHTML = `
      <p><strong>Category:</strong> ${item.category} (${item.status})</p>
      <p><strong>Date & Time:</strong> ${item.dateLabel} • ${item.time}</p>
      <p><strong>Venue:</strong> ${item.venue}</p>
      <p><strong>Organizer:</strong> ${item.organizer}</p>
      <p style="margin-top:0.75rem;">${item.details || item.summary}</p>
    `;
    backdrop.classList.add("open");
    return;
  }

  const homeModal = document.getElementById("announcement-modal");
  const hTitle = document.getElementById("modal-title");
  const hDate = document.getElementById("modal-date");
  const hDetails = document.getElementById("modal-details");

  if (homeModal && hTitle && hDate && hDetails) {
    hTitle.textContent = item.title;
    hDate.textContent = `${item.dateLabel} • ${item.time}`;
    hDetails.innerHTML = `
      <p style="margin-bottom:0.4rem;"><strong>Category:</strong> ${item.category} (${item.status})</p>
      <p style="margin-bottom:0.4rem;"><strong>Venue:</strong> ${item.venue}</p>
      <p style="margin-bottom:0.6rem;"><strong>Organizer:</strong> ${item.organizer}</p>
      <p>${item.details || item.summary}</p>
    `;
    if (typeof homeModal.showModal === "function") {
      homeModal.showModal();
    } else {
      homeModal.setAttribute("open", "");
    }
  }
}

function closeEventModal() {
  const backdrop = document.getElementById("event-modal-backdrop");
  if (backdrop) backdrop.classList.remove("open");
}

function updateEventAdminVisibility() {
  const adminSection = document.getElementById("admin-event-section");
  if (!adminSection) return;
  adminSection.hidden = !isEventAdminLoggedIn();
}

function handlePostEvent(e) {
  e.preventDefault();

  if (!isEventAdminLoggedIn()) {
    const errorEl = document.getElementById("event-post-error");
    if (errorEl) {
      errorEl.textContent = "Admin login required to publish events.";
      errorEl.hidden = false;
    }
    return;
  }

  const title = document.getElementById("ev-title").value.trim();
  const category = document.getElementById("ev-category").value.trim();
  const dateISO = document.getElementById("ev-date").value.trim();
  const time = document.getElementById("ev-time").value.trim();
  const venue = document.getElementById("ev-venue").value.trim();
  const status = document.getElementById("ev-status").value || "Upcoming";
  const organizer = document.getElementById("ev-organizer").value.trim();
  const details = document.getElementById("ev-details").value.trim();
  const errorEl = document.getElementById("event-post-error");

  if (!title || !category || !dateISO || !time || !venue || !organizer || !details) {
    if (errorEl) {
      errorEl.textContent = "Please complete all event fields before publishing.";
      errorEl.hidden = false;
    }
    return;
  }

  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  const parts = parseISODateParts(dateISO);
  const summary =
    details.length > 110 ? details.slice(0, 110).replace(/\s+\S*$/, "") + "..." : details;

  const newEvent = {
    id: Date.now(),
    title,
    category,
    status,
    dateISO,
    dateLabel: parts.dateLabel,
    monthShort: parts.monthShort,
    dayNum: parts.dayNum,
    time,
    venue,
    organizer,
    summary,
    details
  };

  const events = getEvents();
  events.unshift(newEvent);
  saveEvents(events);

  calendarYear = parts.year;
  calendarMonth = parts.monthIndex;

  e.target.reset();
  renderAllEventViews();
}

function handleDeleteEvent(id) {
  if (!isEventAdminLoggedIn()) return;
  const updated = getEvents().filter((ev) => ev.id !== id);
  saveEvents(updated);
  renderAllEventViews();
}

function handleResetDefaultEvents() {
  if (!isEventAdminLoggedIn()) return;
  saveEvents([...DEFAULT_EVENTS]);
  calendarYear = 2026;
  calendarMonth = 11;
  renderAllEventViews();
}

function renderEvents() {
  const listEl = document.getElementById("events-list");
  if (!listEl) return;

  const countEl = document.getElementById("events-count");
  const searchEl = document.getElementById("events-search");

  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const adminActive = isEventAdminLoggedIn();
  const events = getEvents();

  const filtered = events.filter((item) => {
    const matchesCategory =
      selectedEventCategory === "All" || item.category === selectedEventCategory;

    const searchable = [
      item.title || "",
      item.category || "",
      item.venue || "",
      item.organizer || "",
      item.summary || "",
      item.dateLabel || ""
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || searchable.includes(query);
    return matchesCategory && matchesSearch;
  });

  if (countEl) {
    countEl.textContent =
      filtered.length === 1 ? "Showing 1 event" : `Showing ${filtered.length} events`;
  }

  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML =
      '<div class="event-card"><p class="event-desc" style="margin:0;">No events match your search or selected category.</p></div>';
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "event-card";

    const statusClass = (item.status || "Upcoming").toLowerCase();
    const deleteBtnHtml = adminActive
      ? `<button type="button" class="btn-delete-event" data-id="${item.id}">Delete</button>`
      : "";

    card.innerHTML = `
      <div class="event-card-main">
        <div class="event-thumb" aria-hidden="true">
          <span class="event-thumb-month">${item.monthShort}</span>
          <span class="event-thumb-day">${item.dayNum}</span>
        </div>
        <div>
          <span class="event-badge">${item.category}</span>
          <h3 class="event-title">${item.title}</h3>
          <p class="event-desc">${item.summary}</p>
          <div class="event-meta">
            <span>📅 ${item.dateLabel}</span>
            <span>⏰ ${item.time}</span>
            <span>📍 ${item.venue}</span>
          </div>
        </div>
      </div>
      <div class="event-card-side">
        <span class="event-status ${statusClass}">${item.status}</span>
        <button type="button" class="event-details-btn">View Details →</button>
        ${deleteBtnHtml}
      </div>
    `;

    const detailsBtn = card.querySelector(".event-details-btn");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", () => openEventModal(item));
    }

    if (adminActive) {
      const delBtn = card.querySelector(".btn-delete-event");
      if (delBtn) {
        delBtn.addEventListener("click", () => handleDeleteEvent(item.id));
      }
    }

    listEl.appendChild(card);
  });
}

/* Homepage Upcoming Events Renderer */
function renderHomeEvents(limit = 2) {
  if (document.getElementById("post-event-form")) return;

  const homeEventsEl =
    document.getElementById("home-events-list") ||
    document.getElementById("upcoming-events");

  if (!homeEventsEl) return;

  homeEventsEl.style.cssText =
    "display:flex !important;flex-direction:column !important;gap:0.75rem !important;padding:0.9rem 1rem !important;";

  const events = getEvents().slice(0, limit);
  homeEventsEl.innerHTML = "";

  if (events.length === 0) {
    homeEventsEl.innerHTML = '<p style="margin:0;color:#475569;">No upcoming events.</p>';
    return;
  }

  events.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "event-preview-item";
    const borderStyle = index < events.length - 1 ? "border-bottom:1px solid #e2e8f0;" : "";
    row.style.cssText =
      `display:flex !important;align-items:flex-start !important;justify-content:flex-start !important;gap:0.75rem !important;padding:0 0 0.7rem 0 !important;margin:0 !important;width:100% !important;box-sizing:border-box !important;${borderStyle}cursor:pointer;min-width:0;`;

    row.innerHTML = `
      <div class="event-date-badge" style="flex-shrink:0 !important;margin:0 !important;margin-left:0 !important;margin-right:0 !important;text-align:center;">
        <span class="month">${item.monthShort}</span>
        <span class="day">${item.dayNum}</span>
      </div>
      <div class="event-info" style="min-width:0;flex:1;margin:0 !important;">
        <h3 style="margin:0 0 0.2rem;font-size:0.98rem;line-height:1.25;overflow-wrap:anywhere;">${item.title}</h3>
        <p style="margin:0;font-size:0.84rem;color:#475569;">${item.time}</p>
        <p style="margin:0;font-size:0.84rem;color:#475569;">${item.venue}</p>
      </div>
    `;

    row.addEventListener("click", () => openEventModal(item));
    homeEventsEl.appendChild(row);
  });
}

function renderUpcomingSidebar() {
  const miniListEl = document.getElementById("upcoming-events-list");
  if (!miniListEl) return;

  const events = getEvents()
    .slice()
    .sort((a, b) => (a.dateISO || "").localeCompare(b.dateISO || ""));

  miniListEl.innerHTML = "";

  events.slice(0, 4).forEach((item) => {
    const row = document.createElement("div");
    row.className = "upcoming-mini-item";
    row.innerHTML = `
      <div class="upcoming-date-box">
        <span>${item.monthShort}</span>
        <strong>${item.dayNum}</strong>
      </div>
      <div class="upcoming-mini-info">
        <h4>${item.title}</h4>
        <p>${item.time}<br>${item.venue}</p>
      </div>
    `;
    row.addEventListener("click", () => openEventModal(item));
    miniListEl.appendChild(row);
  });
}

function renderEventCalendar() {
  const gridEl = document.getElementById("cal-grid");
  const labelEl = document.getElementById("cal-month-label");
  if (!gridEl || !labelEl) return;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  labelEl.textContent = `${monthNames[calendarMonth]} ${calendarYear}`;
  gridEl.innerHTML = "";

  weekdays.forEach((day) => {
    const hd = document.createElement("div");
    hd.className = "cal-weekday";
    hd.textContent = day;
    gridEl.appendChild(hd);
  });

  const events = getEvents();
  const eventsByDate = {};
  events.forEach((ev) => {
    if (ev.dateISO) eventsByDate[ev.dateISO] = ev;
  });

  const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const blank = document.createElement("div");
    blank.className = "cal-day";
    gridEl.appendChild(blank);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.className = "cal-day";
    cell.textContent = String(d);

    const mm = String(calendarMonth + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    const iso = `${calendarYear}-${mm}-${dd}`;

    if (eventsByDate[iso]) {
      cell.classList.add("has-event");
      cell.title = eventsByDate[iso].title;
      cell.addEventListener("click", () => openEventModal(eventsByDate[iso]));
    }

    gridEl.appendChild(cell);
  }
}

function renderAllEventViews() {
  updateEventAdminVisibility();
  renderEvents();
  renderUpcomingSidebar();
  renderEventCalendar();
  renderHomeEvents(2);
}

function initEventsPage() {
  const searchEl = document.getElementById("events-search");
  const pills = document.querySelectorAll(".events-pill");
  const prevBtn = document.getElementById("cal-prev");
  const nextBtn = document.getElementById("cal-next");
  const closeBtn = document.getElementById("event-modal-close");
  const backdrop = document.getElementById("event-modal-backdrop");
  const postForm = document.getElementById("post-event-form");
  const resetBtn = document.getElementById("event-admin-reset-btn");
  const logoutBtn = document.getElementById("event-admin-logout-btn");

  if (postForm) postForm.addEventListener("submit", handlePostEvent);
  if (resetBtn) resetBtn.addEventListener("click", handleResetDefaultEvents);
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(EVENT_ADMIN_SESSION_KEY);
      renderAllEventViews();
    });
  }

  if (searchEl) searchEl.addEventListener("input", renderEvents);

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedEventCategory = pill.getAttribute("data-category") || "All";
      renderEvents();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      calendarMonth--;
      if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear--;
      }
      renderEventCalendar();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      calendarMonth++;
      if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear++;
      }
      renderEventCalendar();
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeEventModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeEventModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeEventModal();
  });

  renderAllEventViews();
}

window.addEventListener("storage", (e) => {
  if (e.key === EVENTS_STORAGE_KEY || e.key === EVENT_ADMIN_SESSION_KEY) {
    renderAllEventViews();
  }
});

window.addEventListener("pageshow", renderAllEventViews);
document.addEventListener("DOMContentLoaded", initEventsPage);