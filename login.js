// Demo admin credentials para sa CampusConnect front-end verification
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "nbsc2026"
};

// Session key aron ma-track kung naka-login na ang admin sa kasamtangang tab session
const ADMIN_SESSION_KEY = "campusconnect_is_admin_logged_in";

/**
 * Nagapakita og error message sa login error box.
 * @param {HTMLElement|null} errorEl - Ang element nga mo-display sa error text.
 * @param {string} message - Ang error message nga ipakita.
 */
function showLoginError(errorEl, message) {
  if (!errorEl) return;
  errorEl.textContent = message;
  errorEl.hidden = false;
}

/**
 * Nagatago sa error message box ug nagalimpyo sa text niini.
 * @param {HTMLElement|null} errorEl - Ang element nga mo-display sa error text.
 */
function hideLoginError(errorEl) {
  if (!errorEl) return;
  errorEl.textContent = "";
  errorEl.hidden = true;
}

/**
 * Nagacheck kung ang gi-enter nga username ug password mo-match sa demo credentials.
 * @param {string} username - Gi-enter nga username.
 * @param {string} password - Gi-enter nga password.
 * @returns {boolean} True kung sakto, false kung dili.
 */
function verifyAdminCredentials(username, password) {
  return (
    username.trim() === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  );
}

/**
 * Nagahandle sa form submission, nagacheck sa blanko o sayop nga input,
 * nagasave sa sessionStorage, ug nagaredirect sa announcements.html.
 * @param {Event} event - Ang submit event gikan sa login form.
 */
function handleAdminLoginSubmit(event) {
  event.preventDefault();

  const usernameInput = document.getElementById("admin-username");
  const passwordInput = document.getElementById("admin-password");
  const errorEl = document.getElementById("login-error");

  const username = usernameInput ? usernameInput.value : "";
  const password = passwordInput ? passwordInput.value : "";

  // I-block kung blanko ang username o password
  if (!username.trim() || !password.trim()) {
    showLoginError(errorEl, "Please enter both username and password.");
    return;
  }

  // I-check kung sakto ang credentials
  if (!verifyAdminCredentials(username, password)) {
    showLoginError(errorEl, "Invalid username or password. Try admin / nbsc2026.");
    return;
  }

  hideLoginError(errorEl);
  sessionStorage.setItem(ADMIN_SESSION_KEY, "true");

  // Mo-redirect padulong sa announcements page para sa US#2
  window.location.href = "announcements.html";
}

/**
 * Nagataod sa submit event listener kung naa ang login form sa page.
 */
function initLoginPage() {
  const loginForm = document.getElementById("admin-login-form");
  if (!loginForm) return;

  loginForm.addEventListener("submit", handleAdminLoginSubmit);
}

// Padaganon ang initialization inig load sa DOM
document.addEventListener("DOMContentLoaded", initLoginPage);