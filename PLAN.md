Saya sedang merencanakan untuk membuat website sederhana untuk komunitas gereja, yaitu Remaja Katolik Katedral Jakarta (REKAT K7).

Saya sudah membayangkan desain dari hero sectionnya, dengan dimmed background dan bagian yang lebih gelap di text sebelah kiri, di belakangnya ada slideshow kegiatan-kegiatan dari REKAT ini.

Setelah itu, bagian-bagian apalagi yang diperlukan pada landing page ini? Aku berencana untuk membuat about page di halaman yang terpisah. Aku perlu kamu berikan saran untuk:
1. Page terpisah apalagi selain landing page dan about page? mungkin gallery yang ada preview nya di landing page, terus bisa pencet "see more", dan sebagainya
2. Section apalagi yang harus ada di dalam landing page ini? Harus termasuk footer dan map kecil di situ, tapi make it more modern daripada site profile seperti biasanya
3. Describe desain, font, dan teknologi yang perlu digunakan untuk membuat website sederhana yang ringan dan bisa dibuka di mobile.
4. Fungsionalitas lainnya yang bisa dibarengi dalam pembuatan website profile ini

Rancang semua dalam sebuah markdown 1 plan bernama PLAN.md untuk bisa kamu gunakan sebagai patokan untuk pembuatan websitenya secara agentic.

Buat dalam code block supaya gampang copy paste, dan buat in english to be more professional (but the content of the website will still be in indonesian

The rest of the assets, seperti image2 dan event yang akan dimasukkan, akan kusiapkan (dan mungkin akan berbasis database, tapi sementara ini buat opsi untuk baca dari JSON data dulu)


---

# REKAT K7 Website Redesign & Development Plan

## 1. Executive Summary
This document outlines the strategic plan for developing a lightweight, modern, and responsive website for **Remaja Katolik Katedral Jakarta (REKAT K7)**. The primary goal is to create a digital hub that serves as an information center, activity gallery, and communication portal for youth members and prospective new members.

**Core Principles:**
*   **Lightweight & Performant:** Optimized for Core Web Vitals, avoiding heavy frameworks.
*   **Mobile-First:** Designed primarily for smartphone users.
*   **Modern & Youthful:** Fresh visual aesthetics that balance energy with community warmth.
*   **Accessible:** Easy to navigate for all age groups.
*   **Data-Driven (JSON First):** Content (images, events, news) will be managed via JSON files initially, allowing for easy migration to a database later without changing the frontend structure.


## 2. Site Architecture (Sitemap)

The following structure balances informational depth with user engagement:
### A. Landing Page (Home)
The digital "face" of the community.
1.  **Hero Section:**
    *   **Background:** Auto-playing slideshow of high-quality REKAT K7 activities (sourced from JSON).
    *   **Foreground:** Left-aligned text container with a semi-transparent dark background for high contrast and readability.
    *   **Primary CTA:** "Join Us" / "Gabung Komunitas".
2.  **About Teaser:** Brief overview of vision and mission with a "Read More" button linking to the About Page.
3.  **Upcoming Events:** Highlight the next 3 events from the JSON data with clear dates and a "Register" or "Details" button.
4.  **Gallery Preview:** A curated grid or horizontal carousel of recent activities (sourced from JSON). Includes a "See More" button linking to the Gallery Page.
5.  **Latest News/Reflections:** Display 2-3 recent articles from the JSON data.
6.  **Community Map & Contact:** Interactive map of Katedral Jakarta and quick contact links (WhatsApp, Instagram).
7.  **Footer:** Copyright, social media links, and quick navigation.

### B. About Page (`/about`)
A dedicated page for deeper community insight.
1.  **Our Story:** History and founding of REKAT K7.
2.  **Vision & Mission:** Core values and goals.
3.  **Organizational Structure:** Photos and roles of the current leadership team.
4.  **FAQ:** Common questions for new members (schedule, location, requirements).

### C. Gallery Page (`/gallery`)
1.  **Filterable Grid:** Categorized photos (Retreats, Liturgy, Social Service, Hangouts) sourced from JSON.
2.  **Lightbox View:** Click-to-zoom functionality for high-resolution viewing.
3.  **Pagination/Infinite Scroll:** Ensures performance remains high as users browse.

### D. Events Page (`/events`)
1.  **List View:** Comprehensive list of past and upcoming events sourced from JSON.
2.  **Event Details:** Individual pages or modals for each event with descriptions, registration links (if applicable), and location maps.

### E. Contact/Join Page (`/contact`)
1.  **Contact Form:** Simple form for Name and Message.
2.  **Direct Links:** Prominent buttons for WhatsApp and Instagram.
3.  **Location Map:** Embedded Google Maps showing Katedral Jakarta.


## 3. Landing Page Section Details & Modern Design Elements

To avoid a generic "corporate profile" look, the following design strategies will be applied:
### 1. Hero Section (The Hook)
*   **Design:** Full viewport height (`100vh`).
*   **Background:** Slideshow of 3-4 key images from JSON with a gradient overlay (black to transparent) to ensure text legibility.
*   **Text Container:** Glassmorphism effect (`backdrop-filter: blur(10px)`) with a semi-transparent dark background on the left.
*   **Animation:** Text elements fade in and slide up upon page load.
*   **CTA:** Buttons with subtle scale and shadow effects on hover.

### 2. Upcoming Events (Dynamic Cards)
*   **Card Design:** Instead of a simple list, use cards with thumbnail images at the top (sourced from JSON).
*   **Badges:** Color-coded labels for "Upcoming," "Live," or "Past."
*   **Interactivity:** Cards lift slightly (`transform: translateY(-5px)`) on hover.
*   **Countdown:** For imminent events, display a live countdown timer.

### 3. Gallery Preview (Masonry Grid)
*   **Layout:** CSS Grid or Masonry layout to avoid rigid square boxes, creating a more artistic feel.
*   **Overlay:** Hover effects reveal captions and a zoom icon.
*   **Lazy Loading:** Images load progressively as the user scrolls to improve initial load speed.

### 4. Community Map & Contact (Interactive Footer Area)
*   **Modern Map:** Use a desaturated/custom-styled Google Maps embed or Leaflet.js for a cleaner, integrated look.
*   **Floating Action Button (FAB):** A persistent button in the bottom-right corner for quick access to "Chat Admin" or "Contact Us."

### 5. Footer (Clean & Functional)
*   **Layout:** Three-column layout (Logo/About, Quick Links, Social/Contact).
*   **Icons:** SVG icons for social media to ensure crisp rendering and fast loading.
*   **Newsletter (Optional):** Simple email input for updates (can be omitted if backend is not planned).


## 4. Tech Stack & Design System

To ensure the website remains lightweight, fast, and maintainable:
### A. Frontend Framework
*   **Recommendation:** **HTML5 + Tailwind CSS + Alpine.js**.
    *   **Tailwind CSS:** Utility-first CSS framework for rapid, consistent styling without writing custom CSS files.
    *   **Alpine.js:** Lightweight JavaScript framework for handling interactivity (dropdowns, modals, simple state management) and fetching/rendering JSON data dynamically.
    *   *Alternative:* **Astro** if static site generation and zero JavaScript by default are preferred.

### B. Styling & UI
*   **CSS Framework:** Tailwind CSS.
*   **Icons:** **Phosphor Icons** or **Heroicons** (SVG-based, lightweight, modern).
*   **Typography:**
    *   *Headings:* **Montserrat** or **Poppins** (Modern, friendly, highly readable).
    *   *Body:* **Inter** or **Open Sans** (Excellent readability on mobile screens).
    *   *Source:* Google Fonts (subsetted to reduce file size).

### C. Images & Media
*   **Format:** WebP or AVIF for optimized image compression.
*   **Optimization:** Use `loading="lazy"` for all images below the fold.
*   **Slideshow:** **Swiper.js** (lightweight, touch-friendly) for the hero section.
*   **Gallery:** **Simple Lightbox** for image viewing.

### D. Hosting
*   **Platform:** **Vercel** or **Netlify**.
    *   Free tier for static sites.
    *   Automatic HTTPS.
    *   Global CDN for fast loading times.
    *   Deployment via Git push.


## 5. Functional Requirements & Features

### Core Features
1.  **Responsive Navigation:** Hamburger menu for mobile devices; sticky navbar with blur effect on scroll.
2.  **Smooth Scrolling:** Anchor links scroll smoothly to sections.
3.  **Dark/Light Mode Toggle:** Optional feature using CSS variables for theme switching.

### Engagement Features
1.  **WhatsApp Integration:** Direct links (`wa.me`) with pre-filled messages for easy communication.
2.  **Social Media Feed:** Embed recent Instagram posts (via lightweight widget or static screenshot) in the footer or home section.
3.  **Simple Event Registration:**
    *   Form submission sends data to Google Sheets (via Google Apps Script) or EmailJS.
    *   No complex backend database required.

### SEO & Performance
1.  **Meta Tags:** Optimized Title, Description, and Open Graph images for social sharing.
2.  **Sitemap & Robots.txt:** Auto-generated for static site generators.
3.  **Schema Markup:** JSON-LD for `Organization` and `Event` types to enhance search engine visibility.
4.  **Performance Target:** Lighthouse Score >90 for Performance, Accessibility, and Best Practices.


## 6. Data Structure (JSON First)

Since content will be managed via JSON files initially, the following structure is recommended for maintainability and future scalability.

##### `data/events.json`
```json
[
  {
    "id": 1,
    "title": "Retreat Natal 2024",
    "date": "2024-12-20",
    "location": "Gereja Katedral Jakarta",
    "description": "Perayaan Natal bersama komunitas REKAT K7.",
    "image": "/assets/images/events/retreat-natal-2024.webp",
    "category": "liturgi",
    "isUpcoming": true
  },
  {
    "id": 2,
    "title": "Bakti Sosial",
    "date": "2024-11-15",
    "location": "Panti Jompo XYZ",
    "description": "Kegiatan berbagi kebahagiaan dengan lansia.",
    "image": "/assets/images/events/bakti-sosial.webp",
    "category": "sosial",
    "isUpcoming": false
  }
]
```

##### `data/gallery.json`

```json
[
  {
    "id": 1,
    "title": "Ibadah Minggu",
    "url": "/assets/images/gallery/ibadah-1.webp",
    "thumbnail": "/assets/images/gallery/thumb-ibadah-1.webp",
    "category": "liturgi"
  },
  {
    "id": 2,
    "title": "Hangout Bareng",
    "url": "/assets/images/gallery/hangout-1.webp",
    "thumbnail": "/assets/images/gallery/thumb-hangout-1.webp",
    "category": "hangout"
  }
]
```

##### `data/news.json`[](https://gaia.intra.bca.co.id/multimodal_onprem#data-news-json)

```json
[
  {
    "id": 1,
    "title": "Renungan Minggu Biasa 30",
    "excerpt": "Pesan harapan dari Pastor Paroki...",
    "date": "2024-10-25",
    "contentUrl": "/news/renungan-minggu-30.html"
  }
]
```


## 7. Development Roadmap

1. **Phase 1: Setup & Design System**
    - Initialize project with Tailwind CSS and Alpine.js.
    - Define color palette, typography, and spacing guidelines.
    - Create base `index.html` with semantic HTML5 structure.

2. **Phase 2: Data Structure & Core Pages**
    - Create JSON files for Events, Gallery, and News.
    - Implement Hero Section with slideshow (fetching from JSON).
    - Build About Page and Gallery Page with dynamic rendering from JSON.
    - Ensure mobile navigation works seamlessly.

3. **Phase 3: Content Integration & Interactivity**
    - Insert real content (photos, text, schedules) into JSON files.
    - Implement gallery filtering logic based on JSON categories.
    - Add map embed and contact form.

4. **Phase 4: Optimization & SEO**
    - Compress all images to WebP format.
    - Add meta tags and Schema markup.
    - Conduct testing on Lighthouse and various devices (iOS/Android).

5. **Phase 5: Deployment**
    - Push code to GitHub.
    - Connect repository to Vercel/Netlify.
    - Verify live URL functionality.

---

## 8. Notes for Developer (AI Agent)

- **Avoid Bootstrap:** It is often too generic and heavy. Use Tailwind for custom, modern aesthetics.
- **Avoid jQuery:** Use Alpine.js or Vanilla JavaScript for DOM manipulation and data fetching.
- **Accessibility:** Ensure all images have descriptive `alt` attributes.
- **Content:** Use relevant placeholder text (e.g., "Retreat Natal 2024") instead of Lorem Ipsum to help stakeholders visualize the final product.
- **Language:** The website content will be in **Indonesian**, but code comments and documentation should be in **English** for professionalism and clarity.
- **Color Palette:** Avoid overly dark or bright colors that strain the eyes. Use comfortable contrast ratios.
- **Scalability:** Design the JSON structure to be easily replaceable with an API endpoint later if a database is introduced.


Additional Info:
1. Use soft sans for main font, plain or casual sans for the subfont
2. Do not use cards UI if not needed. Remember, the home hero texts need to be blended and top of the BG
3. Well if possible use shadcn for more clean view
4. Use white scenery and main design, less dark component
5. Main color white, secondary or third from the logo in `/assets`
6. Use animation library if needed, make it more suitable for kids too!
7. Please use astro as framework
8. Please use images in `/assets` for reference and the presentation from the pdf for more info of REKAT!

## Event photo wall note

The home page moments section uses a staggered museum-style photo wall. It shows up to five of the latest dated event records that have images, with fewer frames on narrower screens; until then, it uses the available gallery photos. The event data management and authoring mechanism remains undecided and will be determined later. Keep the display adaptable so its source can be replaced when that mechanism is chosen.
