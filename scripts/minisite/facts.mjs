/** Checked facts about each app. The website pages and the presentations both read them from here. */

/* ── Approved copy (DECISIONS.md §4.1 / §4.2) ─────────────────────────── */

export const DESC = {
  carcap: 'Service, fuel and documents for your cars.',
  cookcap: 'Your family cookbook, kept like a real book.',
  deefoodie: 'A private journal of where you eat in Karachi.',
  deeponycap: 'Track your collection, shelves and wishlist.',
  ideacap: 'Capture ideas by voice or text. They stay on your device.',
  ledgercap: 'Track your PSX stocks and mutual funds in one place.',
  masterycap: 'Learn trading and software step by step, in English or Roman Urdu.',
  pulsecap: 'Plan, log and track your training. Works offline.',
  scentcap: 'Your fragrance collection, and what to wear today.',
  soulcap: 'Quiet tools to steady yourself. Not therapy.',
  steadycap: 'Routines, medicines and support for recovery.',
  travelcap: 'Trips, tickets and travel documents in one place.',
  vaultcap: 'Everything you own, encrypted on your device.',
};

export const DISCLAIMER = {
  soulcap: "SoulCap offers self-help tools. It isn't therapy, medical advice, a diagnosis or a crisis service.",
  steadycap: "SteadyCap helps you keep track of routines and cravings. It isn't medical advice. Follow your doctor's or pharmacist's instructions for any medicine.",
  pulsecap: 'PulseCap gives general training guidance, not medical advice. Stop and get medical help if you feel pain, dizziness or chest discomfort.',
  ledgercap: 'LedgerCap is for tracking and education. Prices may be delayed or indicative. Nothing here is investment advice.',
  masterycap: 'MasteryCap is educational. Nothing here is financial advice. Certificates are self-issued and not accredited.',
  vaultcap: "Your vault is encrypted on this device with your PIN. If you forget it, your data can't be recovered — keep an export somewhere safe.",
  cookcap: 'Nutrition values are estimates.',
  travelcap: 'Always check official sources for visas, entry rules and flight times.',
  scentcap: "Brand names belong to their owners. ScentCap isn't affiliated with any fragrance house.",
  deeponycap: "DeePonyCap is an independent collection tracker and isn't affiliated with or endorsed by any toy company.",
};

/** Privacy, from each app's own privacy page (what may leave the device, and when). */
export const PRIVACY = {
  vaultcap: { stays: 'Accounts, cards, documents, family profiles and backups — encrypted with AES-256-GCM before they are saved.', network: [['Public exchange and metal rates', 'A request for today’s rates from open.er-api.com, goldprice.org and metals.live. No vault data is sent.'], ['Smart Import (optional)', 'Smart Import parsing goes to a Capricorn Cloudflare Worker only if you turn it on in Settings → Import.']] },
  pulsecap: { stays: 'Workouts, plans, PRs, body measurements, progress photos and nutrition.', network: [['Nothing for your data', 'Optional voice logging uses your browser’s speech service, which may process audio — type instead if you prefer.']] },
  steadycap: { stays: 'Routines, medicines, check-ins, journal and recovery timelines.', network: [['Nothing', 'No sync server, no analytics — SOS works offline.']] },
  ledgercap: { stays: 'Holdings, transactions, watchlists, notes and settings.', network: [['Capricorn price Worker', 'Ticker queries for indicative PSX, fund, FX and news data when you open market screens. Your portfolio is never sent.']] },
  deeponycap: { stays: 'Your catalog, series, shelf photos, wishlist and backups.', network: [['Nothing', 'Photos stay in this browser’s storage on your device.']] },
  scentcap: { stays: 'Bottles, wear log, notes, layering combos and photos you add.', network: [['Open-Meteo', 'A city or your location — only after you enter a city or tap “Use my location” — for weather-aware picks.'], ['Optional catalog search', 'Search words, only when you look up a bottle.']] },
  soulcap: { stays: 'Check-ins, journal, people map, techniques and favourites.', network: [['Nothing', 'The app makes no third-party requests.']] },
  travelcap: { stays: 'Trips, tickets, documents, budgets, packing lists and memories.', network: [['Nominatim (OpenStreetMap)', 'Place and hotel searches you type.'], ['OpenStreetMap tiles', 'Map images for your stamps map.'], ['Open-Meteo', 'Weather for packing hints.'], ['Frankfurter', 'Exchange rates.'], ['AviationStack (optional)', 'Flight lookups — only with your own key.']] },
  masterycap: { stays: 'Progress, quiz answers, records and certificates.', network: [['Nothing', 'No third-party learning APIs.']] },
  ideacap: { stays: 'Notes, recordings, tags, summaries, folders and reminders.', network: [['Nothing by default', 'Voice is transcribed on the device when your phone supports it. On the web you type.']] },
  carcap: { stays: 'Vehicles, service log, fuel entries and documents.', network: [['Nothing', 'CarCap makes no network calls for your data.']] },
  cookcap: { stays: 'Your cookbook, favourites, notes, shopping list, meal plan and profiles.', network: [['Nothing', 'Recipes and pictures ship with the app.']] },
  deefoodie: { stays: 'Visits, photos, ratings and collections on your devices.', network: [['Private beta sync', 'Between invited devices only. Details in the beta privacy notice you receive with your invite.']] },
};
