/* Haulway Express Truck Centers - Interactive Hub, Filters, Forms & Multilingual UI */
(() => {
  "use strict";

  const HUBS = {
    i40: {
      id: "i40",
      code: "HUB A",
      label: "I-40 / Memphis West",
      address: "4200 Interstate Blvd, West Memphis, AR 72301",
      corridor: "I-40 & I-55 Split (Mid-South Freight Lane)",
      phone: "(901) 555-0140",
      phoneHref: "tel:+19015550140",
      email: "dispatch-i40@haulwayexpress.example",
      hours: "Open 24/7, 365 days",
      bays: "8 Drive-Through Bays (Demo Spec)",
      parking: "34 Striped Stalls (Demo Spec)"
    },
    i55: {
      id: "i55",
      code: "HUB B",
      label: "I-55 / Memphis South",
      address: "6150 Airways Logistics Pkwy, Memphis, TN 38116",
      corridor: "I-55 South & Intermodal Air-Cargo Corridor",
      phone: "(901) 555-0155",
      phoneHref: "tel:+19015550155",
      email: "dispatch-i55@haulwayexpress.example",
      hours: "Open 24/7, 365 days",
      bays: "6 Drive-Through Bays (Demo Spec)",
      parking: "28 Striped Stalls (Demo Spec)"
    }
  };

  const I18N = {
    en: {
      nav_home: "Home",
      nav_services: "Services",
      nav_locations: "Locations",
      nav_parking: "Parking",
      nav_faq: "FAQ",
      nav_about: "About",
      nav_contact: "Contact",
      nav_call: "Call 24/7",
      hero_h1: "24/7 Heavy-Duty Truck Repair on I-40 & I-55",
      hero_sub: "Mid-South commercial truck and trailer diagnostics, in-shop repairs, and fenced overnight parking near Memphis.",
      hub_addr_lbl: "Hub Address (Placeholder)",
      hub_phone_lbl: "24/7 Dispatch Line",
      hub_note: "Sample corridor addresses and (901) 555-01xx phone lines are placeholders ready to swap at launch.",
      cta_call: "Call Dispatch Now",
      cta_book: "Book a Shop Bay",
      cta_park: "Reserve Parking",
      svc_title: "Fifteen heavy-duty repairs under one roof",
      svc_desc: "Filter by truck system or search by fault. Every service is structured with plain turnaround expectations before work starts.",
      filter_all: "All 15",
      filter_engine: "Engine & Exhaust",
      filter_drivetrain: "Drivetrain & Axles",
      filter_chassis: "Brakes & Chassis",
      filter_climate: "HVAC & Tires",
      filter_pm: "Lube & PM",
      search_ph: "Search service, symptom, or code...",
      form_submit_bay: "Request Shop Bay",
      form_submit_park: "Request Parking Hold",
      close_h2: "Stopped on I-40 or I-55? Call the bay desk.",
      close_p: "Clear diagnostics, written estimates, and multilingual support in English, Spanish, Russian, and Uzbek."
    },
    es: {
      nav_home: "Inicio",
      nav_services: "Servicios",
      nav_locations: "Ubicaciones",
      nav_parking: "Estacionamiento",
      nav_faq: "Preguntas",
      nav_about: "Nosotros",
      nav_contact: "Contacto",
      nav_call: "Llamar 24/7",
      hero_h1: "Reparacion de Camiones 24/7 en I-40 e I-55",
      hero_sub: "Diagnostico diesel, taller pesado y estacionamiento nocturno cercado cerca de Memphis y West Memphis.",
      hub_addr_lbl: "Direccion (Ejemplo)",
      hub_phone_lbl: "Despacho 24/7",
      hub_note: "Direcciones y telefonos (901) 555-01xx son datos de ejemplo listos para reemplazar.",
      cta_call: "Llamar al Despacho",
      cta_book: "Reservar Bahia",
      cta_park: "Reservar Estacionamiento",
      svc_title: "Quince reparaciones pesadas en un solo lugar",
      svc_desc: "Filtra por sistema o busca una falla. Explicamos el presupuesto antes de iniciar cualquier trabajo.",
      filter_all: "Todos (15)",
      filter_engine: "Motor y Escape",
      filter_drivetrain: "Transmision y Ejes",
      filter_chassis: "Frenos y Chasis",
      filter_climate: "AC y Llantas",
      filter_pm: "Lubricacion y PM",
      search_ph: "Buscar servicio o falla...",
      form_submit_bay: "Solicitar Bahia",
      form_submit_park: "Solicitar Estacionamiento",
      close_h2: "Detenido en I-40 o I-55? Llama al taller.",
      close_p: "Diagnostico claro, presupuestos escritos y atencion en ingles, espanol, ruso y uzbeko."
    },
    ru: {
      nav_home: "Главная",
      nav_services: "Услуги",
      nav_locations: "Локации",
      nav_parking: "Парковка",
      nav_faq: "Вопросы",
      nav_about: "О нас",
      nav_contact: "Контакты",
      nav_call: "Звонок 24/7",
      hero_h1: "Ремонт траков 24/7 на I-40 и I-55",
      hero_sub: "Компьютерная диагностика, ремонт тягачей и трейлеров, охраняемая парковка рядом с Мемфисом.",
      hub_addr_lbl: "Адрес центра (демо)",
      hub_phone_lbl: "Диспетчер 24/7",
      hub_note: "Адреса и номера (901) 555-01xx являются демонстрационными заглушками для запуска.",
      cta_call: "Позвонить диспетчеру",
      cta_book: "Записать в бокс",
      cta_park: "Бронь парковки",
      svc_title: "15 видов ремонта грузовиков под одной крышей",
      svc_desc: "Фильтруйте по узлам или ищите по коду. Согласовываем смету до начала ремонта.",
      filter_all: "Все 15",
      filter_engine: "Двигатель и DPF",
      filter_drivetrain: "Трансмиссия и оси",
      filter_chassis: "Тормоза и подвеска",
      filter_climate: "AC и шины",
      filter_pm: "Масло и ТО",
      search_ph: "Поиск услуги или кода...",
      form_submit_bay: "Запросить бокс",
      form_submit_park: "Забронировать место",
      close_h2: "Остановились на I-40 или I-55? Звоните в сервис.",
      close_p: "Честная диагностика, смета до начала работ, поддержка на EN, ES, RU и UZ."
    },
    uz: {
      nav_home: "Bosh sahifa",
      nav_services: "Xizmatlar",
      nav_locations: "Manzillar",
      nav_parking: "Parkovka",
      nav_faq: "Savollar",
      nav_about: "Biz haqimizda",
      nav_contact: "Aloqa",
      nav_call: "Qo'ng'iroq 24/7",
      hero_h1: "I-40 va I-55 da 24/7 Trak Ta'mirlash",
      hero_sub: "Memfis yaqinida og'ir yuk mashinalari diagnostikasi, ta'mir va qo'riqlanadigan tungi parkovka.",
      hub_addr_lbl: "Markaz manzili (namuna)",
      hub_phone_lbl: "Dispetcher 24/7",
      hub_note: "Manzillar va (901) 555-01xx raqamlar ishga tushirishdan oldin almashtiriladigan namuna ma'lumotlar.",
      cta_call: "Dispetcherga qo'ng'iroq",
      cta_book: "Boksga yozilish",
      cta_park: "Parkovka band qilish",
      svc_title: "Bir joyda 15 xil yuk mashinasi ta'miri",
      svc_desc: "Tizim bo'yicha saralang yoki kod orqali qidiring. Ish boshlanishidan oldin aniq smeta beramiz.",
      filter_all: "Barchasi (15)",
      filter_engine: "Dvigatel va EGR/DPF",
      filter_drivetrain: "Transmissiya va o'q",
      filter_chassis: "Tormoz va podveska",
      filter_climate: "AC va shinalar",
      filter_pm: "Moy va texnik ko'rik",
      search_ph: "Xizmat yoki kod qidirish...",
      form_submit_bay: "Boks so'rash",
      form_submit_park: "Joy band qilish",
      close_h2: "I-40 yoki I-55 da to'xtab qoldingizmi? Qo'ng'iroq qiling.",
      close_p: "Aniq diagnostika, yozma smeta va EN, ES, RU, UZ tillarida yordam."
    }
  };

  /* Language switcher */
  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    try { localStorage.setItem("hw_lang", lang); } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
  }

  /* Hub selector */
  function selectHub(id) {
    const hub = HUBS[id] || HUBS.i40;
    try { localStorage.setItem("hw_hub", hub.id); } catch (_) {}
    document.querySelectorAll(".hub-tab").forEach((tab) => {
      tab.setAttribute("aria-selected", tab.dataset.hub === hub.id ? "true" : "false");
    });
    const addr = document.querySelector("[data-hub-address]");
    const phone = document.querySelector("[data-hub-phone]");
    const ctaPhone = document.querySelector("[data-hub-cta-phone]");
    const headerCall = document.querySelector("[data-header-call]");
    const hubSelect = document.querySelector("#booking-hub, #parking-hub");
    if (addr) addr.textContent = hub.address;
    if (phone) {
      phone.textContent = hub.phone;
      phone.setAttribute("href", hub.phoneHref);
    }
    if (ctaPhone) ctaPhone.setAttribute("href", hub.phoneHref);
    if (headerCall) headerCall.setAttribute("href", hub.phoneHref);
    if (hubSelect) hubSelect.value = hub.id;
  }

  /* Service catalog filter & search */
  function initServiceFilter() {
    const rows = Array.from(document.querySelectorAll(".catalog-row"));
    if (!rows.length) return;
    const pills = Array.from(document.querySelectorAll(".filter-btn"));
    const search = document.querySelector(".service-search");
    const empty = document.querySelector(".empty-state");
    let cat = "all";

    function render() {
      const q = (search ? search.value : "").trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const matchCat = cat === "all" || row.dataset.cat === cat;
        const matchQ = !q || row.textContent.toLowerCase().includes(q);
        const visible = matchCat && matchQ;
        row.hidden = !visible;
        if (visible) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    }

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        cat = btn.dataset.filter || "all";
        pills.forEach((p) => p.setAttribute("aria-pressed", p === btn ? "true" : "false"));
        render();
      });
    });
    if (search) search.addEventListener("input", render);
    render();
  }

  /* Accessible mobile drawer */
  function initDrawer() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const closeBtn = document.querySelector(".drawer-close");
    if (!toggle || !drawer) return;

    function open() {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
    toggle.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    drawer.addEventListener("click", (e) => { if (e.target === drawer) close(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) close();
    });
  }

  /* Form validation + simulated ticket preview (static demo) */
  function initForms() {
    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const status = form.querySelector(".form-status");
        const submitBtn = form.querySelector("button[type='submit']");
        let valid = true;

        form.querySelectorAll("[required]").forEach((input) => {
          const err = form.querySelector(`[data-err-for="${input.id}"]`);
          const isCheck = input.type === "checkbox";
          const empty = isCheck ? !input.checked : !input.value.trim();
          const badEmail = input.type === "email" && input.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
          const badPhone = input.type === "tel" && input.value.trim() && input.value.replace(/\D/g, "").length < 7;
          const fail = empty || badEmail || badPhone;
          input.setAttribute("aria-invalid", fail ? "true" : "false");
          if (err) err.classList.toggle("visible", fail);
          if (fail) valid = false;
        });

        if (!valid) {
          if (status) {
            status.className = "form-status err";
            status.textContent = "Please complete the highlighted required fields before submitting.";
          }
          return;
        }

        const origLabel = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Preparing request...";
        }

        window.setTimeout(() => {
          const hubEl = form.querySelector("[name='hub']");
          const hub = HUBS[hubEl ? hubEl.value : "i40"] || HUBS.i40;
          const ref = "HW-" + Math.floor(100000 + Math.random() * 899999);
          if (status) {
            status.className = "form-status ok";
            status.textContent = `Demo request logged (${ref}) for ${hub.label} (${hub.address}). No live dispatch message was sent because this is a static preview; connect your CRM or API endpoint at launch.`;
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origLabel;
          }
        }, 350);
      });
    });
  }

  /* Lightweight IntersectionObserver reveal */
  function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-anim");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });
    document.querySelectorAll(".hub-tab").forEach((tab) => {
      tab.addEventListener("click", () => selectHub(tab.dataset.hub));
    });

    let savedLang = "en";
    let savedHub = "i40";
    try {
      savedLang = localStorage.getItem("hw_lang") || "en";
      savedHub = localStorage.getItem("hw_hub") || "i40";
    } catch (_) {}
    applyLang(savedLang);
    selectHub(savedHub);

    initServiceFilter();
    initDrawer();
    initForms();
    initReveal();
  });
})();
