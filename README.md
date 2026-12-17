# Global Health Care & Sports Academy — Official Website

A client-presentation-ready, responsive institutional website built for **Global Health Care & Sports Academy** (Established 30 November 2020, Chennai, India).

## Technology Stack

- **HTML5** (semantic structure, Open Graph metadata, accessible landmarks)
- **CSS3** (custom institutional design system in `assets/css/style.css`)
- **Vanilla JavaScript** (`assets/js/main.js`, `assets/js/interactions.js`)
- **Bootstrap 5.3 CDN** & **Bootstrap Icons**
- **Google Fonts** (`Sora` for headings, `Inter` for body copy)
- **AOS** (scroll reveal animations with `prefers-reduced-motion` support)
- **Swiper.js** (interactive proposed facilities showcase)

Zero build tools, zero Node.js runtime, and zero backend dependencies are required.

## Project Structure

```text
/
├── index.html               # Home Page (Hero, Overview, Vision, Sports, Objectives, Membership)
├── about.html               # About Us (Founding history, Vision & Mission, all 15 objectives)
├── sports-training.html     # Sports & Training (9 development pillars, 6 disciplines, tournaments)
├── facilities.html          # Facilities & Wellness (Proposed infrastructure + Health/Yoga/Sports Medicine)
├── projects.html            # Projects & Development (All 10 documented projects + Partnership pathways)
├── membership.html          # Membership (Bronze ₹10,000, Silver ₹25,000, Gold ₹40,000 + Enquiry form)
├── contact.html             # Contact Us (Official address, phone lines, map & enquiry form)
├── assets/
│   ├── css/
│   │   └── style.css        # Complete brand system & responsive styles
│   ├── js/
│   │   ├── main.js          # Sticky header, full-screen drawer, active states, dynamic year, AOS
│   │   └── interactions.js  # Verified counters, Swiper init, form validation, tier pre-select, image fallbacks
│   └── images/
│       ├── logo.svg         # Custom institutional shield emblem
│       ├── favicon.svg      # Browser favicon
│       ├── hero-home.jpg    # Bespoke Home hero photography
│       ├── sport-multisport.jpg
│       └── about-institution.jpg
└── README.md
```

## Brand Identity

- **Primary Deep Midnight Navy:** `#081B2D`
- **Secondary Athletic Emerald:** `#087F5B`
- **Accent Premium Gold:** `#D6AD55`
- **Canvas Background:** `#F5F7F8`
- **Body Text:** `#172333`
- **Typography:** `Sora` (Display & Headings) and `Inter` (Body Copy)

## Accuracy & Client Confirmation Checklist

All institutional copy strictly reflects the official academy brochure:

1. **Proposed Infrastructure Labelling:** All infrastructure projects listed in the brochure to be constructed (stadiums, swimming pool, dormitories, dining hall, guest rooms, restaurant, conference hall, health centre) are transparently labelled as **Proposed Development** rather than operational facilities. Confirm with academy management if any facility is currently operational so its label can be updated to **Existing**.
2. **Primary Public Contact Number Confirmation:** All brochure phone numbers are preserved accurately under their exact labels:
   - **Cell Number:** `98410 25254`
   - **Office Phone:** `044-42859651`
   - **Founder-Secretary Contact:** `8056290909`
   Please confirm with the academy management which number should be highlighted as the primary public enquiry number.
3. **Static Form Handling:** Both the Membership Enquiry Form (`membership.html`) and Contact Enquiry Form (`contact.html`) perform full accessible client-side validation and transparently inform visitors that the site is a static frontend without an automated email backend, while offering one-click `mailto:globalhcsa@gmail.com` composition and clipboard copy. For production deployment, connect the forms to a backend endpoint or form service (e.g., Formspree / institutional SMTP).

## Previewing Locally

Open `index.html` directly in any modern browser, or serve the workspace root with any lightweight static HTTP server (e.g., `python -m http.server 8080`).
