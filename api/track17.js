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

  const requestItem = { number, cacheLevel: 0 };
  if (body.fromChina === true) requestItem.origin_country = "CN";

  const explainProviderError = (code, message) => {
    const known = {
      "-18010001": "17TRACK odrzucił zapytanie: adres IP serwera nie znajduje się na białej liście.",
      "-18010002": "17TRACK odrzucił klucz API. Sprawdź, czy w Vercel zapisano aktualny klucz z panelu 17TRACK.",
      "-18010003": "Wewnętrzny błąd 17TRACK. Spróbuj ponownie później.",
      "-18010004": "Konto 17TRACK jest wyłączone.",
      "-18010005": "Konto nie ma uprawnień do tego zapytania API.",
      "-18010013": "17TRACK uznał wysłane dane za nieprawidłowe.",
      "-18010022": "Przewoźnik wymaga dodatkowych danych do śledzenia przesyłki.",
      "-18019815": "Przewoźnik nie odpowiedział w wymaganym czasie.",
      "-18019816": "Interfejs przewoźnika zwrócił błąd.",
      "-18019818": "Ten przewoźnik nie obsługuje zapytania w trybie śledzenia na żywo.",
      "-18019903": "17TRACK nie potrafi automatycznie rozpoznać przewoźnika dla tego numeru.",
      "-18019908": "Wyczerpano limit zapytań API 17TRACK.",
      "-18019909": "Na ten moment brak informacji o przesyłce."
    };
    return known[String(code)] || message || "17TRACK zwrócił błąd, którego nie udało się rozpoznać.";
  };

  try {
    const upstream = await fetch("https://api.17track.net/track/v2.4/getRealTimeTrackInfo", {
      method: "POST",
      headers: {
        "17token": token.trim(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify([requestItem]),
      signal: AbortSignal.timeout(34000)
    });

    const raw = await upstream.text();
    let result = null;
    try { result = JSON.parse(raw); } catch {}

    if (!upstream.ok) {
      const providerError = result?.data?.errors?.[0] || result?.errors?.[0] || {};
      const providerCode = providerError.code ?? result?.code ?? upstream.status;
      const providerMessage = explainProviderError(providerCode, providerError.message || result?.message);
      console.error("[track17] upstream HTTP error", {
        status: upstream.status,
        providerCode,
        providerMessage,
        responsePreview: raw.slice(0, 500)
      });
      return res.status(502).json({
        ok: false,
        providerCode,
        message: upstream.status === 401
          ? providerMessage
          : `Błąd połączenia z 17TRACK (HTTP ${upstream.status}): ${providerMessage}`
      });
    }

    if (!result || typeof result !== "object") {
      console.error("[track17] invalid JSON response", { responsePreview: raw.slice(0, 500) });
      return res.status(502).json({
        ok: false,
        message: "17TRACK zwrócił odpowiedź, której nie udało się odczytać (nieprawidłowy JSON)."
      });
    }

    if (result.code !== 0) {
      const providerError = result.data?.errors?.[0] || {};
      const providerCode = providerError.code ?? result.code;
      const providerMessage = explainProviderError(providerCode, providerError.message || result.message);
      console.error("[track17] API-level error", { providerCode, providerMessage });
      return res.status(502).json({
        ok: false,
        providerCode,
        message: `Błąd API 17TRACK (${providerCode}): ${providerMessage}`
      });
    }

    const globalError = result.data?.errors?.[0];
    if (globalError) {
      const providerCode = globalError.code;
      const providerMessage = explainProviderError(providerCode, globalError.message);
      console.error("[track17] response data error", { providerCode, providerMessage });
      return res.status(502).json({
        ok: false,
        providerCode,
        message: `Błąd API 17TRACK (${providerCode}): ${providerMessage}`
      });
    }

    const accepted = result.data?.accepted?.[0];
    if (!accepted) {
      const rejected = result.data?.rejected?.[0];
      const providerCode = rejected?.error?.code ?? null;
      const providerMessage = explainProviderError(providerCode, rejected?.error?.message);
      console.info("[track17] tracking number rejected", { number, providerCode, providerMessage });
      return res.status(422).json({
        ok: false,
        providerCode,
        message: providerMessage
      });
    }

    const trackInfo = accepted.track_info || {};
    return res.status(200).json({
      ok: true,
      number: accepted.number || number,
      carrier: accepted.carrier || null,
      trackInfo,
      providers: trackInfo.tracking?.providers || []
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    console.error("[track17] request failed", {
      name: error?.name || "Error",
      message: error?.message || "Unknown error"
    });
    return res.status(timedOut ? 504 : 502).json({
      ok: false,
      message: timedOut
        ? "Odpowiedź 17TRACK trwa zbyt długo. Spróbuj ponownie za chwilę."
        : "Nie udało się połączyć z 17TRACK. Sprawdź logi funkcji Vercel."
    });
  }
};
