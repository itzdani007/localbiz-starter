(() => {
  "use strict";
  const config = window.LOCALBIZ_CONFIG;
  if (!config?.business || !config?.content) {
    console.error("LocalBiz Starter: missing or invalid js/config.js configuration.");
    return;
  }
  const $ = (id) => document.getElementById(id);
  const business = config.business;
  const content = config.content;
  const setText = (id, value) => { if ($(id) && value) $(id).textContent = value; };
  const cleanPhone = (value) => String(value || "").replace(/[^\d+]/g, "");

  document.title = `${business.name || "Your Local Business"} | LocalBiz Starter`;
  setText("business-name", business.name);
  setText("footer-business-name", business.name);
  setText("hero-eyebrow", content.eyebrow);
  setText("hero-title", content.headline);
  setText("hero-description", content.description);
  setText("service-area", `Serving ${business.serviceArea || "your local area"}`);
  setText("services-intro", content.servicesIntro);
  setText("about-title", content.aboutTitle);
  setText("about-copy", content.aboutText);
  setText("about-note", content.aboutNote);
  setText("current-year", String(new Date().getFullYear()));

  const phone = cleanPhone(business.phoneInternational || business.phoneDisplay);
  if (phone) {
    $("hero-call").href = `tel:${phone}`;
    $("contact-phone").href = `tel:${phone}`;
    setText("contact-phone", business.phoneDisplay || phone);
  } else {
    $("hero-call").hidden = true;
    $("contact-phone").parentElement.hidden = true;
  }
  if (business.email) {
    $("contact-email").href = `mailto:${business.email}`;
    setText("contact-email", business.email);
  } else {
    $("contact-email").parentElement.hidden = true;
  }
  const location = [business.city, business.region, business.country].filter(Boolean).join(", ");
  setText("contact-location", location || business.serviceArea || "Contact us for service-area details");

  const serviceList = $("service-list");
  const serviceSelect = $("service-select");
  (config.services || []).forEach((service, index) => {
    const article = document.createElement("article");
    article.className = "service-card";
    const number = document.createElement("span");
    number.className = "service-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    article.append(number, title, description);
    serviceList.append(article);
    const option = document.createElement("option");
    option.value = service.title;
    option.textContent = service.title;
    serviceSelect.append(option);
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = $("primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));

  $("quote-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const number = String(business.whatsappNumber || "").replace(/\D/g, "");
    if (!config.messaging?.enabled || !number) {
      $("form-status").textContent = "The business has not configured a WhatsApp contact number yet. Please use the contact details shown on this page.";
      return;
    }
    const data = new FormData(form);
    const message = [
      config.messaging.intro || "Hello, I would like to ask about your services.",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Details: ${data.get("message") || "Not provided"}`
    ].join("\n");
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    $("form-status").textContent = "WhatsApp opened with a draft. Review the message and send it when ready.";
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": business.category || "LocalBusiness",
    "name": business.name,
    "telephone": business.phoneInternational || undefined,
    "email": business.email || undefined,
    "url": business.website || undefined,
    "address": (business.city || business.region || business.country) ? {
      "@type": "PostalAddress",
      "addressLocality": business.city || undefined,
      "addressRegion": business.region || undefined,
      "addressCountry": business.country || undefined
    } : undefined,
    "areaServed": business.serviceArea || undefined
  };
  Object.keys(schema).forEach((key) => schema[key] === undefined && delete schema[key]);
  $("business-schema").textContent = JSON.stringify(schema);
})();
