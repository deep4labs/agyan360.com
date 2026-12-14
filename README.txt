Aअgyan360 — HYBRID PROFESSIONAL WEBSITE
======================================

This is a complete static website for GitHub Pages.
It preserves the original Aअgyan360 logo supplied with the previous website.

FILES
-----
index.html                 Main bilingual website
styles.css                 Responsive hybrid dark + white visual design
script.js                  Hindi/English toggle, mobile menu, form behaviour, reveal effects
config.js                  Business email / phone / WhatsApp configuration
assets/Aअgyan360-logo.png    Original Aअgyan360 logo
README.txt                 This guide

BEFORE PUBLISHING
-----------------
1. Open config.js.
2. Replace:
   YOUR_BUSINESS_EMAIL
   YOUR_PHONE_NUMBER
   YOUR_WHATSAPP_NUMBER
3. Save the file.

CONTACT FORM
------------
The form is front-end only and does not store data on the website.
If contactEmail is configured, it opens the visitor's email app with a pre-filled
demo request. If email is not configured but whatsappNumber is, it opens WhatsApp
with a pre-filled message. The visitor must press Send.

GITHUB PAGES UPDATE
-------------------
1. Open your existing GitHub repository.
2. Upload/replace index.html, styles.css, script.js, config.js and README.txt
   in the repository root.
3. Upload/replace assets/Aअgyan360-logo.png inside the assets folder.
4. Commit changes to the main branch.
5. GitHub Pages will redeploy the site automatically.

IMPORTANT
---------
No paid API, backend, database or external form service is included.
Google Fonts are loaded from Google Fonts; if unavailable, system font fallbacks
are used. The site is designed for GitHub Pages and relative asset paths.


CHAT NOW BUTTON
---------------
A fixed Chat Now button is included on desktop and mobile. It opens the existing
Aअgyan360 assistant at https://t.me/aAअgyan360_bot in a new tab/app. The website
button itself does not display the platform name. No bot token or Make workflow
configuration is stored in the website files.
