/* =====================================================
   WHISKERS' CAFE — BARISTA PORTAL
   ===================================================== */

const STAFF_API =
  "https://script.google.com/macros/s/AKfycbxqMcRoZYDko01ZWfokn5z3fCrHDnPSgBn5IN3pmBJ_BevnLhQ7fLsn0J208Ol1VvcVqw/exec";

const SESSION_KEY = "whiskers_staff_token";

let staffToken = sessionStorage.getItem(SESSION_KEY) || "";
let currentProfile = null;
let currentRoom = "catRoom";
let currentMessages = {
  catRoom: [],
  cafeLounge: []
};

let toastTimer;


/* =====================================================
   HELPERS
   ===================================================== */

const $ = (id) => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function setButtonLoading(button, loading, originalText) {
  button.disabled = loading;
  button.textContent = loading ? "Please wait..." : originalText;
}

function formatTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}


/* =====================================================
   API REQUESTS
   ===================================================== */

async function staffRequest(action, payload = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(STAFF_API, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action,
        token: staffToken,
        ...payload
      }),
      cache: "no-store",
      signal: controller.signal
    });

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error(
        "The cafe server returned an invalid response. Please check the Apps Script deployment."
      );
    }

    if (!response.ok) {
      throw new Error("Could not connect to the cafe server.");
    }

    if (!result.success) {
      throw new Error(result.message || "Something went wrong.");
    }

    return result;

  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The server took too long to respond. Please try again.");
    }

    throw error;

  } finally {
    clearTimeout(timeout);
  }
}


/* =====================================================
   VIEW SWITCHING
   ===================================================== */

function showLogin() {
  $("loginView").classList.remove("hidden");
  $("dashboardView").classList.add("hidden");
}

function showDashboard() {
  $("loginView").classList.add("hidden");
  $("dashboardView").classList.remove("hidden");
}


/* =====================================================
   LOGIN
   ===================================================== */

$("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = $("loginButton");
  const originalText = "Sign in";

  $("loginError").textContent = "";

  const username = $("username").value.trim();
  const password = $("password").value;

  if (!username || !password) {
    $("loginError").textContent = "Please enter your username and password.";
    return;
  }

  setButtonLoading(button, true, originalText);

  try {
    staffToken = "";
    sessionStorage.removeItem(SESSION_KEY);

    const result = await staffRequest("staffLogin", {
      username,
      password
    });

    if (!result.token || !/^[a-f0-9-]{72}$/i.test(result.token)) {
      throw new Error("The server did not return a valid login session.");
    }

    staffToken = result.token;
    sessionStorage.setItem(SESSION_KEY, staffToken);

    const dashboard = await staffRequest("staffDashboard");

    applyDashboardData(dashboard);

    $("password").value = "";

  } catch (error) {
    staffToken = "";
    sessionStorage.removeItem(SESSION_KEY);

    showLogin();
    $("loginError").textContent = error.message;

  } finally {
    setButtonLoading(button, false, originalText);
  }
});


/* =====================================================
   LOGOUT
   ===================================================== */

$("logoutButton").addEventListener("click", async () => {
  try {
    await staffRequest("staffLogout");
  } catch (error) {
    // Clear the local session even if the server is unreachable.
  }

  staffToken = "";
  currentProfile = null;
  sessionStorage.removeItem(SESSION_KEY);
  shiftsLoaded = false;
  shiftState = null;
  shiftDirty = false;

  showLogin();
  showToast("You've signed out.");
});


/* =====================================================
   LOAD DASHBOARD
   ===================================================== */

function applyDashboardData(result) {
  if (!result.profile) {
    throw new Error("Your staff profile could not be loaded.");
  }

  currentProfile = result.profile;

  const chats = result.chats || {};

  currentMessages.catRoom = chats.catRoom || [];
  currentMessages.cafeLounge = chats.cafeLounge || [];

  renderProfile();
  renderMessages();

  if (currentProfile.role === "owner") {
    $("ownerPanel").classList.remove("hidden");
    loadStaffAccounts();
  } else {
    $("ownerPanel").classList.add("hidden");
  }

  if (!shiftsLoaded) {
    shiftsLoaded = true;
    loadShifts();
  }

  showDashboard();
}

async function loadDashboard() {
  try {
    const result = await staffRequest("staffDashboard");
    applyDashboardData(result);

  } catch (error) {
    const message = error.message.toLowerCase();

    if (
      message.includes("session") ||
      message.includes("active") ||
      message.includes("invalid staff")
    ) {
      staffToken = "";
      sessionStorage.removeItem(SESSION_KEY);
      showLogin();
    }

    throw error;
  }
}


/* =====================================================
   PROFILE DISPLAY
   ===================================================== */

function renderProfile() {
  const profile = currentProfile;

  $("welcomeName").textContent =
    profile.displayName || profile.username;

  $("profileName").textContent =
    profile.displayName || profile.username;

  $("profileRole").textContent =
    profile.role === "owner" ? "Cafe owner" : "Barista";

  $("profileAvailability").textContent =
    profile.availability || "Available";

  const avatar = $("profileAvatar");

  if (profile.photoUrl) {
    avatar.innerHTML =
      `<img src="${escapeHTML(profile.photoUrl)}" alt="Profile photo">`;

    avatar.querySelector("img").addEventListener("error", () => {
      avatar.textContent = (profile.displayName || "W").charAt(0).toUpperCase();
    }, { once: true });
  } else {
    avatar.textContent =
      (profile.displayName || "W").charAt(0).toUpperCase();
  }

  $("displayName").value = profile.displayName || "";
  $("photoUrl").value = profile.photoUrl || "";
  $("bio").value = profile.bio || "";
  $("greeting").value = profile.greeting || "";
  $("availability").value = profile.availability || "Available";
}


/* =====================================================
   PROFILE EDITOR
   ===================================================== */

$("editProfileButton").addEventListener("click", () => {
  $("profileEditor").classList.remove("hidden");
  $("profileEditor").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

$("closeProfileButton").addEventListener("click", () => {
  $("profileEditor").classList.add("hidden");
});

$("profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = event.submitter;
  const originalText = "Save profile";

  setButtonLoading(button, true, originalText);
  $("profileMessage").textContent = "";

  try {
    await staffRequest("staffUpdateProfile", {
      displayName: $("displayName").value.trim(),
      photoUrl: $("photoUrl").value.trim(),
      bio: $("bio").value.trim(),
      greeting: $("greeting").value.trim(),
      availability: $("availability").value
    });

    await loadDashboard();

    $("profileMessage").textContent = "Your profile has been updated.";
    showToast("Profile saved.");

  } catch (error) {
    $("profileMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});



/* =====================================================
   CHANGE PASSWORD
   ===================================================== */

$("passwordForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = $("changePasswordButton");
  const originalText = "Update password";
  const currentPassword = $("currentPassword").value;
  const newPassword = $("newStaffPassword").value;
  const confirmPassword = $("confirmStaffPassword").value;

  $("passwordMessage").textContent = "";

  if (newPassword.length < 12) {
    $("passwordMessage").textContent =
      "Your new password must be at least 12 characters.";
    return;
  }

  if (newPassword !== confirmPassword) {
    $("passwordMessage").textContent =
      "The new passwords do not match.";
    $("confirmStaffPassword").focus();
    return;
  }

  if (currentPassword === newPassword) {
    $("passwordMessage").textContent =
      "Your new password must be different from your current password.";
    return;
  }

  setButtonLoading(button, true, originalText);

  try {
    await staffRequest("staffChangePassword", {
      currentPassword,
      newPassword
    });

    $("passwordForm").reset();
    $("passwordMessage").textContent =
      "Your password has been changed successfully.";
    showToast("Password updated.");
  } catch (error) {
    $("passwordMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});


/* =====================================================
   CHAT ROOM TABS
   ===================================================== */

document.querySelectorAll(".room-tab").forEach(button => {
  button.addEventListener("click", () => {
    currentRoom = button.dataset.room;

    document.querySelectorAll(".room-tab").forEach(tab => {
      tab.classList.toggle("active", tab === button);
    });

    $("roomTitle").textContent =
      currentRoom === "catRoom" ? "Cat Room" : "Cafe Lounge";

    $("roomDescription").textContent =
      currentRoom === "catRoom"
        ? "Messages from dine-in guests."
        : "Conversations from the cafe community.";

    renderMessages();
  });
});


/* =====================================================
   RENDER MESSAGES
   ===================================================== */

function renderMessages() {
  const list = $("messagesList");
  const messages = currentMessages[currentRoom] || [];

  $("messageCount").textContent =
    `${messages.length} message${messages.length === 1 ? "" : "s"}`;

  if (!messages.length) {
    list.innerHTML = `
      <p class="empty-state">No conversations here just yet.</p>
    `;
    return;
  }

  list.innerHTML = messages.map(message => {
    const isHidden =
      String(message.status).toLowerCase() === "hidden";

    const isBarista =
      String(message.role).toLowerCase() === "barista";

    const role = isBarista ? "Barista" : "Guest";

    return `
      <article class="message-card ${isHidden ? "hidden-message" : ""}">
        <div class="message-top">
          <span class="message-author">
            ${escapeHTML(message.name)}
          </span>

          <div class="message-meta">
            <span class="role-tag ${isBarista ? "barista" : ""}">
              ${role}
            </span>
            <span>${escapeHTML(formatTime(message.time))}</span>
            ${isHidden ? "<span>Hidden</span>" : ""}
          </div>
        </div>

        <p class="message-text">${escapeHTML(message.message)}</p>

        <div class="message-actions">
          <button
            type="button"
            data-action="reply"
            data-id="${escapeHTML(message.id)}"
          >Reply</button>

          <button
            type="button"
            data-action="moderate"
            data-id="${escapeHTML(message.id)}"
            data-status="${isHidden ? "Visible" : "Hidden"}"
          >${isHidden ? "Restore" : "Hide message"}</button>
        </div>

        <div class="reply-area hidden" id="reply-${escapeHTML(message.id)}">
          <form class="reply-box" data-reply-form="${escapeHTML(message.id)}">
            <input
              type="text"
              name="reply"
              maxlength="500"
              placeholder="Write a reply..."
              required
            >
            <button type="submit">Send</button>
          </form>
        </div>
      </article>
    `;
  }).join("");
}


/* =====================================================
   MESSAGE ACTIONS
   ===================================================== */

$("messagesList").addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const messageId = button.dataset.id;

  if (action === "reply") {
    const replyArea = document.getElementById("reply-" + messageId);

    if (replyArea) {
      replyArea.classList.toggle("hidden");

      const input = replyArea.querySelector("input");

      if (!replyArea.classList.contains("hidden")) {
        input.focus();
      }
    }

    return;
  }

  if (action === "moderate") {
    const status = button.dataset.status;

    const confirmed = confirm(
      status === "Hidden"
        ? "Hide this message? It can be restored later."
        : "Restore this message?"
    );

    if (!confirmed) return;

    button.disabled = true;

    try {
      await staffRequest("staffModerate", {
        room: currentRoom,
        messageId,
        status
      });

      showToast(
        status === "Hidden" ? "Message hidden." : "Message restored."
      );

      await refreshDashboard();

    } catch (error) {
      showToast(error.message);
      button.disabled = false;
    }
  }
});


$("messagesList").addEventListener("submit", async (event) => {
  const form = event.target.closest("form[data-reply-form]");

  if (!form) return;

  event.preventDefault();

  const input = form.querySelector("input");
  const button = form.querySelector("button");
  const message = input.value.trim();

  if (!message) return;

  button.disabled = true;
  button.textContent = "Sending...";

  try {
    await staffRequest("staffReply", {
      room: currentRoom,
      message
    });

    showToast("Reply sent.");
    await refreshDashboard();

  } catch (error) {
    showToast(error.message);
    button.disabled = false;
    button.textContent = "Send";
  }
});


/* =====================================================
   REFRESH
   ===================================================== */

async function refreshDashboard() {
  try {
    const result = await staffRequest("staffDashboard");

    applyDashboardData(result);

  } catch (error) {
    showToast(error.message);
  }
}

$("refreshButton").addEventListener("click", async () => {
  $("refreshButton").disabled = true;

  await refreshDashboard();

  $("refreshButton").disabled = false;
  showToast("Conversations refreshed.");
});


/* =====================================================
   OWNER — CREATE STAFF ACCOUNT
   ===================================================== */

$("createStaffForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = event.submitter;
  const originalText = "Create barista account";

  setButtonLoading(button, true, originalText);
  $("staffMessage").textContent = "";

  try {
    await staffRequest("staffCreateAccount", {
      username: $("newUsername").value.trim(),
      displayName: $("newDisplayName").value.trim(),
      password: $("newPassword").value
    });

    $("createStaffForm").reset();

    $("staffMessage").textContent = "Account created successfully.";
    showToast("New barista account created.");

    await loadStaffAccounts();

  } catch (error) {
    $("staffMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});


/* =====================================================
   OWNER — STAFF ACCOUNT LIST
   ===================================================== */

async function loadStaffAccounts() {
  const list = $("staffList");

  try {
    const result = await staffRequest("staffListAccounts");

    if (!result.accounts.length) {
      list.textContent = "No staff accounts yet.";
      return;
    }

    list.innerHTML = result.accounts.map(account => {
      const isOwner = account.role === "owner";

      return `
        <div class="staff-item">
          <div>
            <strong>${escapeHTML(account.displayName || account.username)}</strong>
            <small>
              @${escapeHTML(account.username)}
              · ${escapeHTML(account.role)}
              · ${account.active ? "Active" : "Inactive"}
            </small>
          </div>

          ${isOwner ? `
            <span class="role-tag">Owner</span>
          ` : `
            <button
              class="outline-btn"
              type="button"
              data-staff-toggle="${escapeHTML(account.username)}"
              data-active="${account.active ? "false" : "true"}"
            >
              ${account.active ? "Deactivate" : "Activate"}
            </button>
          `}
        </div>
      `;
    }).join("");

  } catch (error) {
    list.textContent = error.message;
  }
}


$("staffList").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-staff-toggle]");

  if (!button) return;

  const username = button.dataset.staffToggle;
  const active = button.dataset.active === "true";

  const confirmed = confirm(
    `${active ? "Activate" : "Deactivate"} ${username}'s account?`
  );

  if (!confirmed) return;

  button.disabled = true;

  try {
    await staffRequest("staffSetAccountActive", {
      username,
      active
    });

    showToast("Staff account updated.");
    await loadStaffAccounts();

  } catch (error) {
    showToast(error.message);
    button.disabled = false;
  }
});


/* =====================================================
   WEEKLY SHIFTS (Monday to Saturday)
   ===================================================== */

const SHIFT_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHIFT_DEFAULT_START = "09:00";
const SHIFT_DEFAULT_END = "17:00";
const SHIFT_REPEAT_OPTIONS_MAX = 8;

let shiftState = null;      // the week currently on screen, from the server
let shiftsLoaded = false;   // true once the first load has been started
let shiftDirty = false;     // true when there are unsaved edits
let shiftBusy = false;

/* Dates are "yyyy-mm-dd" text; math is done in UTC so time zones can't shift a day. */

function isoToUtcMs(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function addDaysISO(iso, days) {
  return new Date(isoToUtcMs(iso) + days * 86400000).toISOString().slice(0, 10);
}

function formatShiftDate(iso, options) {
  return new Date(isoToUtcMs(iso)).toLocaleDateString([], { timeZone: "UTC", ...options });
}

function formatShiftTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;

  return hour + ":" + String(minutes).padStart(2, "0") + " " + suffix;
}

function formatWeekRange(weekStart) {
  const first = formatShiftDate(weekStart, { month: "short", day: "numeric" });
  const last = formatShiftDate(addDaysISO(weekStart, 5), {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return first + " – " + last;
}

function setShiftBusy(busy) {
  shiftBusy = busy;
  updateShiftControls();
}

function updateShiftControls() {
  const state = shiftState;
  const hasEditableDay = !!state && state.dates.some((date) => date >= state.today);
  const hasRepeatOptions = $("repeatWeeks").options.length > 0 && !$("repeatWeeks").options[0].disabled;

  $("prevWeekButton").disabled = shiftBusy || !state || state.weekStart <= state.minWeek;
  $("nextWeekButton").disabled = shiftBusy || !state || state.weekStart >= state.maxWeek;
  $("thisWeekButton").disabled = shiftBusy || (!!state && state.weekStart === state.currentWeek);
  $("saveShiftsButton").disabled = shiftBusy || !hasEditableDay;
  $("repeatShiftsButton").disabled = shiftBusy || !hasRepeatOptions;
  $("repeatWeeks").disabled = shiftBusy || !hasRepeatOptions;
}

async function loadShifts(weekStart) {
  setShiftBusy(true);

  try {
    shiftState = await staffRequest("staffGetShifts", weekStart ? { weekStart } : {});
    shiftDirty = false;
    $("shiftMessage").textContent = "";
    renderShifts();
  } catch (error) {
    $("shiftMessage").textContent = error.message;
  } finally {
    setShiftBusy(false);
  }
}

function renderShifts() {
  const state = shiftState;
  const mine = {};

  state.mine.forEach((shift) => { mine[shift.date] = shift; });

  $("weekLabel").textContent = formatWeekRange(state.weekStart);

  $("shiftRows").innerHTML = state.dates.map((date, index) => {
    const shift = mine[date];
    const dayName = SHIFT_DAYS[index];
    const isPast = date < state.today;
    const isToday = date === state.today;
    const dateText = formatShiftDate(date, { month: "short", day: "numeric" });

    const classes = ["shift-row"];
    if (!shift) classes.push("is-off");
    if (isPast) classes.push("is-past");
    if (isToday) classes.push("is-today");

    return `
      <div class="${classes.join(" ")}" data-date="${date}" data-label="${dayName}">
        <div class="shift-day">
          <strong>${dayName}</strong>
          <small>${escapeHTML(dateText)}${isToday ? " · Today" : ""}</small>
        </div>

        <label class="shift-toggle">
          <input type="checkbox" class="shift-working"
            ${shift ? "checked" : ""} ${isPast ? "disabled" : ""}>
          <span>Working</span>
        </label>

        <div class="shift-times">
          <input type="time" class="shift-start" step="900"
            value="${shift ? shift.start : SHIFT_DEFAULT_START}"
            ${isPast ? "disabled" : ""} aria-label="${dayName} start time">
          <span>to</span>
          <input type="time" class="shift-end" step="900"
            value="${shift ? shift.end : SHIFT_DEFAULT_END}"
            ${isPast ? "disabled" : ""} aria-label="${dayName} end time">
        </div>

        <span class="shift-off-label">Day off</span>
      </div>
    `;
  }).join("");

  renderRepeatOptions();
  renderTeamSchedule();
  updateShiftControls();
}

function renderRepeatOptions() {
  const state = shiftState;
  const select = $("repeatWeeks");
  const previous = select.value;
  const weeksLeft = Math.floor(
    (isoToUtcMs(state.maxWeek) - isoToUtcMs(state.weekStart)) / (7 * 86400000)
  );
  const count = Math.min(SHIFT_REPEAT_OPTIONS_MAX, weeksLeft);

  if (count < 1) {
    select.innerHTML = '<option disabled>No weeks left</option>';
    return;
  }

  let options = "";

  for (let weeks = 1; weeks <= count; weeks++) {
    options += `<option value="${weeks}">${weeks} week${weeks === 1 ? "" : "s"}</option>`;
  }

  select.innerHTML = options;

  if (previous && Number(previous) <= count) select.value = previous;
}

function renderTeamSchedule() {
  const state = shiftState;

  if (!state.team.length) {
    $("teamSchedule").innerHTML = '<p class="empty-state">No staff to show yet.</p>';
    return;
  }

  const head = state.dates.map((date, index) => `
    <th scope="col">
      ${SHIFT_DAYS[index].slice(0, 3)}
      <small>${escapeHTML(formatShiftDate(date, { month: "short", day: "numeric" }))}</small>
    </th>
  `).join("");

  const body = state.team.map((person) => {
    const byDate = {};
    person.shifts.forEach((shift) => { byDate[shift.date] = shift; });

    const isMe = !!currentProfile &&
      person.username.toLowerCase() === String(currentProfile.username).toLowerCase();

    const cells = state.dates.map((date) => {
      const shift = byDate[date];

      return shift
        ? `<td><span class="team-shift">${formatShiftTime(shift.start)} –<br>${formatShiftTime(shift.end)}</span></td>`
        : '<td><span class="shift-none">–</span></td>';
    }).join("");

    return `
      <tr class="${isMe ? "is-me" : ""}">
        <th scope="row">
          ${escapeHTML(person.displayName || person.username)}${isMe ? " <small>(you)</small>" : ""}
        </th>
        ${cells}
      </tr>
    `;
  }).join("");

  $("teamSchedule").innerHTML = `
    <table class="team-table">
      <thead><tr><th scope="col">Team</th>${head}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  `;
}

/* Reads the form and returns the shifts for days that haven't passed.
   Throws a friendly error if a time is missing or the end is before the start. */
function collectShifts() {
  const shifts = [];

  document.querySelectorAll("#shiftRows .shift-row").forEach((row) => {
    const date = row.dataset.date;

    if (date < shiftState.today) return;
    if (!row.querySelector(".shift-working").checked) return;

    const start = row.querySelector(".shift-start").value;
    const end = row.querySelector(".shift-end").value;
    const label = row.dataset.label;

    if (!start || !end) {
      throw new Error("Set a start and end time for " + label + ".");
    }

    if (end <= start) {
      throw new Error(label + ": the end time must be after the start time.");
    }

    shifts.push({ date, start, end });
  });

  return shifts;
}

async function goToWeek(weekStart) {
  if (shiftDirty && !confirm("You have unsaved changes to this week. Discard them?")) {
    return;
  }

  await loadShifts(weekStart);
}

$("prevWeekButton").addEventListener("click", () => {
  if (shiftState) goToWeek(addDaysISO(shiftState.weekStart, -7));
});

$("nextWeekButton").addEventListener("click", () => {
  if (shiftState) goToWeek(addDaysISO(shiftState.weekStart, 7));
});

$("thisWeekButton").addEventListener("click", () => {
  goToWeek(shiftState ? shiftState.currentWeek : undefined);
});

$("shiftRows").addEventListener("change", (event) => {
  const row = event.target.closest(".shift-row");

  if (!row) return;

  shiftDirty = true;

  if (event.target.classList.contains("shift-working")) {
    row.classList.toggle("is-off", !event.target.checked);
  }
});

$("shiftForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!shiftState) return;

  const button = $("saveShiftsButton");
  const originalText = "Save this week";
  let shifts;

  $("shiftMessage").textContent = "";

  try {
    shifts = collectShifts();
  } catch (error) {
    $("shiftMessage").textContent = error.message;
    return;
  }

  setShiftBusy(true);
  setButtonLoading(button, true, originalText);

  try {
    await staffRequest("staffSaveShifts", { weekStart: shiftState.weekStart, shifts });
    await loadShifts(shiftState.weekStart);
    $("shiftMessage").textContent = "Your shifts for this week are saved.";
    showToast("Shifts saved.");
  } catch (error) {
    $("shiftMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
    setShiftBusy(false);
  }
});

$("repeatShiftsButton").addEventListener("click", async () => {
  if (!shiftState) return;

  const weeks = Number($("repeatWeeks").value);

  if (!weeks) return;

  const confirmed = confirm(
    "Copy this week's schedule to the next " + weeks + " week" + (weeks === 1 ? "" : "s") +
    "? Any shifts already set for those weeks will be replaced."
  );

  if (!confirmed) return;

  const button = $("repeatShiftsButton");
  const originalText = "Repeat";
  let shifts;

  $("shiftMessage").textContent = "";

  try {
    shifts = collectShifts();
  } catch (error) {
    $("shiftMessage").textContent = error.message;
    return;
  }

  setShiftBusy(true);
  setButtonLoading(button, true, originalText);

  try {
    // Save this week first so the copy uses exactly what's on screen
    await staffRequest("staffSaveShifts", { weekStart: shiftState.weekStart, shifts });
    await staffRequest("staffCopyShifts", { weekStart: shiftState.weekStart, weeks });
    await loadShifts(shiftState.weekStart);
    $("shiftMessage").textContent =
      "Saved, and copied to the next " + weeks + " week" + (weeks === 1 ? "" : "s") + ".";
    showToast("Schedule repeated.");
  } catch (error) {
    $("shiftMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
    setShiftBusy(false);
  }
});


/* =====================================================
   INITIAL SESSION CHECK
   ===================================================== */

async function initializePortal() {
  if (!staffToken) {
    showLogin();
    return;
  }

  try {
    await loadDashboard();
  } catch (error) {
    staffToken = "";
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
    $("loginError").textContent = error.message;
  }
}

initializePortal();
