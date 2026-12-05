// Creative Concrete v2

// --- Mobile navigation ---
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// --- Gallery filtering ---
(() => {
  const grid = document.getElementById("gallery-grid");
  const buttons = document.querySelectorAll(".filter");
  if (!grid || !buttons.length) return;

  const cards = grid.querySelectorAll(".project-card");

  const apply = (filter) => {
    buttons.forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => {
      const services = (card.dataset.services || "").split(" ");
      card.hidden = filter !== "all" && !services.includes(filter);
    });
  };

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      apply(b.dataset.filter);
      const url = new URL(location.href);
      if (b.dataset.filter === "all") url.searchParams.delete("service");
      else url.searchParams.set("service", b.dataset.filter);
      history.replaceState(null, "", url);
    }),
  );

  const initial = new URLSearchParams(location.search).get("service");
  if (initial && grid.querySelector(`[data-services~="${CSS.escape(initial)}"]`)) {
    apply(initial);
  }
})();

// --- Quote form ---
(() => {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const submit = form.querySelector('[type="submit"]');
  const select = form.querySelector("#service");

  // Pre-select the service when arriving from a service page (?service=patios)
  const service = new URLSearchParams(location.search).get("service");
  if (service && select && select.querySelector(`option[value="${CSS.escape(service)}"]`)) {
    select.value = service;
  }

  const setStatus = (message, kind) => {
    status.textContent = message;
    status.className = `form-status${kind ? ` is-${kind}` : ""}`;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submit.disabled = true;
    setStatus("Sending…");

    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("Thanks! Your request has been sent. We'll be in touch soon.", "success");
    } catch (err) {
      setStatus(
        "Sorry, something went wrong sending your request. Please call (204) 332-0492 or email henry@creativeconcreteltd.ca.",
        "error",
      );
    } finally {
      submit.disabled = false;
    }
  });
})();

// --- Weather line in the footer ---
(() => {
  const el = document.querySelector(".weather");
  if (!el) return;

  const icon = (code) => {
    if (code === 0) return "☀️";
    if (code === 1) return "🌤️";
    if (code === 2) return "🌥️";
    if (code === 3) return "☁️";
    if (code >= 95) return "🌩️";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "🌨️";
    if (code >= 51 && code <= 82) return "🌧️";
    return "";
  };

  fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=49.1817&longitude=-97.941&current=temperature_2m,weather_code",
  )
    .then((res) => res.json())
    .then(({ current }) => {
      if (!current) return;
      const indoors = current.temperature_2m < 5 || current.weather_code > 5;
      el.textContent = `${icon(current.weather_code)} It's ${current.temperature_2m}º C in Southern Manitoba, perfect weather for ${
        indoors ? "casting concrete indoors" : "pouring concrete outside"
      }.`;
    })
    .catch(() => {});
})();
