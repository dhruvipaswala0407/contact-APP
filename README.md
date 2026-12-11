<div align="center">

  # 📇 Digital Contact Book
  
  **A sleek, modern, and responsive web application for seamless personal and professional contact management.**

  [![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://dhruvipaswala0407.github.io/contact-APP/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

  [Live Demo](https://dhruvipaswala0407.github.io/contact-APP/) • [Features](#-key-features) • [Video Walkthrough](#-experience--walkthrough) • [Project Structure](#-project-architecture) • [Local Setup](#-getting-started-local-setup)

</div>

---

## 📖 Overview

The **Digital Contact Book** is an intuitive, client-side contact management web application designed to replace cluttered spreadsheets and traditional address books. Built with clean vanilla web technologies and persistent browser storage (`localStorage`), it allows users to effortlessly create, organize, favorite, inspect, and update their connections through a refined and responsive interface.

---

## 🎥 Experience & Walkthrough

> *Experience the application in action! Watch the full UI walkthrough and feature demonstration below.*

<!-- 
  💡 HOW TO ADD YOUR VIDEO ON GITHUB:
  1. Open your README.md on GitHub and click the Edit (pencil) icon.
  2. Drag and drop your .mp4 or .mov screen recording directly into the editor.
  3. GitHub will automatically upload it and generate a hosted video URL! 
  4. Replace the placeholder comment below with that generated link.
-->

<div align="center">
  
  **[🎬 Watch the Full Application Walkthrough Video Here](#)** *(Drag & drop your video file into the GitHub README editor to embed it directly)*

</div>

---

## ✨ Key Features

* **➕ Smart Contact Creation (`add-contact`)**: Quickly add new contacts with full details including names, phone numbers, email addresses, and custom notes.
* **📇 Interactive Contact Directory (`contacts`)**: View all saved connections in clean, responsive, dynamically rendered contact cards.
* **🔍 Detailed Contact View (`contact-details`)**: Inspect individual contact profiles in a dedicated view for quick reference and direct actions.
* **✏️ Seamless Editing (`edit-contact`)**: Modify existing contact information on the fly with instant updates reflected across the entire app.
* **⭐ Favourites Management (`favourites`)**: Pin important family, friends, or colleagues to a dedicated Favourites dashboard for one-click access.
* **💾 Persistent Local Storage**: All contact data is automatically saved in the browser's `localStorage`, ensuring zero data loss across page reloads.
* **📱 Fully Responsive Design**: Crafted with custom CSS to deliver a smooth, app-like experience across desktop, tablet, and mobile viewports.

---

## 🗂️ Project Architecture

```text
contact-APP/
├── index.html                  # Main landing page & dashboard entry point
├── README.md                   # Project documentation
├── css/
│   └── style.css               # Master stylesheet, responsive layouts & UI styling
├── js/
│   ├── home-section.js         # Dashboard overview & dynamic home metrics
│   ├── add-contact.js          # Form validation & new contact creation logic
│   ├── contacts-cards.js       # Dynamic rendering & filtering of contact cards
│   ├── contact-details.js      # Single-contact profile view handler
│   ├── edit-card.js            # Update & state synchronization logic
│   └── favourites.js           # Favourites toggling & dedicated list rendering
└── pages/
    ├── about.html              # Project background & application info
    ├── add-contact.html        # Add new contact interface
    ├── contact-details.html    # Individual contact view page
    ├── contacts.html           # All contacts directory page
    ├── edit-contact.html       # Edit existing contact form page
    └── favourites.html         # Pinned/favourite contacts page
```

---

## 🚀 Getting Started (Local Setup)

To run this project locally on your machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhruvipaswala0407/contact-APP.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd contact-APP
   ```

3. **Launch the application**
   * Open `index.html` directly in your browser, **or**
   * Run with the **Live Server** extension in VS Code for hot-reloading.

---

## 🌐 Hosting & Deployment

This project is completely static and ready for zero-configuration deployment via **GitHub Pages**:

1. Push your latest code to the `main` branch of your GitHub repository.
2. Navigate to **Settings** → **Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch** (`main` / `/root`) and click **Save**.
4. Your live application is accessible at: **[https://dhruvipaswala0407.github.io/contact-APP/](https://dhruvipaswala0407.github.io/contact-APP/)**

---

## 🔮 Future Enhancements

- [ ] **Import / Export (vCard & CSV)**: Backup and restore contacts via `.vcf` or `.csv` files.
- [ ] **Custom Tags & Groups**: Organize contacts into categories (*Family, Work, Friends, University*).
- [ ] **Dark / Light Theme Toggle**: Persistent user preference for theme switching.
- [ ] **Alphabetical Quick-Jump Bar**: Instant A–Z navigation for large contact lists.

---

## 👩‍💻 Author

**Dhruvi Paswala**
* **GitHub**: [@dhruvipaswala0407](https://github.com/dhruvipaswala0407)
* **Live Project**: [Digital Contact Book](https://dhruvipaswala0407.github.io/contact-APP/)

---

<div align="center">
  <sub>Built with ❤️ by Dhruvi Paswala</sub>
</div>
