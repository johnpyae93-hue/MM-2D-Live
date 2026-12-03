// ==========================================
// 1. CONFIGURATION
// ==========================================
// မှတ်တမ်း ဘယ်နှစ်ခု ပြည့်မှ အထွက်များ/နည်း တွက်ပြမလဲ
const MIN_RECORDS_FOR_STATS = 10;

// SetLive API Endpoints
const LIVE_API_URL = "https://setlive.myanmarnode.com/api/v1/twod-result-live";
const HISTORY_API_URL = "https://setlive.myanmarnode.com/api/v1/twod-results";

// API Key ရှိလျှင် ဒီနေရာတွင် ထည့်ပါ (မရှိလျှင် "" ထားပါ)
const API_KEY = "";

// Poll interval (ms) - ဥပမာ 10000 = 10s (Free plan rate limit ကို ချိန်ညှိနိုင်ရန်)
const POLL_INTERVAL_MS = 10000;

const STORAGE_KEY = "mm_2d_setlive_records_v1";

// အိပ်မက် အတိတ်ကောက် ဒေတာ
const DREAMS = [
  { keyword: "မြွေ", meaning: "မြွေကိုက် / မြွေတွေ့", numbers: ["18", "56", "81"] },
  { keyword: "ငါး", meaning: "ငါးဖမ်း / ငါးအုပ်တွေ့", numbers: ["12", "42", "72"] },
  { keyword: "ရေ", meaning: "ရေကူး / ရေကြီး / ရေကြည်", numbers: ["04", "24", "64"] },
  { keyword: "ခွေး", meaning: "ခွေးဟောင် / ခွေးကိုက် / ခွေးချစ်", numbers: ["28", "58", "88"] },
  { keyword: "ငွေ", meaning: "ငွေရ / ငွေကောက်ရ", numbers: ["36", "63", "96"] },
  { keyword: "အိမ်", meaning: "အိမ်သစ် / အိမ်ဆောက်", numbers: ["14", "41", "74"] },
  { keyword: "သွားကျိုး", meaning: "သွားကျိုး / သွားနုတ်", numbers: ["09", "29", "49"] },
  { keyword: "လေယာဉ်", meaning: "လေယာဉ်စီး / ပျံတက်", numbers: ["37", "67", "97"] },
  { keyword: "မီး", meaning: "မီးလောင် / မီးတောက်", numbers: ["23", "53", "83"] },
  { keyword: "သေဆုံး", meaning: "လူသေတွေ့ / အသုဘ", numbers: ["00", "40", "80"] }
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

function normalizeSession(val) {
  const s = String(val || "").toLowerCase();
  if (s.includes("12") || s.includes("noon") || s.includes("am")) return "12:01 PM";
  if (s.includes("4:30") || s.includes("16:30") || s.includes("evening") || s.includes("pm")) {
    return "4:30 PM";
  }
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

function buildHeaders() {
  const headers = { "Accept": "application/json" };
  if (API_KEY && API_KEY.trim()) {
    headers["Authorization"] = `Bearer ${API_KEY.trim()}`;
    headers["x-api-key"] = API_KEY.trim();
  }
  return headers;
}

// ==========================================
// 3. AD BRIDGE HOOKS
// ==========================================
function showBannerAd() {
  if (window.AndroidAds && typeof window.AndroidAds.showBanner === "function") {
    window.AndroidAds.showBanner();
  }
}

function showInterstitialAd(reasonText = "အပ်ဒိတ်လုပ်နေပါသည်။") {
  if (window.AndroidAds && typeof window.AndroidAds.showInterstitial === "function") {
    window.AndroidAds.showInterstitial();
    return;
  }
  const modal = document.getElementById("interstitial-modal");
  const msg = document.getElementById("interstitial-msg");
  msg.textContent = reasonText;
  modal.classList.remove("hidden");
}

document.getElementById("close-modal-btn").addEventListener("click", () => {
  document.getElementById("interstitial-modal").classList.add("hidden");
});

// ==========================================
// 4. FETCH LIVE & HISTORY FROM SETLIVE API
// ==========================================
function extractLiveFields(payload) {
  const root = payload?.data && typeof payload.data === "object" && !Array.isArray(payload.data)
    ? payload.data
    : payload || {};

  const liveCandidate =
    root.live ?? root.twod ?? root.result ?? root.current ?? root.value ?? null;

  const r1201Candidate =
    root.result_1201 ?? root.twod_1201 ?? root["12:01"] ?? root["12:00"] ?? root.morning ?? null;

  const r1630Candidate =
    root.result_1630 ?? root.twod_1630 ?? root["4:30"] ?? root["16:30"] ?? root.evening ?? null;

  const dateCandidate =
    root.date ?? root.updated_date ?? new Date().toISOString().slice(0, 10);

  const timeCandidate =
    root.updated_at ?? root.time ?? root.timestamp ?? new Date().toTimeString().slice(0, 8);

  return {
    live: normalize2D(liveCandidate) || "--",
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(dateCandidate))
      ? String(dateCandidate)
      : new Date().toISOString().slice(0, 10),
    updatedAt: String(timeCandidate),
    res1201: normalize2D(r1201Candidate) || "--",
    res1630: normalize2D(r1630Candidate) || "--"
  };
}

function ingestHistoryArray(payload) {
  const arr = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.results)
        ? payload.results
        : Array.isArray(payload?.history)
          ? payload.history
          : [];

  let changed = false;

  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const itemDate = /^\d{4}-\d{2}-\d{2}$/.test(String(item.date || ""))
      ? String(item.date)
      : null;
    if (!itemDate) continue;

    // Item ထဲမှာ session + result ပုံစံဖြစ်လျှင်
    const sess = normalizeSession(item.session ?? item.time ?? item.round);
    const singleNum = normalize2D(item.twod ?? item.result ?? item.num ?? item.value);
    if (sess && singleNum) {
      if (upsertRecord(itemDate, sess, singleNum)) changed = true;
    }

    // Item တစ်ခုတည်းမှာ 12:01 နဲ့ 4:30 နှစ်ခုလုံး ပါလျှင်
    const n1201 = normalize2D(item.result_1201 ?? item.twod_1201 ?? item["12:01"] ?? item["12:00"]);
    const n1630 = normalize2D(item.result_1630 ?? item.twod_1630 ?? item["4:30"] ?? item["16:30"]);
    if (n1201 && upsertRecord(itemDate, "12:01 PM", n1201)) changed = true;
    if (n1630 && upsertRecord(itemDate, "4:30 PM", n1630)) changed = true;
  }

  return changed;
}

async function fetchSetLiveData() {
  const badge = document.getElementById("live-badge");
  const subStatus = document.getElementById("sub-status");

  try {
    badge.textContent = "SYNCING";
    const headers = buildHeaders();

    const [liveRes, histRes] = await Promise.allSettled([
      fetch(`${LIVE_API_URL}?t=${Date.now()}`, { headers }),
      fetch(`${HISTORY_API_URL}?t=${Date.now()}`, { headers })
    ]);

    let anySuccess = false;
    let recordsChanged = false;

    if (liveRes.status === "fulfilled" && liveRes.value.ok) {
      const liveJson = await liveRes.value.json();
      const parsedLive = extractLiveFields(liveJson);
      currentLiveState = {
        ...currentLiveState,
        ...parsedLive
      };
      anySuccess = true;

      if (parsedLive.res1201 !== "--") {
        if (upsertRecord(parsedLive.date, "12:01 PM", parsedLive.res1201)) {
          recordsChanged = true;
        }
      }
      if (parsedLive.res1630 !== "--") {
        if (upsertRecord(parsedLive.date, "4:30 PM", parsedLive.res1630)) {
          recordsChanged = true;
        }
      }
    }

    if (histRes.status === "fulfilled" && histRes.value.ok) {
      const histJson = await histRes.value.json();
      if (ingestHistoryArray(histJson)) {
        recordsChanged = true;
      }
      anySuccess = true;
    }

    // လက်ရှိနေ့အတွက် 12:01 / 4:30 မှတ်တမ်းထဲ ရှိပြီးသားဆိုရင် Live card မှာ ပြန်ပြပေးခြင်း
    const r12 = records.find(r => r.date === currentLiveState.date && r.session === "12:01 PM");
    const r16 = records.find(r => r.date === currentLiveState.date && r.session === "4:30 PM");
    if (r12) currentLiveState.res1201 = r12.num;
    if (r16) currentLiveState.res1630 = r16.num;

    if (recordsChanged) {
      saveRecords(records);
    }

    if (anySuccess) {
      badge.textContent = "LIVE";
      subStatus.textContent = `SetLive Connected (${currentLiveState.date})`;
    } else {
      badge.textContent = "AUTH/ERR";
      subStatus.textContent = "API Key သို့မဟုတ် Network ကို စစ်ဆေးပါ";
    }
  } catch (err) {
    badge.textContent = "OFFLINE";
    subStatus.textContent = "SetLive API သို့ ချိတ်ဆက်၍ မရပါ";
  }

  renderAll();
}

// ==========================================
// 5. HOT & COLD 5 NUMBERS (FROM SAVED RECORDS)
// ==========================================
function renderHotColdStats(allRecords) {
  const countPill = document.getElementById("record-count-pill");
  const statsContainer = document.getElementById("stats-content");
  countPill.textContent = `${allRecords.length} မှတ်တမ်း`;

  if (allRecords.length < MIN_RECORDS_FOR_STATS) {
    const remaining = MIN_RECORDS_FOR_STATS - allRecords.length;
    statsContainer.innerHTML = `
      <div class="notice-box">
        မှတ်တမ်းများလာမှသာ အထွက်များ/နည်း ၅ ခုကို တွက်ချက်ပြသပေးပါမည်။<br/>
        လက်ရှိ မှတ်တမ်း <strong>${allRecords.length}</strong> ခုသာ ရှိသေးပြီး <strong>${remaining}</strong> ခု ထပ်လိုပါသည်။
      </div>
    `;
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
        <h4 class="hot-title">အထွက်များဆုံး ၅ ခု</h4>
        <div class="num-chip-list">
          ${top5Hot.map(([n, c]) => `
            <div class="num-chip">
              <strong>${n}</strong>
              <span>${c} ကြိမ်</span>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="stat-col">
        <h4 class="cold-title">အထွက်အနည်းဆုံး ၅ ခု</h4>
        <div class="num-chip-list">
          ${top5Cold.map(([n, c]) => `
            <div class="num-chip">
              <strong>${n}</strong>
              <span>${c} ကြိမ်</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// 6. UI RENDERERS
// ==========================================
function updateLiveCard() {
  document.getElementById("live-number").textContent = currentLiveState.live;
  document.getElementById("res-1201").textContent = currentLiveState.res1201;
  document.getElementById("res-1630").textContent = currentLiveState.res1630;
  document.getElementById("updated-time").textContent =
    `နောက်ဆုံးရချိန်: ${currentLiveState.date} ${currentLiveState.updatedAt}`;
}

function populateYearFilter() {
  const yearSelect = document.getElementById("filter-year");
  const years = new Set(records.map(r => r.date.slice(0, 4)));
  years.add(new Date().toISOString().slice(0, 4));
  const sortedYears = [...years].sort((a, b) => b.localeCompare(a));

  yearSelect.innerHTML = `<option value="ALL">နှစ်အားလုံး</option>` +
    sortedYears.map(y => `<option value="${y}">${y}</option>`).join("");
}

function renderHistory() {
  const yearVal = document.getElementById("filter-year").value;
  const monthVal = document.getElementById("filter-month").value;
  const dateVal = document.getElementById("filter-date").value;
  const listEl = document.getElementById("history-list");

  const filtered = records.filter(r => {
    const [y, m] = r.date.split("-");
    if (yearVal !== "ALL" && y !== yearVal) return false;
    if (monthVal !== "ALL" && m !== monthVal) return false;
    if (dateVal && r.date !== dateVal) return false;
    return true;
  }).sort((a, b) => {
    const keyA = `${a.date} ${a.session === "4:30 PM" ? "16:30" : "12:01"}`;
    const keyB = `${b.date} ${b.session === "4:30 PM" ? "16:30" : "12:01"}`;
    return keyB.localeCompare(keyA);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="subtext">API မှ မှတ်တမ်းတင်ထားသော ဂဏန်း မရှိသေးပါ။</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(r => `
    <div class="history-item">
      <div>
        <div><strong>${r.date}</strong> · <span class="subtext">${r.session}</span></div>
      </div>
      <div class="dream-nums">${r.num}</div>
    </div>
  `).join("");
}

function renderDreams(query = "") {
  const q = query.trim().toLowerCase();
  const listEl = document.getElementById("dream-results");
  const matches = DREAMS.filter(d =>
    !q ||
    d.keyword.toLowerCase().includes(q) ||
    d.meaning.toLowerCase().includes(q) ||
    d.numbers.some(n => n.includes(q))
  );

  listEl.innerHTML = matches.map(d => `
    <div class="dream-item">
      <div>
        <div><strong>${d.keyword}</strong></div>
        <div class="subtext">${d.meaning}</div>
      </div>
      <div class="dream-nums">${d.numbers.join(" / ")}</div>
    </div>
  `).join("");
}

function renderAll() {
  populateYearFilter();
  updateLiveCard();
  renderHotColdStats(records);
  renderHistory();
}

// ==========================================
// 7. EVENTS & INIT
// ==========================================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("refresh-btn").addEventListener("click", async () => {
  await fetchSetLiveData();
  showInterstitialAd("SetLive API မှ အချက်အလက်များကို အပ်ဒိတ်လုပ်ပြီးပါပြီ။");
});

document.getElementById("filter-year").addEventListener("change", renderHistory);
document.getElementById("filter-month").addEventListener("change", renderHistory);
document.getElementById("filter-date").addEventListener("change", renderHistory);

document.getElementById("clear-filter-btn").addEventListener("click", () => {
  document.getElementById("filter-year").value = "ALL";
  document.getElementById("filter-month").value = "ALL";
  document.getElementById("filter-date").value = "";
  renderHistory();
});

const manualForm = document.getElementById("add-record-form");
if (manualForm) {
  manualForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("API မှ ရလာသော ဂဏန်းများကိုသာ မှတ်တမ်းတင်နိုင်ပါသည်။");
  });
}

document.getElementById("dream-search").addEventListener("input", (e) => {
  renderDreams(e.target.value);
});

// Initial load
renderDreams();
fetchSetLiveData();
setInterval(fetchSetLiveData, POLL_INTERVAL_MS);
showBannerAd();
