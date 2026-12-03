// ==========================================
// 1. CONFIGURATION
// ==========================================
const MIN_RECORDS_FOR_STATS = 10;

// Thai Stock 2D Live Endpoint
const LIVE_API_URL = "https://api.thaistock2d.com/live";
const HISTORY_API_URL = "";

const API_KEY = "";
const POLL_INTERVAL_MS = 5000;
const STORAGE_KEY = "mm_2d_thaistock_records_v1";

const DREAMS = [
  { keyword: "မြွေ", meaning: "မြွေကိုက် / မြွေတွေ့ / မြွေလိမ်", numbers: ["18", "56", "81"] },
  { keyword: "ငါး", meaning: "ငါးဖမ်း / ငါးအုပ်တွေ့ / ငါးကြီး", numbers: ["12", "42", "72"] },
  { keyword: "ရေ", meaning: "ရေကူး / ရေကြီး / ရေကြည်", numbers: ["04", "24", "64"] },
  { keyword: "ခွေး", meaning: "ခွေးဟောင် / ခွေးကိုက် / ခွေးချစ်", numbers: ["28", "58", "88"] },
  { keyword: "ငွေ", meaning: "ငွေရ / ငွေကောက်ရ / ရွှေငွေ", numbers: ["36", "63", "96"] },
  { keyword: "အိမ်", meaning: "အိမ်သစ် / အိမ်ဆောက် / အိမ်ပြန်", numbers: ["14", "41", "74"] },
  { keyword: "သွားကျိုး", meaning: "သွားကျိုး / သွားနုတ် / သွားလှုပ်", numbers: ["09", "29", "49"] },
  { keyword: "လေယာဉ်", meaning: "လေယာဉ်စီး / ပျံတက် / လေယာဉ်ပျံ", numbers: ["37", "67", "97"] },
  { keyword: "မီး", meaning: "မီးလောင် / မီးတောက် / မီးခိုး", numbers: ["23", "53", "83"] },
  { keyword: "သေဆုံး", meaning: "လူသေတွေ့ / အသုဘ / နာရေး", numbers: ["00", "40", "80"] },
  { keyword: "ဆင်", meaning: "ဆင်တွေ့ / ဆင်စီး / ဆင်ဖြူ", numbers: ["19", "49", "79"] },
  { keyword: "ကျား", meaning: "ကျားတွေ့ / ကျားကိုက် / ကျားဖြူ", numbers: ["27", "57", "87"] },
  { keyword: "ကြောင်", meaning: "ကြောင်တွေ့ / ကြောင်ဖြူ / ကြောင်ညို", numbers: ["06", "36", "66"] },
  { keyword: "ငှက်", meaning: "ငှက်ပျံ / ငှက်မွေး / ငှက်ဖမ်း", numbers: ["15", "45", "75"] },
  { keyword: "ကြက်", meaning: "ကြက်တွန် / ကြက်ဥ / ကြက်ဖ", numbers: ["08", "38", "68"] },
  { keyword: "နွား", meaning: "နွားကျောင်း / နွားဖြူ / နွားရိုင်း", numbers: ["16", "46", "76"] },
  { keyword: "မြင်း", meaning: "မြင်းစီး / မြင်းပြေး / မြင်းဖြူ", numbers: ["22", "52", "82"] },
  { keyword: "မျောက်", meaning: "မျောက်တွေ့ / မျောက်ခုန် / မျောက်အုပ်", numbers: ["31", "61", "91"] },
  { keyword: "ဖား", meaning: "ဖားခုန် / ဖားအော် / ဖားပြုတ်", numbers: ["03", "33", "63"] },
  { keyword: "ပင့်ကူ", meaning: "ပင့်ကူအိမ် / ပင့်ကူကိုက် / ပင့်ကူနက်", numbers: ["11", "41", "71"] },
  { keyword: "ကား", meaning: "ကားမောင်း / ကားသစ် / ကားပျက်", numbers: ["25", "55", "85"] },
  { keyword: "ဆိုင်ကယ်", meaning: "ဆိုင်ကယ်စီး / ဆိုင်ကယ်မှောက်", numbers: ["21", "51", "81"] },
  { keyword: "လှေ", meaning: "လှေလှော် / လှေစီး / သင်္ဘော", numbers: ["13", "43", "73"] },
  { keyword: "သစ်ပင်", meaning: "သစ်ပင်ကြီး / သစ်ပင်တက် / သစ်ကိုင်း", numbers: ["07", "37", "67"] },
  { keyword: "ပန်း", meaning: "ပန်းခူး / ပန်းပွင့် / ပန်းကုံး", numbers: ["02", "32", "62"] },
  { keyword: "သစ်သီး", meaning: "သစ်သီးစား / မှည့်သောအသီး", numbers: ["17", "47", "77"] },
  { keyword: "ထမင်း", meaning: "ထမင်းစား / ထမင်းချက် / ပွဲတော်", numbers: ["10", "40", "70"] },
  { keyword: "ရွှေ", meaning: "ရွှေထည် / ရွှေဆွဲကြိုး / ရွှေတုံး", numbers: ["39", "69", "99"] },
  { keyword: "ဓား", meaning: "ဓားကိုင် / ဓားထိုး / ဓားသွား", numbers: ["20", "50", "80"] },
  { keyword: "လမ်း", meaning: "လမ်းလျှောက် / လမ်းခွဲ / လမ်းသစ်", numbers: ["05", "35", "65"] },
  { keyword: "တံတား", meaning: "တံတားဖြတ် / တံတားဆောက်", numbers: ["26", "56", "86"] },
  { keyword: "တောင်", meaning: "တောင်တက် / တောင်ထိပ် / တောင်တန်း", numbers: ["30", "60", "90"] },
  { keyword: "နေ / လ", meaning: "နေထွက် / လပြည့် / ကြယ်စုံ", numbers: ["01", "31", "91"] },
  { keyword: "မိုး", meaning: "မိုးရွာ / မိုးခြိမ်း / မိုးကြိုး", numbers: ["34", "64", "94"] },
  { keyword: "လေ", meaning: "လေတိုက် / လေပြင်း / လေပွေ", numbers: ["44", "74", "94"] },
  { keyword: "ကလေး", meaning: "ကလေးချီ / ကလေးငယ် / ကလေးကစား", numbers: ["19", "48", "78"] },
  { keyword: "ဘုန်းကြီး / ဘုရား", meaning: "ဘုရားဖူး / သံဃာဆွမ်းကပ်", numbers: ["08", "78", "89"] },
  { keyword: "ကျောင်း", meaning: "ကျောင်းသွား / စာသင်ခန်း", numbers: ["24", "54", "84"] },
  { keyword: "ဆေးရုံ / ဆရာဝန်", meaning: "ဆေးကု / ဆေးရုံတက်", numbers: ["33", "66", "93"] },
  { keyword: "ငိုခြင်း", meaning: "ငိုကြွေး / မျက်ရည်ကျ", numbers: ["17", "47", "87"] },
  { keyword: "ရယ်မောခြင်း", meaning: "ပျော်ရွှင် / ရယ်မော", numbers: ["12", "52", "92"] },
  { keyword: "ထွက်ပြေးခြင်း", meaning: "ပြေးလွှား / လွတ်မြောက်", numbers: ["29", "59", "89"] },
  { keyword: "ကျဆင်းခြင်း", meaning: "ပြုတ်ကျ / ချောက်ထဲကျ", numbers: ["06", "46", "86"] },
  { keyword: "ပျံသန်းခြင်း", meaning: "မိုးပေါ်ပျံ / လွင့်မျော", numbers: ["35", "65", "95"] },
  { keyword: "မင်္ဂလာဆောင်", meaning: "လက်ထပ် / မင်္ဂလာပွဲ", numbers: ["22", "68", "88"] },
  { keyword: "ခရီးသွားခြင်း", meaning: "ခရီးထွက် / ဝေးလံသောဒေသ", numbers: ["15", "51", "91"] },
  { keyword: "အဝတ်အစား", meaning: "အဝတ်သစ် / အဝတ်လဲ", numbers: ["16", "49", "79"] },
  { keyword: "ဖိနပ်", meaning: "ဖိနပ်စီး / ဖိနပ်ပျောက်", numbers: ["27", "57", "97"] },
  { keyword: "စာအုပ် / စာရွက်", meaning: "စာဖတ် / စာရေး", numbers: ["14", "44", "84"] },
  { keyword: "ဖုန်း / နာရီ", meaning: "နာရီကြည့် / ဖုန်းပြော", numbers: ["10", "12", "45"] }
];

// ==========================================
// 2. STATE & STORAGE (API DATA ONLY)
// ==========================================
function loadRecords() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecords(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function normalize2D(val) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (/^[0-9]{2}$/.test(s)) return s;
  if (/^[0-9]$/.test(s)) return `0${s}`;
  return null;
}

function upsertRecord(dateStr, sessionLabel, numVal) {
  const cleanNum = normalize2D(numVal);
  if (!dateStr || !sessionLabel || !cleanNum) return false;

  const idx = records.findIndex(r => r.date === dateStr && r.session === sessionLabel);
  if (idx >= 0) {
    if (records[idx].num !== cleanNum) {
      records[idx] = { ...records[idx], num: cleanNum };
      return true;
    }
    return false;
  }

  records.push({ date: dateStr, session: sessionLabel, num: cleanNum });
  return true;
}

let records = loadRecords();
let currentLiveState = {
  live: "--",
  date: new Date().toISOString().slice(0, 10),
  updatedAt: "--:--:--",
  res1201: "--",
  res1630: "--"
};

// Track collapsed state per week key (expanded by default)
const collapsedWeeks = {};

function buildHeaders() {
  const headers = { "Accept": "application/json" };
  if (API_KEY && API_KEY.trim()) {
    headers["Authorization"] = `Bearer ${API_KEY.trim()}`; headers["x-api-key"] = API_KEY.trim(); } return headers; }  // ========================================== // 3. AD BRIDGE HOOKS (LAUNCH INTERSTITIAL + BANNER) // ========================================== let hasShownLaunchInterstitial = false;  function showBannerAd() { if (window.AndroidAds && typeof window.AndroidAds.showBanner === "function") { window.AndroidAds.showBanner(); } }  function showLaunchInterstitialOnce() { if (hasShownLaunchInterstitial) return; hasShownLaunchInterstitial = true;  if (window.AndroidAds && typeof window.AndroidAds.showInterstitial === "function") { window.AndroidAds.showInterstitial(); return; } const modal = document.getElementById("interstitial-modal"); const msg = document.getElementById("interstitial-msg"); if (modal && msg) { msg.textContent = "App စတင်ဖွင့်လှစ်နေပါသည်။"; modal.classList.remove("hidden"); } }  const closeModalBtn = document.getElementById("close-modal-btn"); if (closeModalBtn) { closeModalBtn.addEventListener("click", () => { const modal = document.getElementById("interstitial-modal"); if (modal) modal.classList.add("hidden"); }); }  function hideRefreshButtonIfPresent() { const refreshBtn = document.getElementById("refresh-btn"); if (refreshBtn) { refreshBtn.style.display = "none"; } }  // ========================================== // 4. FETCH LIVE DATA & SAVE VALID RESULTS // ========================================== function pickFromListByTime(list, hourPrefix) { if (!Array.isArray(list)) return null; for (const row of list) { if (!row \vert{}\vert{} typeof row !== "object") continue; const t = String(row.time ?? row.updated_at ?? row.session ?? ""); if (t.includes(hourPrefix)) { const n = normalize2D(row.twod ?? row.result ?? row.value ?? row["2d"]); if (n) return n; } } return null; }  function extractLiveFields(payload) { const root = payload?.data && typeof payload.data === "object" && !Array.isArray(payload.data) ? payload.data : payload?.live && typeof payload.live === "object" && !Array.isArray(payload.live) ? payload.live : payload \vert{}\vert{} {};  const liveCandidate = root.live ?? root.twod ?? root.result ?? root.current ?? root.value ?? root["2d"] ?? null;  const listSource = Array.isArray(payload?.result) ? payload.result : Array.isArray(payload?.data) ? payload.data : Array.isArray(root.child) ? root.child : [];  const r1201Candidate = root.result_1201 ?? root.twod_1201 ?? root["12:01"] ?? root["12:00"] ?? root.morning ?? pickFromListByTime(listSource, "12:0") ?? null;  const r1630Candidate = root.result_1630 ?? root.twod_1630 ?? root["4:30"] ?? root["16:30"] ?? root.evening ?? pickFromListByTime(listSource, "16:3") ?? pickFromListByTime(listSource, "4:3") ?? null;  const dateRaw = String(root.date ?? root.updated_date ?? root.server_time ?? ""); const dateMatch = dateRaw.match(/\d{4}-\d{2}-\d{2}/); const dateStr = dateMatch ? dateMatch[0] : new Date().toISOString().slice(0, 10);  const timeRaw = String(root.updated_at ?? root.time ?? root.timestamp ?? ""); const timeMatch = timeRaw.match(/\d{2}:\d{2}:\d{2}/); const timeStr = timeMatch ? timeMatch[0] : (timeRaw \vert{}\vert{} new Date().toTimeString().slice(0, 8));  return { live: normalize2D(liveCandidate) \vert{}\vert{} "--", date: dateStr, updatedAt: timeStr \vert{}\vert{} "--:--:--", res1201: normalize2D(r1201Candidate) \vert{}\vert{} "--", res1630: normalize2D(r1630Candidate) \vert{}\vert{} "--" }; }  async function fetchLiveData() { const badge = document.getElementById("live-badge"); const subStatus = document.getElementById("sub-status");  try { badge.textContent = "SYNCING"; const res = await fetch(`${LIVE_API_URL}?t=${Date.now()}`, { headers: buildHeaders(), cache: "no-store" }); if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const parsed = extractLiveFields(data);

    currentLiveState = {
      ...currentLiveState,
      ...parsed
    };

    let recordsChanged = false;
    if (parsed.res1201 !== "--") {
      if (upsertRecord(parsed.date, "12:01 PM", parsed.res1201)) {
        recordsChanged = true;
      }
    }
    if (parsed.res1630 !== "--") {
      if (upsertRecord(parsed.date, "4:30 PM", parsed.res1630)) {
        recordsChanged = true;
      }
    }

    const r12 = records.find(r => r.date === currentLiveState.date && r.session === "12:01 PM");
    const r16 = records.find(r => r.date === currentLiveState.date && r.session === "4:30 PM");
    if (r12) currentLiveState.res1201 = r12.num;
    if (r16) currentLiveState.res1630 = r16.num;

    if (recordsChanged) {
      saveRecords(records);
    }

    badge.textContent = "LIVE";
    subStatus.textContent = `ThaiStock2D Connected (${currentLiveState.date})`; } catch (err) { badge.textContent = "OFFLINE"; subStatus.textContent = "ThaiStock2D သို့ ချိတ်ဆက်၍ မရပါ"; }  renderAll(); }  // ========================================== // 5. HOT & COLD 5 NUMBERS (BLANK UNTIL READY) // ========================================== function renderHotColdStats(allRecords) { const countPill = document.getElementById("record-count-pill"); const statsContainer = document.getElementById("stats-content"); if (countPill) { countPill.textContent = `${allRecords.length} မှတ်တမ်း`;
  }

  if (allRecords.length < MIN_RECORDS_FOR_STATS) {
    statsContainer.innerHTML = "";
    return;
  }

  const freq = {};
  for (let i = 0; i < 100; i++) {
    freq[String(i).padStart(2, "0")] = 0;
  }

  for (const r of allRecords) {
    const valid = normalize2D(r.num);
    if (valid && Object.prototype.hasOwnProperty.call(freq, valid)) {
      freq[valid] += 1;
    }
  }

  const entries = Object.entries(freq);
  const top5Hot = [...entries]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);

  const top5Cold = [...entries]
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);

  statsContainer.innerHTML = `
    <div class="stats-grid">
      <div class="stat-col">
        <h4 class
