(() => {
  const form = document.querySelector("#tracking-form");
  const input = document.querySelector("#tracking-number");
  const submit = document.querySelector("#tracking-submit");
  const message = document.querySelector("#tracking-message");
  const result = document.querySelector("#tracking-result");
  const resultNumber = document.querySelector("#result-number");
  const resultStatus = document.querySelector("#result-status");
  const carrierName = document.querySelector("#carrier-name");
  const carrierHomepage = document.querySelector("#carrier-homepage");
  const lastUpdate = document.querySelector("#last-update");
  const syncState = document.querySelector("#sync-state");
  const deliveryWindow = document.querySelector("#delivery-window");
  const deliverySource = document.querySelector("#delivery-source");
  const progressFill = document.querySelector("#progress-fill");
  const progressLabel = document.querySelector("#progress-label");
  const progressSteps = [...document.querySelectorAll("#progress-steps span")];
  const eventsRoot = document.querySelector("#tracking-events");
  const eventsCount = document.querySelector("#events-count");
  const noticesRoot = document.querySelector("#provider-notices");
  const historyRoot = document.querySelector("#tracking-history");
  const historySection = document.querySelector("#history-section");
  const HISTORY_KEY = "novydev-tracking-history-v1";
  let currentNumber = "";

  const statusNames = {
    InfoReceived: "Otrzymano informację o przesyłce",
    InTransit: "W drodze",
    Expired: "Brak nowych aktualizacji",
    AvailableForPickup: "Gotowa do odbioru",
    OutForDelivery: "W doręczeniu",
    DeliveryFailure: "Nieudana próba doręczenia",
    Delivered: "Doręczona",
    Exception: "Problem z przesyłką",
    NotFound: "Nie znaleziono danych"
  };

  const statusProgress = {
    NotFound: 0, InfoReceived: 1, InTransit: 2, Expired: 2,
    AvailableForPickup: 3, DeliveryFailure: 3, Exception: 2,
    OutForDelivery: 4, Delivered: 5
  };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function showMessage(text) {
    message.textContent = text || "";
  }

  function getHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(value) ? value.filter(item => typeof item === "string") : [];
    } catch {
      return [];
    }
  }

  function saveHistory(number) {
    const next = [number, ...getHistory().filter(item => item !== number)].slice(0, 6);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch {}
    renderHistory();
  }

  function renderHistory() {
    const items = getHistory();
    historySection.hidden = items.length === 0;
    historyRoot.innerHTML = items.map(number =>
      '<button class="history-item" type="button" data-track-number="' + escapeHtml(number) + '">' +
      escapeHtml(number) + ' ↗</button>'
    ).join("");
  }

  function formatDate(value) {
    if (!value) return "Brak danych";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat("pl-PL", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    }).format(date);
  }

  function getEventDate(event) {
    return event.time_iso || event.time_utc ||
      (event.time_raw && event.time_raw.date
        ? event.time_raw.date + (event.time_raw.time ? "T" + event.time_raw.time : "")
        : "");
  }

  function translateStatus(status) {
    return statusNames[status] || status || "Status nieznany";
  }

  function progressIndex(status) {
    return statusProgress[status] ?? 0;
  }

  function renderEvents(providers, latestEvent) {
    const allEvents = [];
    (providers || []).forEach(providerItem => {
      const name = providerItem.provider?.name || "Przewoźnik";
      (providerItem.events || []).forEach(event => allEvents.push({ ...event, providerName: name }));
    });
    if (!allEvents.length && latestEvent) {
      allEvents.push({ ...latestEvent, providerName: providers?.[0]?.provider?.name || "Przewoźnik" });
    }
    allEvents.sort((a, b) => {
      const at = new Date(getEventDate(a) || 0).getTime() || 0;
      const bt = new Date(getEventDate(b) || 0).getTime() || 0;
      return bt - at;
    });
    eventsCount.textContent = allEvents.length + (allEvents.length === 1 ? " zdarzenie" : " zdarzeń");
    if (!allEvents.length) {
      eventsRoot.innerHTML = '<div class="events-empty">17TRACK rozpoznał numer, ale przewoźnik nie udostępnił jeszcze historii zdarzeń. Informacja o nadaniu może pojawić się z opóźnieniem — sprawdź ponownie później.</div>';
      return;
    }
    eventsRoot.innerHTML = allEvents.map((event, index) => {
      const translated = event.description_translation?.description;
      const description = translated || event.description || translateStatus(event.stage);
      const date = getEventDate(event);
      return '<article class="event-item">' +
        '<span class="event-dot" aria-hidden="true"></span>' +
        '<div class="event-body">' +
          '<div class="event-meta"><time>' + escapeHtml(formatDate(date)) + '</time>' +
          '<span class="event-provider">' + escapeHtml(event.providerName) + '</span></div>' +
          '<p class="event-description">' + escapeHtml(description) + '</p>' +
          (event.location ? '<div class="event-location">' + escapeHtml(event.location) + '</div>' : '') +
        '</div></article>';
    }).join("");
  }

  function renderResult(data, number) {
    const trackInfo = data.trackInfo || {};
    const providers = Array.isArray(data.providers) ? data.providers : [];
    const primaryProvider = providers[0]?.provider || {};
    const latestStatus = trackInfo.latest_status?.status || "NotFound";
    const step = progressIndex(latestStatus);
    const latestSyncTime = providers.find(item => item.latest_sync_time)?.latest_sync_time;

    resultNumber.textContent = number;
    resultStatus.textContent = translateStatus(latestStatus);
    resultStatus.className = "status-chip" +
      (["Exception", "DeliveryFailure"].includes(latestStatus) ? " status-danger" :
       latestStatus === "NotFound" ? " status-neutral" : "");
    carrierName.textContent = primaryProvider.name || "Nie rozpoznano";
    const homepage = primaryProvider.homepage || "";
    if (/^https?:\/\//i.test(homepage)) {
      carrierHomepage.href = homepage;
      carrierHomepage.hidden = false;
    } else {
      carrierHomepage.hidden = true;
      carrierHomepage.removeAttribute("href");
    }
    lastUpdate.textContent = formatDate(trackInfo.latest_event?.time_iso || latestSyncTime);
    syncState.textContent = providers[0]?.latest_sync_status === "Success"
      ? "Ostatnia synchronizacja zakończona"
      : "Dane otrzymane z 17TRACK";

    const estimate = trackInfo.time_metrics?.estimated_delivery_date;
    if (estimate?.from && estimate?.to) {
      deliveryWindow.textContent = formatDate(estimate.from).split(",")[0] + " – " + formatDate(estimate.to).split(",")[0];
      deliverySource.textContent = estimate.source ? "Źródło: " + estimate.source : "Szacowany termin";
    } else if (estimate?.from) {
      deliveryWindow.textContent = formatDate(estimate.from).split(",")[0];
      deliverySource.textContent = "Szacowany termin";
    } else {
      deliveryWindow.textContent = "Brak danych";
      deliverySource.textContent = "Termin zależy od przewoźnika";
    }

    progressLabel.textContent = translateStatus(latestStatus);
    progressFill.style.width = (step / 5 * 100) + "%";
    progressSteps.forEach((element, index) => {
      element.classList.toggle("done", index < step);
      element.classList.toggle("current", index === step - 1 && step > 0);
    });

    const notices = providers.map(item => item.provider_tips).filter(Boolean);
    noticesRoot.innerHTML = notices.map(text =>
      '<div class="provider-notice">' + escapeHtml(text) + '</div>'
    ).join("");

    renderEvents(providers, trackInfo.latest_event);
    result.hidden = false;
    result.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  async function track(number) {
    const normalized = String(number || "").trim().toUpperCase();
    if (!/^[A-Z0-9-]{5,50}$/.test(normalized)) {
      showMessage("Wpisz poprawny numer przesyłki (5–50 znaków: litery, cyfry lub myślniki).");
      input.focus();
      return;
    }
    currentNumber = normalized;
    input.value = normalized;
    showMessage("");
    submit.disabled = true;
    submit.querySelector("span").textContent = "Sprawdzam…";
    result.hidden = true;

    try {
      const response = await fetch("/api/track17", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          number: normalized,
          fromChina: document.querySelector("#origin-china").checked
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) {
        throw new Error(payload.message || "Nie udało się sprawdzić przesyłki. Spróbuj ponownie.");
      }
      renderResult(payload, normalized);
      saveHistory(normalized);
    } catch (error) {
      showMessage(error.message || "Wystąpił błąd połączenia. Spróbuj ponownie.");
    } finally {
      submit.disabled = false;
      submit.querySelector("span").textContent = "Sprawdź paczkę";
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    track(input.value);
  });

  document.querySelector("#use-example").addEventListener("click", () => {
    input.value = "CT772156602DE";
    input.focus();
  });

  document.querySelector("#check-again").addEventListener("click", () => {
    if (currentNumber) track(currentNumber);
  });

  document.querySelector("#copy-number").addEventListener("click", async () => {
    if (!currentNumber) return;
    try {
      await navigator.clipboard.writeText(currentNumber);
      showMessage("Skopiowano numer przesyłki.");
      window.setTimeout(() => showMessage(""), 1800);
    } catch {
      showMessage("Nie udało się skopiować numeru w tej przeglądarce.");
    }
  });

  historyRoot.addEventListener("click", event => {
    const button = event.target.closest("[data-track-number]");
    if (button) track(button.dataset.trackNumber);
  });

  document.querySelector("#clear-history").addEventListener("click", () => {
    try { localStorage.removeItem(HISTORY_KEY); } catch {}
    renderHistory();
  });

  document.querySelector("#footer-year").textContent = String(new Date().getFullYear());
  renderHistory();
})();