<div align="center">

  <h1>📇 Contact-APP — Digital Contact Book</h1>
  
  <p>
    <strong>A sleek, responsive, and multi-page Digital Contact Book built for effortless contact management right in your browser.</strong>
  </p>

  <p>
    <a href="https://dhruvipaswala0407.github.io/contact-APP/">
      <img src="https://img.shields.io/badge/Live_Demo-Visit_Site-00e5ff?style=for-the-badge&logo=githubpages&logoColor=black" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>

  <h3>
    🚀 <a href="https://dhruvipaswala0407.github.io/contact-APP/">Click Here to View Live Project</a> 🚀
  </h3>

</div>

---

## 📖 About The Project

**Contact-APP** is a lightweight, zero-backend multi-page web application designed to store, organize, and access your personal or professional contacts seamlessly. Built with a modern **glassmorphic UI**, real-time search filtering, dedicated views for adding, editing, and viewing contact details, and browser `localStorage`, it ensures your contacts stay saved even after closing or refreshing the browser.

---

## ✨ Key Features

- ➕ **Full CRUD Operations:** Dedicated pages and modular scripts to **Add**, **View Details**, **Edit**, and **Delete** contacts seamlessly.
- 🔍 **Real-Time Smart Search:** Filter through your contact cards instantly by typing a name, phone number, or email address.
- ⭐ **Favorites Section:** Mark important contacts as favorites and access them quickly on a dedicated Favorites page.
- 💾 **Persistent Local Storage:** Powered by `localStorage` so your data stays safely stored on your device without needing an account or database.
- 🎨 **Modern Glassmorphic Design:** Styled with sleek translucent cards, smooth hover transitions, and a clean aesthetic.
- 📱 **100% Responsive Layout:** Optimized for mobile phones, tablets, and desktop screens.

---

## 🛠️ Tech Stack

| Technology | Role in Project |
| :--- | :--- |
| **HTML5** | Multi-page semantic structure and accessible form inputs |
| **CSS3** | Glassmorphism styling, Flexbox/Grid layouts, and responsive media queries |
| **JavaScript (ES6+)** | Modular page logic, dynamic card rendering, search filtering, and `localStorage` management |

---

## 📂 Folder Structure

```text
contact-APP/
├── css/
│   └── style.css               # Main stylesheet, glassmorphic UI & responsive design
├── js/
│   ├── add-contact.js          # Logic for adding and saving new contacts
│   ├── contact-details.js      # Displays full details of a selected contact
│   ├── contacts-cards.js       # Renders contact cards, search filter & delete actions
│   ├── edit-card.js            # Handles editing and updating existing contacts
│   ├── favourites.js           # Manages favorite contacts toggling and display
│   └── home-section.js         # Home page interactions and dynamic overview
├── pages/
│   ├── about.html              # About page with app overview
│   ├── add-contact.html        # Form page to create a new contact
│   ├── contact-details.html    # Detailed view page for an individual contact
│   ├── contacts.html           # All contacts directory page
│   ├── edit-contact.html       # Form page to update an existing contact
│   └── favourites.html         # Dedicated page for starred/favorite contacts
├── index.html                  # Main landing / home page
└── README.md                   # Project documentation
