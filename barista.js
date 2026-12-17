// Whiskers' Cafe barista portal

const STAFF_API =
  "https://script.google.com/macros/s/AKfycbxqMcRoZYDko01ZWfokn5z3fCrHDnPSgBn5IN3pmBJ_BevnLhQ7fLsn0J208Ol1VvcVqw/exec";

const SESSION_KEY = "whiskers_staff_token";

const TOAST_DURATION_MS = 3000;
const AUTO_REFRESH_MS = 20000;
const MIN_PASSWORD_LENGTH = 12;
const PHOTO_SIZE_PX = 160;
const PHOTO_QUALITY = 0.75;

let staffToken = sessionStorage.getItem(SESSION_KEY) || "";
let currentProfile = null;
let shiftWeek = null;
let currentRoom = "catRoom";
let currentMessages = {
  catRoom: [],
  cafeLounge: []
};

let toastTimer;

function clearSession() {
  staffToken = "";
  currentProfile = null;
  sessionStorage.removeItem(SESSION_KEY);
}


// ===== Helpers =====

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
  }, TOAST_DURATION_MS);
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


// ===== API requests =====

async function staffRequest(action, payload = {}) {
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
    })
  });

  if (!response.ok) {
    throw new Error("Could not connect to the cafe server.");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
}


// ===== View switching =====

function showLogin() {
  $("loginView").classList.remove("hidden");
  $("dashboardView").classList.add("hidden");
}

function showDashboard() {
  $("loginView").classList.add("hidden");
  $("dashboardView").classList.remove("hidden");
}


// ===== Login =====

$("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = $("loginButton");
  const originalText = "Sign in";

  $("loginError").textContent = "";

  setButtonLoading(button, true, originalText);

  try {
    const result = await staffRequest("staffLogin", {
      username: $("username").value.trim(),
      password: $("password").value
    });

    staffToken = result.token;
    sessionStorage.setItem(SESSION_KEY, staffToken);

    $("password").value = "";

    await loadDashboard();

  } catch (error) {
    $("loginError").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});


// ===== Logout =====

$("logoutButton").addEventListener("click", async () => {
  try {
    await staffRequest("staffLogout");
  } catch (error) {
    // Clear the local session even if the server is unreachable.
  }

  clearSession();
  showLogin();
  showToast("You've signed out.");
});


// ===== Load dashboard =====

function storeDashboard(result) {
  currentProfile = result.profile;
  currentMessages.catRoom = result.chats.catRoom || [];
  currentMessages.cafeLounge = result.chats.cafeLounge || [];
}

async function loadDashboard() {
  try {
    storeDashboard(await staffRequest("staffDashboard"));

    renderProfile();
    renderMessages();

    showDashboard();

    if (currentProfile.role === "owner") {
      $("ownerPanel").classList.remove("hidden");
      await loadStaffAccounts();
    } else {
      $("ownerPanel").classList.add("hidden");
    }

    await loadShifts();

  } catch (error) {
    if (
      error.message.toLowerCase().includes("session") ||
      error.message.toLowerCase().includes("active")
    ) {
      clearSession();
      showLogin();
    }

    throw error;
  }
}


// ===== Profile display =====

function renderProfile(fillForm = true) {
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

  if (!fillForm) return;

  $("displayName").value = profile.displayName || "";
  $("photoUrl").value = profile.photoUrl || "";
  $("bio").value = profile.bio || "";
  $("greeting").value = profile.greeting || "";
  $("availability").value = profile.availability || "Available";
}


// ===== Profile editor =====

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

  const button = event.submitter || event.target.querySelector("button[type=submit]");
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


/* Upload a photo from the phone/computer. It is shrunk to a small square
   and stored in the same "photoUrl" field, so no image hosting is needed. */
$("photoFile").addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    const img = new Image();

    img.onload = () => {
      const size = PHOTO_SIZE_PX;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;

      canvas.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);

      $("photoUrl").value = canvas.toDataURL("image/jpeg", PHOTO_QUALITY);
      $("profileMessage").textContent =
        "Photo ready. Press \"Save profile\" to keep it.";
    };

    img.onerror = () => {
      $("profileMessage").textContent = "That file couldn't be read as an image.";
    };

    img.src = reader.result;
  };

  reader.readAsDataURL(file);
});


// ===== Change password =====

$("passwordForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = $("changePasswordButton");
  const originalText = "Update password";
  const currentPassword = $("currentPassword").value;
  const newPassword = $("newStaffPassword").value;
  const confirmPassword = $("confirmStaffPassword").value;

  $("passwordMessage").textContent = "";

  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    $("passwordMessage").textContent =
      `Your new password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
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


// ===== Shifts =====
// Baristas plan their own week (Monday to Saturday). A day that isn't
// ticked is a day off. The server decides which weeks can be edited.

const DEFAULT_SHIFT_START = "09:00";
const DEFAULT_SHIFT_END = "17:00";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function addDaysToDate(isoDate, days) {
  return new Date(Date.parse(isoDate + "T00:00:00Z") + days * MS_PER_DAY)
    .toISOString()
    .slice(0, 10);
}

function formatShiftDate(isoDate) {
  return new Date(isoDate + "T00:00:00").toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function formatShiftTime(time) {
  return new Date("1970-01-01T" + time).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });
}

function formatShiftRange(shift) {
  return `${formatShiftTime(shift.start)} – ${formatShiftTime(shift.end)}`;
}

async function loadShifts(weekStart = "") {
  try {
    shiftWeek = await staffRequest("staffGetShifts", { weekStart });
    renderShifts();
  } catch (error) {
    showToast(error.message);
  }
}

function renderShifts() {
  const week = shiftWeek;
  const lastDay = week.dates[week.dates.length - 1];

  $("weekLabel").textContent =
    `${formatShiftDate(week.weekStart)} – ${formatShiftDate(lastDay)}` +
    (week.weekStart === week.currentWeek ? " (this week)" : "");

  $("prevWeek").disabled = week.weekStart <= week.minWeek;
  $("nextWeek").disabled = week.weekStart >= week.maxWeek;
  $("shiftMessage").textContent = "";

  renderMyShifts();
  renderTeamShifts();
}

function renderMyShifts() {
  const week = shiftWeek;
  const myShifts = {};

  week.mine.forEach(shift => {
    myShifts[shift.date] = shift;
  });

  $("myShiftDays").innerHTML = week.dates.map(date => {
    const shift = myShifts[date];
    const dateLabel = escapeHTML(formatShiftDate(date));

    // Days that have passed can't be changed
    if (date < week.today) {
      return `
        <div class="shift-row past">
          <span>${dateLabel}</span>
          <span>${shift ? escapeHTML(formatShiftRange(shift)) : "Day off"}</span>
        </div>
      `;
    }

    return `
      <div class="shift-row" data-date="${escapeHTML(date)}">
        <label class="shift-working">
          <input type="checkbox" ${shift ? "checked" : ""}>
          ${dateLabel}
          ${date === week.today ? `<span class="role-tag">Today</span>` : ""}
        </label>

        <input
          class="shift-start"
          type="time"
          aria-label="Start time"
          value="${shift ? shift.start : DEFAULT_SHIFT_START}"
          ${shift ? "" : "disabled"}
        >

        <input
          class="shift-end"
          type="time"
          aria-label="End time"
          value="${shift ? shift.end : DEFAULT_SHIFT_END}"
          ${shift ? "" : "disabled"}
        >
      </div>
    `;
  }).join("");
}

function renderTeamShifts() {
  const week = shiftWeek;
  const me = String(currentProfile.username).toLowerCase();

  $("teamShifts").innerHTML = week.dates.map(date => {
    const working = [];

    week.team.forEach(person => {
      const shift = person.shifts.find(item => item.date === date);

      if (shift) {
        working.push({
          name: person.displayName,
          isMe: person.username.toLowerCase() === me,
          shift
        });
      }
    });

    working.sort((a, b) => a.shift.start.localeCompare(b.shift.start));

    return `
      <div class="shift-day">
        <h3>
          ${escapeHTML(formatShiftDate(date))}
          ${date === week.today ? `<span class="role-tag">Today</span>` : ""}
        </h3>

        ${working.length ? working.map(item => `
          <div class="shift-item ${item.isMe ? "mine" : ""}">
            <span>
              <strong>${escapeHTML(item.name)}</strong>
              ${item.isMe ? "(you)" : ""}
            </span>
            <span>${escapeHTML(formatShiftRange(item.shift))}</span>
          </div>
        `).join("") : `<p class="muted">No one yet.</p>`}
      </div>
    `;
  }).join("");
}

// Reads the ticked days from the form. Unticked days are days off.
function collectMyShifts() {
  const shifts = [];

  document.querySelectorAll("#myShiftDays .shift-row[data-date]").forEach(row => {
    if (!row.querySelector("input[type=checkbox]").checked) return;

    shifts.push({
      date: row.dataset.date,
      start: row.querySelector(".shift-start").value,
      end: row.querySelector(".shift-end").value
    });
  });

  return shifts;
}

function saveMyShifts() {
  return staffRequest("staffSaveShifts", {
    weekStart: shiftWeek.weekStart,
    shifts: collectMyShifts()
  });
}

// Tick a day to set times for it, untick it for a day off
$("myShiftDays").addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return;

  event.target.closest(".shift-row")
    .querySelectorAll("input[type=time]")
    .forEach(input => {
      input.disabled = !event.target.checked;
    });
});

$("prevWeek").addEventListener("click", () => {
  loadShifts(addDaysToDate(shiftWeek.weekStart, -7));
});

$("nextWeek").addEventListener("click", () => {
  loadShifts(addDaysToDate(shiftWeek.weekStart, 7));
});

$("myShiftsForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = event.submitter || event.target.querySelector("button[type=submit]");
  const originalText = "Save my week";

  setButtonLoading(button, true, originalText);
  $("shiftMessage").textContent = "";

  try {
    await saveMyShifts();
    await loadShifts(shiftWeek.weekStart);

    $("shiftMessage").textContent = "Your shifts have been saved.";
    showToast("Shifts saved.");

  } catch (error) {
    $("shiftMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});

$("repeatButton").addEventListener("click", async () => {
  const button = $("repeatButton");
  const weeks = Number($("repeatWeeks").value);
  const plural = weeks === 1 ? "" : "s";

  const confirmed = confirm(
    `Copy this week into the next ${weeks} week${plural}? ` +
    "Those weeks will be replaced, including days off."
  );

  if (!confirmed) return;

  button.disabled = true;
  $("shiftMessage").textContent = "";

  try {
    // Save what's on screen first, so the copy matches it
    await saveMyShifts();

    await staffRequest("staffCopyShifts", {
      weekStart: shiftWeek.weekStart,
      weeks
    });

    await loadShifts(shiftWeek.weekStart);

    $("shiftMessage").textContent =
      `Copied into the next ${weeks} week${plural}.`;
    showToast("Schedule repeated.");

  } catch (error) {
    $("shiftMessage").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});


// ===== Chat room tabs =====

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


// ===== Render messages =====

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


// ===== Independent staff messages =====

$("staffComposeForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const input = $("staffChatMessage");
  const button = $("staffComposeButton");
  const message = input.value.trim();
  const originalText = "Send message";

  $("staffComposeMessage").textContent = "";

  if (!message) {
    $("staffComposeMessage").textContent = "Write a message first.";
    return;
  }

  setButtonLoading(button, true, originalText);

  try {
    await staffRequest("staffReply", {
      room: currentRoom,
      message
    });

    input.value = "";
    $("staffComposeMessage").textContent = "Your message has been posted.";
    showToast(currentRoom === "catRoom"
      ? "Posted in Cat Room."
      : "Posted in Cafe Lounge.");

    await refreshDashboard();
  } catch (error) {
    $("staffComposeMessage").textContent = error.message;
  } finally {
    setButtonLoading(button, false, originalText);
  }
});


// ===== Message actions =====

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


// ===== Refresh =====

async function refreshDashboard({ silent = false, force = true } = {}) {
  try {
    const before = JSON.stringify(currentMessages);

    storeDashboard(await staffRequest("staffDashboard"));

    // Don't overwrite the profile form while the barista may be editing it.
    renderProfile(false);

    // Don't wipe a half-written reply during background refreshes.
    const typing = [...document.querySelectorAll(".reply-box input")]
      .some(input => input.value.trim());

    if (force || (before !== JSON.stringify(currentMessages) && !typing)) {
      renderMessages();
    }

  } catch (error) {
    if (!silent) showToast(error.message);
  }
}

// Keep the chat feeling live: quietly check for new messages every 20 seconds.
setInterval(() => {
  if (!staffToken || document.hidden) return;
  if ($("dashboardView").classList.contains("hidden")) return;
  refreshDashboard({ silent: true, force: false });
}, AUTO_REFRESH_MS);

$("refreshButton").addEventListener("click", async () => {
  $("refreshButton").disabled = true;

  await refreshDashboard();

  $("refreshButton").disabled = false;
  showToast("Conversations refreshed.");
});


// ===== Owner — create staff account =====

$("createStaffForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = event.submitter || event.target.querySelector("button[type=submit]");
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


// ===== Owner — staff account list =====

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


// ===== Initial session check =====

async function initializePortal() {
  if (!staffToken) {
    showLogin();
    return;
  }

  try {
    await loadDashboard();
  } catch (error) {
    clearSession();
    showLogin();
  }
}

initializePortal();
