# 📘 Smart Study Planner

**Plan smarter. Study better. Stress less.**

Smart Study Planner is a **frontend-only web app** that helps students plan, track, and discuss their study progress — all without any backend or external database.
It runs entirely in your browser using **HTML, CSS, and JavaScript (LocalStorage)**.

---

## 🚀 Features

### 🧠 Smart Planner

* Add and manage study subjects with deadlines and total hours.
* Automatically calculates time left and total workload.
* Clean, intuitive interface with smooth visuals.

### ⏰ Deadline Reminders

* Get **browser notifications** one day before your set deadline.
* Works using the **Web Notifications API** — no server required.

### 💬 Open Discussion

* Access the **“Open Discussion”** section (via navbar).
* Share ideas, study tips, or ask questions with others.
* Posts are stored locally, giving a community-like feel with no backend.

### 🔐 Simulated Login

* Simple login on `auth.html` with personalized greeting (saved locally).
* Easy to test multiple sessions since all data is browser-based.

---

## 🧩 Folder Structure

```
📁 SmartStudyPlanner/
│
├── index.html          → Landing page (Home)
├── auth.html           → Login / Authentication page
├── planner.html        → Study Planner + Dashboard
├── discussion.html     → Open Discussion / Community page
│
├── home.css            → Styling for home page
├── style.css           → Styling for planner & dashboard
├── discussion.css      → Styling for discussion/community
│
├── script.js           → Handles planner logic, reminders, and dashboard
├── discussion.js       → Handles community interactions (posting, saving)
```

---

## ⚙️ How It Works

| Component            | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| **LocalStorage**     | Stores all user data (login name, subjects and posts).                       |
| **Notification API** | Sends browser notifications for upcoming deadlines.                          |
| **Community System** | Allows local posting in discussion.html — mimicking an open forum.           |
| **Auth Simulation**  | Stores username and session data in LocalStorage, displayed on planner page. |

---

## 🖥️ Pages Overview

| Page              | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `index.html`      | Home / Welcome page with “Get Started” button               |
| `auth.html`       | Simulated login page                                        |
| `planner.html`    | Main dashboard: Add subjects, track progress, get reminders |
| `discussion.html` | Open community page for posts and ideas                     |

---

## 🔔 Notifications Setup

When a subject is added with a deadline:

1. The app automatically sets a reminder for **one day before**.
2. On your next browser session, it checks if the deadline is near.
3. If yes, you’ll get a **browser notification** (permission required).

---

## 🧰 Built With

* **HTML5** – Structure and layout
* **CSS3** – Responsive design and modern UI
* **Vanilla JavaScript (ES6)** – Core logic and interactivity
* **LocalStorage** – Data persistence
* **Notification API** – Local reminders

---

## 📖 How to Run

1. Download or clone this repository.
2. Open `index.html` directly in your browser.
3. Click **“Get Started”** → complete login → open **Planner**.
4. Add your subjects, track progress, and visit **Open Discussion**.

Everything works **offline** and data persists in your browser.

---

## 🧭 Future Improvements

* 🗓️ Calendar-style planner
* 📱 Mobile app (PWA version)
* 🌙 Dark/light theme toggle
* ☁️ Optional backend sync (Firebase / Supabase)

---

## 👩‍💻 Author

**Developed by:***Siddarth Kacham*

**Team ID:CFA9AE3F

**Team name:Team Hecktics

---

## 🪶 License

This project is open-source for educational use.
Feel free to modify and expand — attribution is appreciated.

---

> 🌟 *"Plan efficiently, study wisely, and grow together!"*
