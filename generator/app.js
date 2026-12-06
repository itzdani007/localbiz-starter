(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const fields = ["name","category","phone","phoneIntl","email","whatsapp","city","region","area","headline","description","about"];
  let serviceCount = 0;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const readServices = () => [...$("services").querySelectorAll(".service-row")].map((row) => ({
    title: row.querySelector("[data-title]").value.trim(),
    description: row.querySelector("[data-description]").value.trim()
  })).filter((service) => service.title);
  function addService(title="", description="") {
    serviceCount += 1;
    const row = document.createElement("div");
    row.className = "service-row";
    row.innerHTML = `<div class="row-head"><span>SERVICE ${String(serviceCount).padStart(2,"0")}</span><button type="button" aria-label="Remove service">Remove ×</button></div><label>Service name</label><input data-title maxlength="80" required><label>Description</label><textarea data-description rows="2" maxlength="220"></textarea>`;
    row.querySelector("[data-title]").value = title;
    row.querySelector("[data-description]").value = description;
    row.querySelector("button").addEventListener("click", () => { row.remove(); updatePreview(); });
    row.querySelectorAll("input,textarea").forEach((input) => input.addEventListener("input", updatePreview));
    $("services").append(row);
    updatePreview();
  }
  function values() {
    const data = Object.fromEntries(fields.map((id) => [id,$(id).value.trim()]));
    data.services = readServices();
    return data;
  }
  function updatePreview() {
    const d = values();
    $("preview-name").textContent = d.name || "Your Business";
    $("preview-footer").textContent = d.name || "Your Business";
    $("preview-category").textContent = (d.category || "LOCAL BUSINESS").toUpperCase();
    $("preview-headline").textContent = d.headline || "Your business headline";
    $("preview-description").textContent = d.description || "A short introduction to your business.";
    $("preview-area").textContent = d.area || "Your local area";
    $("preview-services").replaceChildren();
    d.services.forEach((service) => {
      const item = document.createElement("div");
      item.className = "preview-service";
      const strong = document.createElement("strong");
      strong.textContent = service.title;
      const span = document.createElement("span");
      span.textContent = service.description;
      item.append(strong,span);
      $("preview-services").append(item);
    });
  }
  function makeConfig() {
    const d = values();
    const business = {
      name:d.name || "Your Business",
      category:d.category || "LocalBusiness",
      phoneDisplay:d.phone,
      phoneInternational:d.phoneIntl,
      email:d.email,
      city:d.city,
      region:d.region,
      country:"",
      serviceArea:d.area,
      website:"",
      whatsappNumber:d.whatsapp.replace(/\D/g,"")
    };
    const services = d.services.length ? d.services : [{title:"Add a service",description:"Replace this placeholder with an accurate service description."}];
    let config;
    if ($("template").value === "electrician") {
      config = {
        business,
        content:{
          eyebrow:`${(d.category || "LOCAL BUSINESS").toUpperCase()} · ${(d.area || "YOUR LOCAL AREA").toUpperCase()}`,
          headline:d.headline,
          description:d.description,
          servicesIntro:"Choose the service you need. We will discuss the details and next steps with you.",
          aboutTitle:"A straightforward, professional local service.",
          aboutText:d.about
        },
        services
      };
    } else {
      config = {
        business,
        content:{
          eyebrow:"LOCAL SERVICE · CLEAR COMMUNICATION",
          headline:d.headline,
          description:d.description,
          servicesIntro:"Explore the services available and get in touch to discuss your needs.",
          aboutTitle:"A local business built around doing the job properly.",
          aboutText:d.about,
          aboutNote:"Clear communication · Helpful service · Local support"
        },
        services,
        messaging:{enabled:true,intro:"Hello, I would like to ask about your services."}
      };
    }
    return "/* Generated with LocalBiz Starter Website Generator. Review all details before publishing. */\nwindow." + ($("template").value === "electrician" ? "ELECTRICIAN_SITE" : "LOCALBIZ_CONFIG") + " = " + JSON.stringify(config,null,2) + ";\n";
  }
  function download() {
    if (!$("builder").reportValidity()) return;
    const blob = new Blob([makeConfig()],{type:"text/javascript;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "config.js";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    $("status").textContent = "Configuration downloaded. Replace the config.js file in the selected template folder, then test the site locally.";
  }
  $("template").addEventListener("change", () => {
    const electrician = $("template").value === "electrician";
    $("category").value = electrician ? "Electrician" : "LocalBusiness";
    $("headline").value = electrician ? "Powering your home. Taking care of the details." : "Reliable help for the things that matter.";
    updatePreview();
  });
  fields.forEach((id) => $(id).addEventListener("input", updatePreview));
  $("add-service").addEventListener("click", () => addService());
  $("builder").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!$("builder").reportValidity()) return;
    download();
  });
  $("download").addEventListener("click", download);
  addService("Electrical repairs","Fault finding and repair work for common electrical issues.");
  addService("Lighting installation","Installation and replacement of indoor and outdoor lighting.");
  addService("Electrical upgrades","Discuss improvements for your electrical system.");
  updatePreview();
})();
