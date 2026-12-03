// ==========================================
// 1. CONFIGURATION
// ==========================================
// မှတ်တမ်း ဘယ်နှစ်ခု ပြည့်မှ အထွက်များ/နည်း တွက်ပြမလဲ (လိုသလို ပြောင်းပါ)
const MIN_RECORDS_FOR_STATS = 10;

// Live API URL ရှိရင် ထည့်ပါ (မရှိရင် localStorage ထဲက မှတ်တမ်းနဲ့ အလုပ်လုပ်မယ်)
const LIVE_API_URL = ""; // ဥပမာ "https://your-worker.workers.dev/2d"

const STORAGE_KEY = "mm_2d_records_v1";

// အိပ်မက် အတိတ်ကောက် ဒေတာ (လိုသလို ထပ်ထည့်နိုင်သည်)
const DREAMS = [
  { keyword: "မြွေ", meaning: "မြွေကိုက် / မြွေတွေ့", numbers: ["18", "56", "81"] },
  { keyword: "ငါး", meaning: "ငါးဖမ်း / ငါးအုပ်တွေ့", numbers: ["12", "42", "72"] },
  { keyword: "ရေ", meaning: "ရေကူး / ရေကြီး / ရေကြည်", numbers: ["04", "24", "64"] },
  { keyword: "ခွေး", meaning: "ခွေးเห่า / ခွေးကိုက် / ခွေးချစ်", numbers: ["28", "58", "88"] },
  { keyword: "ငွေ", meaning: "ငွေရ / ငွေကောက်ရ", numbers: ["36", "63", "96"] },
  { keyword: "အိမ်", meaning: "အိမ်သစ် / အိမ်ဆောက်", numbers: ["14", "41", "74"] },
  { keyword: "သွားကျိုး", meaning: "သွားကျိုး / သွားနုတ်", numbers: ["09", "29", "49"] },
  { keyword: "လေယာဉ်", meaning: "လေယာဉ်စီး / ပျံတက်", numbers: ["37", "67", "97"] },
  { keyword: "မီး", meaning: "မီးလောင် / မီးတောက်", numbers: ["23", "53", "83"] },
  { keyword: "သေဆုံး", meaning: "လူသေတွေ့ / အသုဘ", numbers: ["00", "40", "80"] }
];

// စမ်းသပ်ရန် အစောပိုင်း မှတ်တမ်းများ (မှတ်တမ်း ၁၀ ခုကျော်အောင် ထည့်ထားသည်)
const DEFAULT_RECORDS = [
  { date: "2026-11-18", session: "12:01 PM", num: "24" },
  { date: "2026-11-18", session: "4:30 PM", num: "79" },
  { date: "2026-11-19", session: "12:01 PM", num: "24" },
  { date: "2026-11-19", session: "4:30 PM", num: "15" },
  { date: "2026-11-20", session: "12:01 PM", num: "24" },
  { date: "2026-11-24", session: "4:30 PM", num: "68" },
  { date: "2026-11-25", session: "12:01 PM", num: "91" },
  { date: "2026-11-25", session: "4:30 PM", num: "24" },
  { date: "2026-12-01", session: "12:01 PM", num: "52" },
  { date: "2026-12-01", session: "4:30 PM", num: "24" },
  { date: "2026-12-02", session: "12:01 PM", num: "38" },
  { date: "2026-12-03", session: "12:01 PM", num: "85" }
];

// ==========================================
// 2. STATE & STORAGE
// ==========================================
function loadRecords() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_RECORDS));
    return [...DEFAULT_RECORDS];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_RECORDS];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

let records = loadRecords();

// ==========================================
// 3. AD BRIDGE HOOKS (Start.io / Native Android)
// ==========================================
// Android Native (Capacitor MainActivity) ဘက်မှ window.AndroidAds interface ချိတ်ထားလျှင် ခေါ်မည်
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
// 4. HOT & COLD 5 NUMBERS (FROM RECORD HISTORY)
// ==========================================
function renderHotColdStats(allRecords) {
  const countPill = document.getElementById("record-count-pill");
  const statsContainer = document.getElementById("stats-content");
  countPill.textContent = `${allRecords.length} မှတ်တမ်း`;

  // မှတ်တမ်း အရေအတွက် မပြည့်သေးလျှင် တွက်မပြသေးပါ
  if (allRecords.length < MIN_RECORDS_FOR_STATS) {
    const remaining = MIN_RECORDS_FOR_STATS - allRecords.length;
    statsContainer.innerHTML = `
      <div class="notice-box">
        မှတ်တမ်းများလာမှသာ အထွက်များ/နည်း ၅ ခုကို တွက်ချက်ပြသပေးပါမည်။<br/>
        လက်ရှိ ${allRecords.length} ခုသာ ရှိသေးပြီး <strong>${remaining}</strong> ခု ထပ်လိုပါသည်။
      </div>
    `;
    return;
  }

  // 00 - 99 အားလုံးကို 0 မှ စတင် ရေတွက်ခြင်း
  const freq = {};
  for (let i = 0; i < 100; i++) {
    const key = String(i).padStart(2, "0");
    freq[key] = 0;
  }

  for (const r of allRecords) {
    const numKey = String(r.num || "").padStart(2, "0");
    if (Object.prototype.hasOwnProperty.call(freq, numKey)) {
      freq[numKey] += 1;
    }
  }

  const entries = Object.entries(freq); // [ ["24", 5], ... ]

  // အထွက်များဆုံး ၅ ခု (frequency များရာမှ နည်းရာသို့)
  const top5Hot = [...entries]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5);

  // အထွက်အနည်းဆုံး ၅ ခု (frequency နည်းရာမှ များရာသို့)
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
// 5. LIVE DISPLAY & HISTORY FILTERING
// ==========================================
function updateLiveCard() {
  const sorted = [...records].sort((a, b) => {
    const keyA = `${a.date} ${a.session === "4:30 PM" ? "16:30" : "12:01"}`;
    const keyB = `${b.date} ${b.session === "4:30 PM" ? "16:30" : "12:01"}`;
    return keyB.localeCompare(keyA);
  });

  const latest = sorted[0];
  const latestDate = latest ? latest.date : "";
  const r1201 = sorted.find(x => x.date === latestDate && x.session === "12:01 PM");
  const r1630 = sorted.find(x => x.date === latestDate && x.session === "4:30 PM");

  document.getElementById("live-number").textContent = latest ? latest.num : "--";
  document.getElementById("res-1201").textContent = r1201 ? r1201.num : "--";
  document.getElementById("res-1630").textContent = r1630 ? r1630.num : "--";
  document.getElementById("updated-time").textContent =
    latest ? `နောက်ဆုံးရချိန်: ${latest.date} (${latest.session})` : "နောက်ဆုံးရချိန်: --";
  document.getElementById("sub-status").textContent =
    LIVE_API_URL ? "Live API Mode" : "Local History Mode";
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
  }).sort((a, b) => b.date.localeCompare(a.date));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="subtext">ကိုက်ညီသော မှတ်တမ်း မရှိပါ။</div>`;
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

// ==========================================
// 6. DREAM LOOKUP
// ==========================================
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
  if (LIVE_API_URL) {
    try {
      const res = await fetch(`${LIVE_API_URL}?t=${Date.now()}`);
      if (res.ok) {
        const apiData = await res.json();
        if (Array.isArray(apiData.records)) {
          records = apiData.records;
          saveRecords(records);
        }
      }
    } catch (_) {
      // ignore offline error
    }
  }
  updateLiveCard();
  renderHotColdStats(records);
  renderHistory();
  showInterstitialAd("2D မှတ်တမ်းနှင့် တွက်ချက်မှုများကို အပ်ဒိတ်လုပ်ပြီးပါပြီ။");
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

document.getElementById("add-record-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("rec-date").value;
  const session = document.getElementById("rec-session").value;
  const num = document.getElementById("rec-num").value.trim();

  if (!/^[0-9]{2}$/.test(num)) return;

  records.push({ date, session, num });
  saveRecords(records);

  populateYearFilter();
  updateLiveCard();
  renderHotColdStats(records);
  renderHistory();
  document.getElementById("rec-num").value = "";
});

document.getElementById("dream-search").addEventListener("input", (e) => {
  renderDreams(e.target.value);
});

// Initial load
document.getElementById("rec-date").value = new Date().toISOString().slice(0, 10);
populateYearFilter();
updateLiveCard();
renderHotColdStats(records);
renderHistory();
renderDreams();
showBannerAd();
