# profile-card

# 🌟 HNG Stage 0 — Frontend Task: Testable Profile Card

This is my submission for the **HNG 13 Frontend Stage 0 task**.  
The goal was to build a **responsive, accessible Profile Card** using **semantic HTML**, **modern CSS**, and **vanilla JavaScript** — no frameworks.

---

## 📌 Task Description

You are required to:

- Build a **Profile Card component/page** that displays:

  - Profile picture (avatar)
  - Name
  - Short bio
  - Current time in milliseconds
  - List of hobbies
  - List of dislikes
  - Social media links

- Every visible element must include a specific **`data-testid`** attribute (for automated testing).
- Use only **HTML**, **CSS**, and **JavaScript** (no React, Bootstrap, etc.).
- Ensure the layout is **accessible**, **responsive**, and **keyboard-navigable**.
- Include a **theme toggle** (light/dark) that supports keyboard access and saves preference in `localStorage`.

---

## 🧱 Project Structure

📦 hng-stage0-profile-card
├── index.html
├── style.css
├── script.js
└── README.md

---

## 🧩 Features

✅ **Semantic HTML** — uses `<article>`, `<header>`, `<figure>`, `<nav>`, `<section>`, etc.  
✅ **Accessible Markup** — includes `alt` text, ARIA labels, focus outlines, and keyboard support.  
✅ **Responsive Layout** — adapts smoothly across mobile, tablet, and desktop screens.  
✅ **Dynamic Time Display** — shows live time in milliseconds + readable local time.  
✅ **Dark/Light Theme Toggle** — saves theme preference using `localStorage`.  
✅ **Testable Data IDs** — all visible elements have `data-testid` attributes for HNG automation.

---

## 🧠 Data Test IDs Used

| Element                | `data-testid`            |
| ---------------------- | ------------------------ |
| Profile Card Container | `test-profile-card`      |
| Name                   | `test-user-name`         |
| Bio                    | `test-user-bio`          |
| Avatar                 | `test-user-avatar`       |
| Time                   | `test-user-time`         |
| Social Links Container | `test-user-social-links` |
| Hobbies List           | `test-user-hobbies`      |
| Dislikes List          | `test-user-dislikes`     |

---

## 🖼️ Preview

![Profile Card Screenshot](./image/preview.png)  
_(Add a screenshot of your project here if possible)_

---

## 🧑‍💻 How to Run Locally

1. **Clone this repository**
   ```bash
   git clone https://github.com/Mitchelxebec/HNG-stage0.git
   ```

2. **Navigate into the folder**
cd HNG-stage0

3. **Open the project**
Double-click index.html, or
Open with VS Code Live Server

4. **Explore the features**
Check responsive design (use DevTools mobile view)
Try toggling the theme 🌙☀️
Use Tab and Enter to navigate keyboard-accessibly
