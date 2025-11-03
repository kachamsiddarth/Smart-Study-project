// === AUTHENTICATION LOGIC ===
function toggleAuth(mode) {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const authTitle = document.getElementById("auth-title");

  if (mode === "signup") {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    authTitle.textContent = "Sign Up";
  } else {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    authTitle.textContent = "Login";
  }
}

function signup() {
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.username === username)) {
    alert("Username already exists. Try another one.");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully! You can now log in.");
  toggleAuth("login");
}

function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.username === username && u.password === password);

  if (validUser) {
    localStorage.setItem("loggedInUser", username);
    alert("Login successful!");
    window.location.href = "planner.html";
  } else {
    alert("Invalid username or password.");
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "auth.html";
}

function checkAuth() {
  const loggedInUser = localStorage.getItem("loggedInUser");
  if (!loggedInUser && window.location.pathname.includes("planner.html")) {
    alert("Please log in first.");
    window.location.href = "auth.html";
  }
  if (loggedInUser && document.getElementById("usernameDisplay")) {
    document.getElementById("usernameDisplay").textContent = `👋 Welcome, ${loggedInUser}!`;
  }
}


// ---------- PLANNER + DASHBOARD ----------
function addSubject() {
  const subject = document.getElementById('subject').value;
  const deadline = document.getElementById('deadline').value;
  const hours = parseFloat(document.getElementById('hours').value);

  if (!subject || !deadline || !hours) {
    alert('Please fill out all fields.');
    return;
  }

  const user = localStorage.getItem('loggedInUser');
  const key = `schedule_${user}`;
  const schedule = JSON.parse(localStorage.getItem(key)) || [];

  schedule.push({ subject, deadline, hours, progress: 0 });
  localStorage.setItem(key, JSON.stringify(schedule));

  displaySchedule();
  checkReminders();
}

function displaySchedule() {
  const user = localStorage.getItem('loggedInUser');
  const scheduleDiv = document.getElementById('schedule');
  const key = `schedule_${user}`;
  const schedule = JSON.parse(localStorage.getItem(key)) || [];

  if (schedule.length === 0) {
    scheduleDiv.innerHTML = '<p>No subjects added yet.</p>';
    updateDashboard(0, 0);
    return;
  }

  scheduleDiv.innerHTML = '';
  let totalProgress = 0;

  schedule.forEach((item, index) => {
    const deadlineDate = new Date(item.deadline);
    const today = new Date();
    const diffTime = deadlineDate - today;
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const remainingHours = item.hours - item.progress;
    const dailyHours = (remainingHours / (daysLeft > 0 ? daysLeft : 1)).toFixed(1);

    const progressPercent = Math.min((item.progress / item.hours) * 100, 100).toFixed(1);
    totalProgress += parseFloat(progressPercent);

    const div = document.createElement('div');
    div.className = 'subject-card';
    div.innerHTML = `
      <h3>${item.subject}</h3>
      <p><strong>Deadline:</strong> ${item.deadline}</p>
      <p><strong>Total Hours:</strong> ${item.hours}</p>
      <p><strong>Completed:</strong> ${item.progress} hrs (${progressPercent}%)</p>
      <div class="progress-bar-container">
        <div class="progress-bar" style="width:${progressPercent}%"></div>
      </div>
      <p>📅 Study <strong>${dailyHours}</strong> hrs/day until deadline</p>
      <input type="number" id="update-${index}" placeholder="Add hours studied" min="0" step="0.5" />
      <button class="update-btn" onclick="updateProgress(${index})">Update Progress</button>
      <button class="remove-btn" onclick="removeSubject(${index})">❌ Remove</button>
    `;
    scheduleDiv.appendChild(div);
  });

  const averageProgress = totalProgress / schedule.length;
  updateDashboard(schedule.length, averageProgress);
}

function updateProgress(index) {
  const user = localStorage.getItem('loggedInUser');
  const key = `schedule_${user}`;
  const schedule = JSON.parse(localStorage.getItem(key)) || [];
  const input = document.getElementById(`update-${index}`);
  const addedHours = parseFloat(input.value);

  if (!addedHours || addedHours <= 0) {
    alert("Enter valid study hours.");
    return;
  }

  schedule[index].progress = Math.min(schedule[index].progress + addedHours, schedule[index].hours);
  localStorage.setItem(key, JSON.stringify(schedule));
  displaySchedule();
}

function updateDashboard(totalSubjects, averageProgress) {
  const dashboard = document.getElementById('dashboard-summary');
  if (!dashboard) return;

  if (totalSubjects === 0) {
    dashboard.innerHTML = `<p>No subjects added yet.</p>`;
  } else {
    dashboard.innerHTML = `
      <h2>📊 Study Dashboard</h2>
      <p><strong>Subjects:</strong> ${totalSubjects}</p>
      <p><strong>Overall Progress:</strong> ${averageProgress.toFixed(1)}%</p>
      <div class="progress-bar-container overall">
        <div class="progress-bar" style="width:${averageProgress}%"></div>
      </div>
    `;
  }
}

function removeSubject(index) {
  const user = localStorage.getItem('loggedInUser');
  const key = `schedule_${user}`;
  const schedule = JSON.parse(localStorage.getItem(key)) || [];
  schedule.splice(index, 1);
  localStorage.setItem(key, JSON.stringify(schedule));
  displaySchedule();
}


// ---------- REMINDER FEATURE ----------
document.addEventListener("DOMContentLoaded", () => {
  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }
  checkReminders();
  setInterval(checkReminders, 30 * 60 * 1000);
});

function checkReminders() {
  const user = localStorage.getItem("loggedInUser");
  if (!user) return;

  const key = `schedule_${user}`;
  const schedule = JSON.parse(localStorage.getItem(key)) || [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  schedule.forEach(sub => {
    const deadline = new Date(sub.deadline);
    deadline.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      showReminder(sub.subject, sub.deadline);
    }
  });
}

function showReminder(subject, date) {
  const message = `Reminder: Your ${subject} study deadline is tomorrow (${date})!`;

  if (Notification.permission === "granted") {
    new Notification("📚 Study Reminder", { body: message });
  } else {
    const reminderDiv = document.createElement("div");
    reminderDiv.textContent = message;
    reminderDiv.style.cssText = `
      position: fixed; bottom: 20px; right: 20px;
      background: #1976d2; color: white;
      padding: 14px 22px; border-radius: 10px;
      font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      z-index: 10000; animation: fadeIn 0.5s ease;
    `;
    document.body.appendChild(reminderDiv);
    setTimeout(() => reminderDiv.remove(), 6000);
  }
}


// ---------- COMMUNITY (LOCAL DISCUSSION BOARD) ----------
function loadCommunity() {
  const feed = document.getElementById("communityFeed");
  if (!feed) return;

  const posts = JSON.parse(localStorage.getItem("communityPosts")) || [];
  feed.innerHTML = "";

  posts.reverse().forEach(post => {
    const div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML = `
      <h4>${post.author}</h4>
      <p>${post.content}</p>
      <small>🕒 ${new Date(post.date).toLocaleString()}</small>
    `;
    feed.appendChild(div);
  });
}

function addPost() {
  const author = document.getElementById("postAuthor").value.trim() || "Anonymous";
  const content = document.getElementById("postContent").value.trim();

  if (!content) {
    alert("Please write something before posting.");
    return;
  }

  const newPost = {
    author,
    content,
    date: new Date().toISOString(),
  };

  const posts = JSON.parse(localStorage.getItem("communityPosts")) || [];
  posts.push(newPost);
  localStorage.setItem("communityPosts", JSON.stringify(posts));

  document.getElementById("postContent").value = "";
  loadCommunity();
}


// ---------- INITIALIZE ----------
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname.endsWith('planner.html')) {
    checkAuth();
    displaySchedule();
  }
  loadCommunity();
});
