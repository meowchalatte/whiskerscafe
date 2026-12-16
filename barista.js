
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

  showLogin();
  showToast("You've signed out.");
});


/* =====================================================
   LOAD DASHBOARD
   ===================================================== */

async function loadDashboard() {
  try {
    const result = await staffRequest("staffDashboard");

    currentProfile = result.profile;

    currentMessages.catRoom = result.chats.catRoom || [];
    currentMessages.cafeLounge = result.chats.cafeLounge || [];

    renderProfile();
    renderMessages();

    showDashboard();

    if (currentProfile.role === "owner") {
      $("ownerPanel").classList.remove("hidden");
      await loadStaffAccounts();
    } else {
      $("ownerPanel").classList.add("hidden");
    }

  } catch (error) {
    if (
      error.message.toLowerCase().includes("session") ||
      error.message.toLowerCase().includes("active")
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
});


/* =====================================================
   INDEPENDENT STAFF MESSAGES
   ===================================================== */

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

    currentProfile = result.profile;
    currentMessages.catRoom = result.chats.catRoom || [];
    currentMessages.cafeLounge = result.chats.cafeLounge || [];

    renderProfile();
    renderMessages();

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

  } catch (error/* =====================================================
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
