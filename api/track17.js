module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Dozwolone jest tylko zapytanie POST." });
  }

  const token = process.env.TRACK17_API_KEY;
  if (!token || !token.trim()) {
    return res.status(503).json({
      ok: false,
      message: "Brakuje klucza API TRACK17_API_KEY w środowisku Production Vercel."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }

  const number = typeof body?.number === "string" ? body.number.trim().toUpperCase() : "";
  if (!/^[A-Z0-9-]{5,50}$/.test(number)) {
    return res.status(400).json({
      ok: false,
      message: "Numer musi mieć od 5 do 50 znaków: litery, cyfry lub myślniki."
    });
  }

  const explainProviderError = (code, message) => {
    const known = {
      "-18010001": "Adres IP serwera nie znajduje się na białej liście 17TRACK.",
      "-18010002": "17TRACK odrzucił klucz API. Sprawdź TRACK17_API_KEY w Vercel.",
      "-18010003": "Wewnętrzny błąd 17TRACK. Spróbuj ponownie później.",
      "-18010004": "Konto 17TRACK jest wyłączone.",
      "-18010005": "Konto nie ma uprawnień do tego zapytania API.",
      "-18010013": "17TRACK uznał wysłane dane za nieprawidłowe.",
      "-18010022": "Do śledzenia potrzebne są dodatkowe dane, np. data nadania.",
      "-18019901": "Ten numer jest już zarejestrowany na koncie 17TRACK.",
      "-18019902": "Numer nie jest jeszcze zarejestrowany.",
      "-18019903": "17TRACK nie rozpoznał przewoźnika dla tego numeru.",
      "-18019907": "Przekroczono dzienny limit rejestracji przesyłek.",
      "-18019908": "Wyczerpano limit przesyłek na koncie 17TRACK.",
      "-18019909": "17TRACK nie ma jeszcze informacji o tej przesyłce.",
      "-18019911": "Ten numer nie może być obecnie zarejestrowany u wykrytego przewoźnika.",
      "-18019815": "Przewoźnik nie odpowiedział w wymaganym czasie.",
      "-18019816": "Interfejs przewoźnika zwrócił błąd."
    };
    return known[String(code)] || message || "17TRACK zwrócił nierozpoznany błąd.";
  };

  const apiPost = async (endpoint, payload) => {
    const response = await fetch("https://api.17track.net/track/v2.4/" + endpoint, {
      method: "POST",
      headers: {
        "17token": token.trim(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000)
    });
    const raw = await response.text();
    let data = null;
    try { data = JSON.parse(raw); } catch {}
    if (!response.ok) {
      const error = data?.data?.errors?.[0] || data?.errors?.[0] || {};
      const code = error.code ?? data?.code ?? response.status;
      const message = explainProviderError(code, error.message || data?.message);
      const err = new Error(message);
      err.providerCode = code;
      err.httpStatus = response.status;
      throw err;
    }
    if (!data || typeof data !== "object") {
      throw new Error("17TRACK zwrócił nieprawidłową odpowiedź JSON.");
    }
    if (data.code !== 0) {
      const error = data.data?.errors?.[0] || {};
      const code = error.code ?? data.code;
      const err = new Error(explainProviderError(code, error.message || data.message));
      err.providerCode = code;
      throw err;
    }
    const globalError = data.data?.errors?.[0];
    if (globalError) {
      const err = new Error(explainProviderError(globalError.code, globalError.message));
      err.providerCode = globalError.code;
      throw err;
    }
    return data;
  };

  const rejectedError = item => ({
    code: item?.error?.code ?? null,
    message: explainProviderError(item?.error?.code, item?.error?.message)
  });

  try {
    // First check the account's existing subscription. This avoids registering
    // the same parcel (and consuming another shipment quota) on every refresh.
    let details = await apiPost("gettrackinfo", [{ number }]);
    let accepted = details.data?.accepted?.[0];
    let rejected = details.data?.rejected?.[0];

    // Only subscribe when 17TRACK explicitly says this number is not registered.
    if (!accepted && rejected?.error?.code === -18019902) {
      const registrationItem = {
        number,
        lang: "pl",
        auto_detection: true,
        // Bias carrier detection to shipments originating in China.
        origin_country: "CN"
      };

      const registration = await apiPost("register", [registrationItem]);
      const registered = registration.data?.accepted?.[0];
      const registrationRejected = registration.data?.rejected?.[0];

      if (!registered) {
        const error = rejectedError(registrationRejected);
        const err = new Error(error.message);
        err.providerCode = error.code;
        throw err;
      }

      // Registration is charged once. Fetch the registered record; it may need
      // a short time before the carrier returns the first scan.
      const detailRequest = { number: registered.number || number };
      if (registered.carrier) detailRequest.carrier = registered.carrier;
      details = await apiPost("gettrackinfo", [detailRequest]);
      accepted = details.data?.accepted?.[0];
      rejected = details.data?.rejected?.[0];

      if (!accepted) {
        const code = rejected?.error?.code;
        if (code === -18019909 || code === -18019902) {
          return res.status(202).json({
            ok: false,
            pending: true,
            providerCode: code,
            message: "Przesyłka została zarejestrowana w 17TRACK. Czekamy na pierwsze dane od przewoźnika — sprawdź ponownie za 1–5 minut."
          });
        }
        const error = rejectedError(rejected);
        return res.status(422).json({ ok: false, providerCode: error.code, message: error.message });
      }
    }

    if (!accepted) {
      const error = rejectedError(rejected);
      if (error.code === -18019909) {
        return res.status(202).json({
          ok: false,
          pending: true,
          providerCode: error.code,
          message: "Numer jest zarejestrowany, ale przewoźnik nie udostępnił jeszcze danych. Spróbuj ponownie za kilka minut."
        });
      }
      return res.status(422).json({
        ok: false,
        providerCode: error.code,
        message: error.message
      });
    }

    const trackInfo = accepted.track_info || {};
    const allProviders = trackInfo.tracking?.providers || [];
    // Only expose carriers whose provider country is China (CN).
    const chineseProviders = allProviders.filter(item =>
      String(item.provider?.country || "").toUpperCase() === "CN"
    );

    if (!chineseProviders.length) {
      return res.status(422).json({
        ok: false,
        providerCode: null,
        message: "17TRACK nie znalazł chińskiego przewoźnika dla tego numeru. Tracker pokazuje wyłącznie firmy przewozowe z Chin."
      });
    }

    trackInfo.tracking = {
      ...(trackInfo.tracking || {}),
      providers: chineseProviders
    };

    return res.status(200).json({
      ok: true,
      number: accepted.number || number,
      carrier: accepted.carrier || null,
      trackInfo,
      providers: chineseProviders
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    console.error("[track17] standard tracking API failed", {
      providerCode: error?.providerCode ?? null,
      httpStatus: error?.httpStatus ?? null,
      message: error?.message || "Unknown error"
    });
    return res.status(timedOut ? 504 : 502).json({
      ok: false,
      providerCode: error?.providerCode ?? null,
      message: timedOut
        ? "Odpowiedź 17TRACK trwa zbyt długo. Spróbuj ponownie za chwilę."
        : error?.message || "Nie udało się pobrać danych z 17TRACK."
    });
  }
};
