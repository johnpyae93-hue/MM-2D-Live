// ==========================================
// 1. CONFIGURATION
// ==========================================
const MIN_RECORDS_FOR_STATS = 10;
const LIVE_API_URL = "https://api.thaistock2d.com/live";
const POLL_INTERVAL_MS = 5000;
const STORAGE_KEY = "mm_2d_thaistock_live_only_v1";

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
// 2. HELPERS & STORAGE
// ==========================================
function normalize2D(val) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (s === "" || s === "--" || s === "-" || s === "null" || s === "undefined") return null;
  if (/^[0-9]{2}$/.test(s)) return s;
  if (/^[0-9]$/.test(s)) return `0${s}`;
  return null;
}

function isValidDateStr(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ""))) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function isWeekendDate(dateStr) {
  if (!isValidDateStr(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return day === 0 || day === 6;
}

function getMyanmarNowParts() {
  const now = new Date();
  const mmTime = new Date(now.getTime() + 6.5 * 60 * 60 * 1000);
  const y = mmTime.getUTCFullYear();
  const m = String(mmTime.getUTCMonth() + 1).padStart(2, "0");
  const d = String(mmTime.getUTCDate()).padStart(2, "0");
  const hh = mmTime.getUTCHours();
  const min = mmTime.getUTCMinutes();
  const ss = String(mmTime.getUTCSeconds()).padStart(2, "0");
  return {
    dateStr: `${y}-${m}-${d}`,
    timeStr: `${String(hh).padStart(2, "0")}:${String(min).padStart(2, "0")}:${ss}`,
    minutesOfDay: hh * 60 + min
  };
}

function sanitizeRecordList(list) {
  if (!Array.isArray(list)) return [];
  const nowParts = getMyanmarNowParts();
  return list.filter(r => {
    if (!r || !isValidDateStr(r.date)) return false;
    if (isWeekendDate(r.date)) return false;
    if (r.date > nowParts.dateStr) return false;
    if (r.session !== "12:01 PM" && r.session !== "4:30 PM") return false;
    if (normalize2D(r.num) === null) return false;
    return true;
  });
}

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return sanitizeRecordList(parsed);
  } catch {
    return [];
  }
}

function saveRecords(list) {
  try {
    const cleaned = sanitizeRecordList(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  } catch {}
}

let records = loadRecords();
saveRecords(records);

const collapsedWeeks = {};
const initNow = getMyanmarNowParts();
let currentLiveState = {
  live: "--",
  date: initNow.dateStr,
  updatedAt: "--:--:--",
  res1201: "--",
  res1630: "--"
};

function canRecordNow(dateStr, sessionLabel, nowParts) {
  if (!isValidDateStr(dateStr) || isWeekendDate(dateStr)) return false;
  if (dateStr > nowParts.dateStr) return false;
  if (dateStr === nowParts.dateStr) {
    if (sessionLabel === "12:01 PM" && nowParts.minutesOfDay < 12 * 60 + 1) return false;
    if (sessionLabel === "4:30 PM" && nowParts.minutesOfDay < 16 * 60 + 30) return false;
  }
  return true;
}

function upsertRecord(dateStr, sessionLabel, numVal) {
  const cleanNum = normalize2D(numVal);
  if (!isValidDateStr(dateStr) || isWeekendDate(dateStr) || !sessionLabel || !cleanNum) {
    return false;
  }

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

// ==========================================
// 3. TABS
// ==========================================
let pendingDreamTabOpen = false;
let dreamFallbackTimer = null;

function activateTabDirectly(tabName) {
  if (!tabName) return;
  if (dreamFallbackTimer) {
    clearTimeout(dreamFallbackTimer);
    dreamFallbackTimer = null;
  }
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  if (tabName === "dreams") {
    const dreamInput = document.getElementById("dream-search");
    renderDreams(dreamInput ? dreamInput.value : "");
  }
}

window.onDreamAdFinished = function () {
  if (pendingDreamTabOpen) {
    pendingDreamTabOpen = false;
    activateTabDirectly("dreams");
  }
};

function initTabs() {
  document.addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    const tabName = btn.dataset.tab;
    if (!tabName) return;

    if (tabName === "dreams") {
      try {
        if (window.AndroidAds && typeof window.AndroidAds.openDreamWithAd === "function") {
          pendingDreamTabOpen = true;
          if (dreamFallbackTimer) clearTimeout(dreamFallbackTimer);
          dreamFallbackTimer = setTimeout(() => {
            if (pendingDreamTabOpen) {
              pendingDreamTabOpen = false;
              activateTabDirectly("dreams");
            }
          }, 4000);
          window.AndroidAds.openDreamWithAd();
          return;
        }
      } catch {}
    }

    activateTabDirectly(tabName);
  });
}

// ==========================================
// 4. ADS (LAUNCH INTERSTITIAL ONCE + BANNER)
// ==========================================
let shownLaunchAd = false;

function initAds() {
  try {
    if (window.AndroidAds && typeof window.AndroidAds.showBanner === "function") {
      window.AndroidAds.showBanner();
    }
  } catch {}

  if (!shownLaunchAd) {
    shownLaunchAd = true;
    try {
      if (window.AndroidAds && typeof window.AndroidAds.showInterstitial === "function") {
        window.AndroidAds.showInterstitial();
      } else {
        const modal = document.getElementById("interstitial-modal");
        if (modal) modal.classList.remove("hidden");
      }
    } catch {}
  }

  const closeBtn = document.getElementById("close-modal-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      const modal = document.getElementById("interstitial-modal");
      if (modal) modal.classList.add("hidden");
    });
  }
}

// ==========================================
// 5. LIVE DATA PARSER & FETCHER
// ==========================================
function pickExactSession(arr, targets) {
  if (!Array.isArray(arr)) return null;
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const label = String(item.time ?? item.updated_at ?? item.session ?? item.open_time ?? "").trim();
    if (targets.some(t => label === t || label.startsWith(t))) {
      const n = normalize2D(item.twod ?? item.result ?? item.value ?? item["2d"]);
      if (n) return n;
    }
  }
  return null;
}

function extractLiveFields(payload, nowParts) {
  const obj =
    payload?.live && typeof payload.live === "object" && !Array.isArray(payload.live)
      ? payload.live
      : payload?.data && typeof payload.data === "object" && !Array.isArray(payload.data)
        ? payload.data
        : payload && typeof payload === "object"
          ? payload
          : {};

  const liveNum = normalize2D(
    obj.twod ?? obj.live ?? obj.result ?? obj.current ?? obj.value ?? obj["2d"] ?? payload?.live
  );

  const list = Array.isArray(payload?.result)
    ? payload.result
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(obj.child)
        ? obj.child
        : [];

  const n1201 = normalize2D(
    obj.result_1201 ??
      obj.twod_1201 ??
      pickExactSession(list, ["12:01", "12:00"])
  );

  const n1630 = normalize2D(
    obj.result_1630 ??
      obj.twod_1630 ??
      pickExactSession(list, ["16:30", "4:30"])
  );

  const dateSource = String(obj.date ?? obj.updated_date ?? obj.server_time ?? payload?.server_time ?? "");
  const dateMatch = dateSource.match(/\d{4}-\d{2}-\d{2}/);
  const dateStr = dateMatch && isValidDateStr(dateMatch[0]) ? dateMatch[0] : null;

  const timeSource = String(obj.time ?? obj.updated_at ?? obj.timestamp ?? payload?.server_time ?? "");
  const timeMatch = timeSource.match(/\d{2}:\d{2}:\d{2}/);
  const timeStr = timeMatch ? timeMatch[0] : (timeSource.trim() || "--:--:--");

  return {
    live: liveNum || "--",
    date: dateStr,
    updatedAt: timeStr || "--:--:--",
    res1201: n1201 || null,
    res1630: n1630 || null,
    nowParts
  };
}

async function fetchLiveData() {
  const badge = document.getElementById("live-badge");
  const subStatus = document.getElementById("sub-status");
  const nowParts = getMyanmarNowParts();

  try {
    if (badge) badge.textContent = "SYNCING";
    const resp = await fetch(`${LIVE_API_URL}?_=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const json = await resp.json();
    const parsed = extractLiveFields(json, nowParts);

    const validDate = parsed.date && !isWeekendDate(parsed.date) && parsed.date <= nowParts.dateStr;
    const hasLiveOrSession = Boolean(
      validDate && (parsed.live !== "--" || parsed.res1201 || parsed.res1630)
    );

    const allow1201 = validDate && parsed.res1201 && canRecordNow(parsed.date, "12:01 PM", nowParts);
    const allow1630 = validDate && parsed.res1630 && canRecordNow(parsed.date, "4:30 PM", nowParts);

    currentLiveState = {
      ...currentLiveState,
      live: validDate ? parsed.live : "--",
      date: parsed.date || currentLiveState.date,
      updatedAt: validDate ? parsed.updatedAt : "--:--:--",
      res1201: allow1201 ? parsed.res1201 : "--",
      res1630: allow1630 ? parsed.res1630 : "--"
    };

    if (hasLiveOrSession) {
      let changed = false;
      if (allow1201 && upsertRecord(parsed.date, "12:01 PM", parsed.res1201)) {
        changed = true;
      }
      if (allow1630 && upsertRecord(parsed.date, "4:30 PM", parsed.res1630)) {
        changed = true;
      }

      const r12 = records.find(r => r.date === parsed.date && r.session === "12:01 PM");
      const r16 = records.find(r => r.date === parsed.date && r.session === "4:30 PM");
      currentLiveState.res1201 = r12 ? r12.num : (allow1201 ? parsed.res1201 : "--");
      currentLiveState.res1630 = r16 ? r16.num : (allow1630 ? parsed.res1630 : "--");

      if (changed) saveRecords(records);

      if (badge) badge.textContent = "LIVE";
      if (subStatus) subStatus.textContent = `ThaiStock2D Connected (${parsed.date})`;
    } else {
      currentLiveState.res1201 = "--";
      currentLiveState.res1630 = "--";
      if (badge) badge.textContent = "CLOSED";
      if (subStatus) {
        subStatus.textContent = parsed.date
          ? `ထီပိတ်ရက် / Result မရှိပါ (${parsed.date})`
          : "Live result မရှိပါ";
      }
    }
  } catch {
    if (badge) badge.textContent = "OFFLINE";
    if (subStatus) subStatus.textContent = "Live data ချိတ်ဆက်မှု မရပါ";
  }

  renderUI();
}

// ==========================================
// 6. STATS, WEEKLY HISTORY & DREAMS
// ==========================================
function renderStats() {
  const pill = document.getElementById("record-count-pill");
  const container = document.getElementById("stats-content");
  if (pill) pill.textContent = `${records.length} မှတ်တမ်း`;
  if (!container) return;

  if (records.length < MIN_RECORDS_FOR_STATS) {
    container.innerHTML = "";
    return;
  }

  const freq = {};
  for (let i = 0; i < 100; i++) freq[String(i).padStart(2, "0")] = 0;
  for (const r of records) {
    const n = normalize2D(r.num);
    if (n && Object.prototype.hasOwnProperty.call(freq, n)) freq[n] += 1;
  }

  const entries = Object.entries(freq);
  const hot5 = [...entries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
  const cold5 = [...entries].sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0])).slice(0, 5);

  container.innerHTML = `
    <div class="stats-grid">
      <div class="stat-col">
        <h4 class="hot-title">အထွက်များဆုံး ၅ ခု</h4>
        <div class="num-chip-list">
          ${hot5.map(([n, c]) => `<div class="num-chip"><strong>${n}</strong><span>${c} ကြိမ်</span></div>`).join("")}
        </div>
      </div>
      <div class="stat-col">
        <h4 class="cold-title">အထွက်အနည်းဆုံး ၅ ခု</h4>
        <div class="num-chip-list">
          ${cold5.map(([n, c]) => `<div class="num-chip"><strong>${n}</strong><span>${c} ကြိမ်</span></div>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function getWeekBucket(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
  const day = dt.getUTCDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const mon = new Date(dt);
  mon.setUTCDate(dt.getUTCDate() + diffToMon);
  const sun = new Date(mon);
  sun.setUTCDate(mon.getUTCDate() + 6);
  const fmt = x => x.toISOString().slice(0, 10);
  return { key: fmt(mon), label: `${fmt(mon)} ~ ${fmt(sun)}` };
}

function renderHistory() {
  const listEl = document.getElementById("history-list");
  if (!listEl) return;

  const yVal = document.getElementById("filter-year")?.value || "ALL";
  const mVal = document.getElementById("filter-month")?.value || "ALL";
  const dVal = document.getElementById("filter-date")?.value || "";

  const filtered = sanitizeRecordList(records).filter(r => {
    const [ry, rm] = r.date.split("-");
    if (yVal !== "ALL" && ry !== yVal) return false;
    if (mVal !== "ALL" && rm !== mVal) return false;
    if (dVal && r.date !== dVal) return false;
    return true;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="subtext">Live မှတ်တမ်း မရှိသေးပါ။</div>`;
    return;
  }

  const byDate = new Map();
  for (const r of filtered) {
    if (!byDate.has(r.date)) {
      byDate.set(r.date, { date: r.date, d1201: "--", d1630: "--" });
    }
    const entry = byDate.get(r.date);
    if (r.session === "12:01 PM") entry.d1201 = r.num;
    if (r.session === "4:30 PM") entry.d1630 = r.num;
  }

  const sortedDays = [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
  const weekMap = new Map();

  for (const day of sortedDays) {
    const wk = getWeekBucket(day.date);
    if (!weekMap.has(wk.key)) {
      weekMap.set(wk.key, { key: wk.key, label: wk.label, days: [] });
    }
    weekMap.get(wk.key).days.push(day);
  }

  const weeks = [...weekMap.values()].sort((a, b) => b.key.localeCompare(a.key));

  listEl.innerHTML = weeks
    .map((wk, idx) => {
      const isCollapsed = !!collapsedWeeks[wk.key];
      const tone = idx % 2 === 0 ? "week-card-a" : "week-card-b";
      return `
        <div class="week-card ${tone}">
          <button type="button" class="week-header" data-week="${wk.key}">
            <span class="week-title">အပတ်စဉ် · ${wk.label}</span>
            <span class="week-toggle-icon">${isCollapsed ? "▸" : "▾"}</span>
          </button>
          <div class="week-body ${isCollapsed ? "hidden" : ""}">
            <div class="week-col-labels">
              <span>နေ့စွဲ</span>
              <span>12:01 PM</span>
              <span>4:30 PM</span>
            </div>
            ${wk.days
              .map(
                d => `
              <div class="day-row">
                <div class="day-date-left">${d.date}</div>
                <div class="day-num-slot">${d.d1201}</div>
                <div class="day-num-slot">${d.d1630}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll(".week-header").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.week;
      collapsedWeeks[k] = !collapsedWeeks[k];
      renderHistory();
    });
  });
}

function renderDreams(query = "") {
  const listEl = document.getElementById("dream-results");
  if (!listEl) return;
  const q = query.trim().toLowerCase();
  const matches = DREAMS.filter(
    d =>
      !q ||
      d.keyword.toLowerCase().includes(q) ||
      d.meaning.toLowerCase().includes(q) ||
      d.numbers.some(n => n.includes(q))
  );

  listEl.innerHTML = matches
    .map(
      d => `
    <div class="dream-item">
      <div>
        <div><strong>${d.keyword}</strong></div>
        <div class="subtext">${d.meaning}</div>
      </div>
      <div class="dream-nums">${d.numbers.join(" / ")}</div>
    </div>
  `
    )
    .join("");
}

function populateYears() {
  const yearSel = document.getElementById("filter-year");
  if (!yearSel) return;
  const currentVal = yearSel.value || "ALL";
  const years = new Set(sanitizeRecordList(records).map(r => r.date.slice(0, 4)));
  const sorted = [...years].sort((a, b) => b.localeCompare(a));
  yearSel.innerHTML =
    `<option value="ALL">နှစ်အားလုံး</option>` +
    sorted.map(y => `<option value="${y}">${y}</option>`).join("");
  yearSel.value = sorted.includes(currentVal) ? currentVal : "ALL";
}

function renderUI() {
  const liveEl = document.getElementById("live-number");
  const timeEl = document.getElementById("updated-time");
  const r12El = document.getElementById("res-1201");
  const r16El = document.getElementById("res-1630");

  if (liveEl) liveEl.textContent = currentLiveState.live;
  if (timeEl) timeEl.textContent = `နောက်ဆုံးရချိန်: ${currentLiveState.date} ${currentLiveState.updatedAt}`;
  if (r12El) r12El.textContent = currentLiveState.res1201;
  if (r16El) r16El.textContent = currentLiveState.res1630;

  populateYears();
  renderStats();
  renderHistory();
}

// ==========================================
// 7. BOOTSTRAP
// ==========================================
initTabs();

document.addEventListener("DOMContentLoaded", () => {
  try { initAds(); } catch {}

  const dreamInput = document.getElementById("dream-search");
  if (dreamInput) {
    dreamInput.addEventListener("input", e => renderDreams(e.target.value));
  }

  ["filter-year", "filter-month", "filter-date"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", renderHistory);
  });

  const resetBtn = document.getElementById("clear-filter-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const y = document.getElementById("filter-year");
      const m = document.getElementById("filter-month");
      const d = document.getElementById("filter-date");
      if (y) y.value = "ALL";
      if (m) m.value = "ALL";
      if (d) d.value = "";
      renderHistory();
    });
  }

  try { renderDreams(""); } catch {}
  try { renderUI(); } catch {}
  fetchLiveData();
  setInterval(fetchLiveData, POLL_INTERVAL_MS);
});

window.addEventListener("load", () => {
  try { initAds(); } catch {}
});
