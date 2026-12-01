module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Dozwolone jest tylko zapytanie POST." });
  }

  const token = process.env.TRACK17_API_KEY;
  if (!token) {
    return res.status(503).json({
      ok: false,
      message: "Tracker jest już podłączony do strony, ale brakuje klucza API. Dodaj TRACK17_API_KEY w ustawieniach projektu Vercel."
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

  const requestItem = {
    number,
    cacheLevel: 0
  };
  if (body.fromChina === true) requestItem.origin_country = "CN";

  try {
    const upstream = await fetch("https://api.17track.net/track/v2.4/getRealTimeTrackInfo", {
      method: "POST",
      headers: {
        "17token": token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify([requestItem]),
      signal: AbortSignal.timeout(34000)
    });

    const result = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      if (upstream.status === 429) {
        return res.status(429).json({ ok: false, message: "17TRACK chwilowo ogranicza liczbę zapytań. Spróbuj za moment." });
      }
      if (upstream.status === 401) {
        return res.status(502).json({ ok: false, message: "17TRACK odrzucił klucz API. Sprawdź wartość TRACK17_API_KEY w Vercel." });
      }
      return res.status(502).json({ ok: false, message: "Usługa 17TRACK chwilowo nie odpowiedziała poprawnie." });
    }

    if (!result || result.code !== 0) {
      return res.status(502).json({ ok: false, message: "17TRACK zwrócił nieprawidłową odpowiedź." });
    }

    const accepted = result.data?.accepted?.[0];
    if (!accepted) {
      const rejected = result.data?.rejected?.[0];
      const providerMessage = rejected?.error?.message || "";
      const notDetected = rejected?.error?.code === -18019903;
      return res.status(422).json({
        ok: false,
        message: notDetected
          ? "17TRACK nie rozpoznał przewoźnika dla tego numeru. Sprawdź, czy numer jest poprawny, albo spróbuj ponownie później."
          : providerMessage || "Nie znaleziono danych dla tej przesyłki."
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
    return res.status(timedOut ? 504 : 502).json({
      ok: false,
      message: timedOut
        ? "Odpowiedź przewoźnika trwa zbyt długo. Spróbuj ponownie za chwilę."
        : "Nie udało się połączyć z 17TRACK. Spróbuj ponownie."
    });
  }
};