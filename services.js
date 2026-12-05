const DEFAULT_SERVICES = [
  {
    id: 1,
    type: "student",
    badge: "Student Services",
    title: "Registrar & Student Records Request",
    description: "Request grades, enrollment certificates, transcript processing, and student records.",
    office: "Registrar and Student Records (RSR)",
    hours: "Monday – Friday, 8:00 AM – 5:00 PM",
    requirements: [
      "Validated NBSC School ID",
      "Accomplished Document Request Slip",
      "Official Receipt from the Cashier (if applicable)"
    ],
    steps: [
      "Visit the Registrar's Office window and ask for a Document Request Slip.",
      "Fill out the form and submit it with your School ID for verification.",
      "Pay the corresponding fee at the Cashier and return the receipt to claim your schedule."
    ]
  },
  {
    id: 2,
    type: "student",
    badge: "Student Services",
    title: "Scholarship & Financial Assistance",
    description: "Inquire about UniFAST, TES, grants, and student financial support requirements.",
    office: "Students Accounts, Scholarship Aides, and Financial Assistance Office (SASAFAO)",
    hours: "Monday – Friday, 8:00 AM – 5:00 PM",
    requirements: [
      "2 photocopies of Validated NBSC School ID",
      "Certificate of Registration (COR) for the current semester",
      "Scholarship application or renewal form"
    ],
    steps: [
      "Check posted scholarship schedules on CampusConnect Announcements.",
      "Prepare the required photocopies and submit them to the SASAFAO counter.",
      "Wait for SMS or official announcement regarding validation and payout."
    ]
  },
  {
    id: 3,
    type: "student",
    badge: "Student Services",
    title: "Guidance, Counseling & Student Affairs",
    description: "Access student wellness support, counseling appointments, and student organization assistance.",
    office: "SASDD / Guidance and Counseling Office",
    hours: "Monday – Friday, 8:00 AM – 5:00 PM",
    requirements: [
      "NBSC School ID",
      "Student Intake / Appointment Slip (provided at the office)"
    ],
    steps: [
      "Drop by the Guidance and Counseling Office or SASDD desk.",
      "Log your visit or schedule a private consultation slot with a counselor."
    ]
  },
  {
    id: 4,
    type: "student",
    badge: "Student Services",
    title: "Medical & Dental Consultation",
    description: "Avail basic health check-ups, medical clearance for school activities, and first aid.",
    office: "Medical and Dental Clinic / Health Services",
    hours: "Monday – Friday, 8:00 AM – 5:00 PM",
    requirements: [
      "NBSC School ID",
      "Health Record Card (for new students or medical clearance)"
    ],
    steps: [
      "Proceed to the Campus Clinic and register at the nurse's station.",
      "Undergo vital signs check before consultation with the school physician or dentist."
    ]
  },
  {
    id: 5,
    type: "online",
    badge: "Online Services",
    title: "Student Portal & Online Enrollment",
    description: "Check course schedules, evaluation status, and online registration updates.",
    office: "NBSC ICT / Registrar",
    hours: "Available 24/7 Online",
    requirements: [
      "Official NBSC Student Portal Account",
      "Active @nbsc.edu.ph institutional email"
    ],
    steps: [
      "Open the official NBSC Student Portal using your student credentials.",
      "Review your subject load, grades, or enrollment status online.",
      "Contact ICT or the Registrar if you encounter login or account issues."
    ]
  },
  {
    id: 6,
    type: "online",
    badge: "Online Services",
    title: "Digital Library & LRC Resources",
    description: "Browse online research references, e-resources, and Learning Resource Center guides.",
    office: "Learning Resource Center (LRC)",
    hours: "Online Access 24/7 • On-site Mon–Fri, 8:00 AM – 5:00 PM",
    requirements: [
      "Active NBSC Student ID / Library Registration",
      "Institutional email for e-journal access"
    ],
    steps: [
      "Log in using your NBSC credentials to access LRC digital databases.",
      "Coordinate with LRC staff if you need assistance requesting specific research materials."
    ]
  }
];

let activeServiceTab = "all";

function getInitialTabFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const tab = (params.get("tab") || "").toLowerCase();
  if (tab === "student" || tab === "online") return tab;
  return "all";
}

function syncServiceTabsUI() {
  document.querySelectorAll(".services-tab").forEach((btn) => {
    const tab = btn.getAttribute("data-tab") || "all";
    btn.classList.toggle("active", tab === activeServiceTab);
  });
}

function openServiceModal(service) {
  const modal = document.getElementById("service-modal");
  const badgeEl = document.getElementById("service-modal-badge");
  const titleEl = document.getElementById("service-modal-title");
  const officeEl = document.getElementById("service-modal-office");
  const bodyEl = document.getElementById("service-modal-body");
  if (!modal || !titleEl || !officeEl || !bodyEl) return;

  if (badgeEl) badgeEl.textContent = service.badge;
  titleEl.textContent = service.title;
  officeEl.textContent = `${service.office} • ${service.hours}`;

  const reqHtml = (service.requirements || [])
    .map((req) => `<li>${req}</li>`)
    .join("");

  const stepsHtml = (service.steps || [])
    .map((step) => `<li>${step}</li>`)
    .join("");

  bodyEl.innerHTML = `
    <p>${service.description}</p>
    <h4>Requirements</h4>
    <ul>${reqHtml}</ul>
    <h4>How to Avail</h4>
    <ol>${stepsHtml}</ol>
  `;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function setupServiceModalClose() {
  const modal = document.getElementById("service-modal");
  const closeBtn = document.getElementById("close-service-modal");
  const closeXBtn = document.getElementById("close-service-modal-x");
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

function renderServices() {
  const listEl = document.getElementById("services-list");
  const countEl = document.getElementById("services-count");
  const searchEl = document.getElementById("services-search");
  if (!listEl) return;

  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";

  const filtered = DEFAULT_SERVICES.filter((item) => {
    const matchesTab = activeServiceTab === "all" || item.type === activeServiceTab;
    const haystack = `${item.title} ${item.description} ${item.office} ${item.badge}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesTab && matchesSearch;
  });

  if (countEl) {
    countEl.textContent =
      filtered.length === 1 ? "Showing 1 service" : `Showing ${filtered.length} services`;
  }

  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML =
      '<div class="service-card"><p style="margin:0;color:#475569;">No services match your filter or search.</p></div>';
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <span class="service-badge">${item.badge}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="service-card-footer">
        <span class="service-office">Office: ${item.office}</span>
        <button type="button" class="service-action-btn">View Requirements</button>
      </div>
    `;

    const actionBtn = card.querySelector(".service-action-btn");
    if (actionBtn) {
      actionBtn.addEventListener("click", () => openServiceModal(item));
    }

    listEl.appendChild(card);
  });
}

function initServicesPage() {
  activeServiceTab = getInitialTabFromUrl();
  syncServiceTabsUI();
  renderServices();
  setupServiceModalClose();

  document.querySelectorAll(".services-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeServiceTab = btn.getAttribute("data-tab") || "all";
      syncServiceTabsUI();
      renderServices();
    });
  });

  const searchEl = document.getElementById("services-search");
  if (searchEl) {
    searchEl.addEventListener("input", renderServices);
  }
}

document.addEventListener("DOMContentLoaded", initServicesPage);