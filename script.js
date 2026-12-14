(() => {
  const config = window.Aअgyan360_CONFIG || {};
  const body = document.body;
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  let currentLang = "en";

  function setLanguage(lang) {
    currentLang = lang;
    body.classList.toggle("lang-hi", lang === "hi");
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
      const value = el.getAttribute(lang === "hi" ? "data-hi" : "data-en");
      if (value !== null) el.innerHTML = value;
    });
    document.querySelectorAll("option[data-en][data-hi]").forEach((el) => {
      el.textContent = el.getAttribute(lang === "hi" ? "data-hi" : "data-en");
    });
    langLabel.textContent = lang === "hi" ? "English" : "हिंदी";
    langToggle.setAttribute("aria-label", lang === "hi" ? "Switch to English" : "हिंदी में देखें");
    try { localStorage.setItem("Aअgyan360-language", lang); } catch (_) {}
  }

  langToggle.addEventListener("click", () => setLanguage(currentLang === "en" ? "hi" : "en"));
  try {
    const saved = localStorage.getItem("Aअgyan360-language");
    if (saved === "hi") setLanguage("hi");
  } catch (_) {}

  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  document.getElementById("year").textContent = new Date().getFullYear();

  const email = (config.contactEmail || "").trim();
  const phone = (config.phone || "").trim();
  const whatsapp = (config.whatsappNumber || "").replace(/\D/g, "");
  const emailReady = email && !email.includes("YOUR_");
  const phoneReady = phone && !phone.includes("YOUR_");
  document.getElementById("emailDisplay").textContent = emailReady ? email : "Add your business email";
  document.getElementById("phoneDisplay").textContent = phoneReady ? phone : "Add your business number";

  const form = document.getElementById("demoForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const caller = String(data.get("phone") || "").trim();
    const business = String(data.get("business") || "");
    const interest = String(data.get("interest") || "");
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent("Aअgyan360 — Free Demo Request");
    const bodyText = [
      "New demo request for Aअgyan360",
      `Name: ${name}`,
      `Phone: ${caller}`,
      `Business: ${business}`,
      `Interested in: ${interest}`,
      `Requirement: ${message || "Not specified"}`
    ].join("\n");

    if (emailReady) {
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      note.textContent = currentLang === "hi" ? "आपके Email App में रिक्वेस्ट तैयार की जा रही है। Send दबाना न भूलें।" : "Your email app is opening with the request. Remember to press Send.";
    } else if (whatsapp) {
      const waText = encodeURIComponent(bodyText);
      window.open(`https://wa.me/${whatsapp}?text=${waText}`, "_blank", "noopener");
      note.textContent = currentLang === "hi" ? "WhatsApp पर आपकी रिक्वेस्ट तैयार है। Send दबाएँ।" : "Your request is ready in WhatsApp. Press Send to submit.";
    } else {
      note.textContent = currentLang === "hi"
        ? "फॉर्म चालू करने के लिए config.js में अपना Business Email या WhatsApp नंबर जोड़ें।"
        : "To activate this form, add your business email or WhatsApp number in config.js.";
    }
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();