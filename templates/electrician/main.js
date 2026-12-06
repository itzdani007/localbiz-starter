(() => {
  "use strict";
  const config = window.ELECTRICIAN_SITE;
  if (!config || !config.business || !config.content) {
    console.error("Electrician template: config.js is missing or invalid.");
    return;
  }
  const $ = (id) => document.getElementById(id);
  const business = config.business;
  const content = config.content;
  const setText = (id, value) => { const el = $(id); if (el && value) el.textContent = value; };
  const cleanPhone = (value) => String(value || "").replace(/[^\d+]/g, "");

  document.title = `${business.name || "Electrician"} | Electrical Services`;
  setText("business-name", business.name);
  setText("footer-business-name", business.name);
  setText("footer-name", business.name);
  setText("hero-eyebrow", content.eyebrow);
  setText("hero-title", content.headline);
  setText("hero-description", content.description);
  setText("services-intro", content.servicesIntro);
  setText("about-title", content.aboutTitle);
  setText("about-text", content.aboutText);
  setText("contact-area", business.serviceArea || [business.city, business.region].filter(Boolean).join(", ") || "Contact us for service-area details");
  setText("current-year", String(new Date().getFullYear()));

  const phone = cleanPhone(business.phoneInternational || business.phoneDisplay);
  if (phone) {
    $("hero-call").href = `tel:${phone}`;
    $("hero-phone-label").textContent = business.phoneDisplay || phone;
    $("contact-phone").href = `tel:${phone}`;
    $("contact-phone").textContent = business.phoneDisplay || phone;
  } else {
    $("hero-call").hidden = true;
    $("contact-phone").parentElement.parentElement.hidden = true;
  }
  if (business.email) {
    $("contact-email").href = `mailto:${business.email}`;
    $("contact-email").textContent = business.email;
  } else {
    $("contact-email").parentElement.parentElement.hidden = true;
  }

  const serviceList = $("service-list");
  const serviceSelect = $("service-select");
  serviceList.replaceChildren();
  serviceSelect.replaceChildren(new Option("Choose a service", ""));
  (config.services || []).forEach((service, index) => {
    const article = document.createElement("article");
    article.className = "service-card";
    const number = document.createElement("span");
    number.className = "service-index";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    article.append(number, title, description);
    serviceList.append(article);
    serviceSelect.add(new Option(service.title, service.title));
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = $("primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !expanded);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }));

  $("quote-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const number = String(business.whatsappNumber || "").replace(/\D/g, "");
    if (!number) {
      $("form-status").textContent = "The demo form is ready, but no WhatsApp number is configured. Add an approved number in config.js before publishing.";
      return;
    }
    const data = new FormData(form);
    const message = [
      "Hello, I would like to ask about your electrical services.",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Details: ${data.get("message") || "Not provided"}`
    ].join("\n");
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    $("form-status").textContent = "WhatsApp opened with a draft. Review the details and send the message yourself.";
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "name": business.name,
    "telephone": business.phoneInternational || undefined,
    "email": business.email || undefined,
    "url": business.website || undefined,
    "areaServed": business.serviceArea || undefined,
    "address": business.city ? {
      "@type": "PostalAddress",
      "addressLocality": business.city,
      "addressRegion": business.region || undefined,
      "addressCountry": business.country || undefined
    } : undefined
  };
  Object.keys(schema).forEach((key) => schema[key] === undefined && delete schema[key]);
  $("business-schema").textContent = JSON.stringify(schema);
})();
