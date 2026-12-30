/* Shared by kpi.html (Top Management KPI Dashboard) and kpi-overview.html (KPI Overview).
   Needs js/departments.js loaded first. Single source for the department list, sheet connections and KPI helpers. */
/* =====================================================
   DEPARTMENTS  (dropdown list)
===================================================== */
/* ready: true  = department has a live system link in the portal
   (js/app.js).  No link = "not finalized" message is shown. */
// hod: copied from the "HOD Name" list in the Google Sheet; a department without one shows "–"
const DEPARTMENTS = [
    { no: 1, name: "Feed Mill", code: "FMD001" },
    { no: 2, name: "Breeder Grower", code: "BGF002" },
    { no: 3, name: "Breeder Layer", code: "BLF003" },
    { no: 4, name: "Hatchery", code: "HCY004" },
    { no: 5, name: "Commercial Broiler", code: "CBF005" },
    { no: 6, name: "Extension", code: "EXD006", hod: "Mr. Sanjeewa", ready: true },
    { no: 7, name: "Live Birds", code: "LBD007", hod: "Mr. Chandana", ready: true },
    { no: 8, name: "Production", code: "PRD008", hod: "Mr. Chandana", ready: true },
    { no: 9, name: "Finished Goods", code: "FGD009", hod: "Mr. Chandana", ready: true },
    { no: 10, name: "Quality Assurance", code: "QAD010", hod: "Ms. Manjula", ready: true },
    { no: 11, name: "Sales Marketing", code: "SMD011", hod: "Mr. Indika" },
    { no: 12, name: "Sales Admin", code: "SAD012", hod: "Mr. Indika", ready: true },
    { no: 13, name: "Human Resources", code: "HRD013", hod: "Mr. Sandun" },
    { no: 14, name: "Payroll", code: "PRD014", hod: "Mr. Sandun" },
    { no: 15, name: "Training and Development", code: "TND015" },
    { no: 16, name: "General Admin", code: "GAD016" },
    { no: 17, name: "Finance", code: "FID017", hod: "Mr. Janith", ready: true, kpiOpen: true, kpiHold: true },
    { no: 18, name: "Transport", code: "TPD018", hod: "Mr. Chandana", ready: true, kpiOpen: true },
    { no: 19, name: "Automotive", code: "AMD019", hod: "Mr. Chandana", ready: true },
    { no: 20, name: "Technical & Maintenance", code: "TMD020", hod: "Mr. Thusitha", ready: true },
    { no: 21, name: "Information Technology", code: "ITD021", hod: "Mr. Prasad" },
    { no: 22, name: "Legal", code: "LGD022", hod: "Mr. Siripala" },
    { no: 23, name: "Internal Audit", code: "AD023", hod: "Mr. Wimalasiri" },
    { no: 24, name: "Farm Coordination", code: "FCD024", hod: "Mr. Upul", ready: true },
    { no: 25, name: "ERP", code: "ERP025", hod: "Mr. Lakmal", ready: true, kpiOpen: true },
    { no: 26, name: "Stores", code: "STO027" },
    { no: 27, name: "Procurement", code: "PRC028", hod: "Mr. Ravindu", ready: true },
    { no: 28, name: "Security", code: "SFY029", hod: "Mr. Priyantha" },
    { no: 29, name: "Feed Operation", code: "FOD030", hod: "Mr. Darshana", ready: true }
];

// A department is live when the portal (js/departments.js) gives it a system link
DEPARTMENTS.forEach(d => {
    const p = (typeof departments !== "undefined" ? departments : []).find(x => x.name === d.name);
    if (p && p.link) d.ready = true;
});

/* =====================================================
   LIVE DATA  (Google Sheet via Apps Script web app)
   Add a department here once its tab is connected.
   key = department no (see DEPARTMENTS above)
===================================================== */
const API_URL = "https://script.google.com/macros/s/AKfycbw0Ym44dosK3FMmajJH9Ox56XKzc9BZku197RiGqIOlHVmnw7HoTswL4ej2Dl_FegHt/exec";

/* All department tabs share the same columns:
   Department Name | Month | KPI No | KPI Name | Value | Standard | Status | ...
   Only rows with Status = "Active" are shown, and only the current
   calendar month's rows are used.

   Optional per-department settings:
     fractionValues  : values are fractions (1 = 100%) while the standard is in %
     fractionPercent : value + unit-less standard are fractions -> shown as % */
const SOURCES = {
    6:  { sheet: "Extension Dep Full Data" },                       // Extention
    7:  { sheet: "Live Bird Dep Summary" },                         // Live Birds
    8:  { sheet: "Production Dep Summary",                          // Production
          fractionPercent: true },
    9:  { sheet: "FG Dep summary", fractionValues: true, cols: 4 },          // Finish Good
    10: { sheet: "QA Dep Summary" },                                // Quality Assuarance
    12: { sheet: "Sales Dep Summary", fractionValues: true },        // Sales Admin
    18: { sheet: "Transport Dep Summary" },                         // Transport
    19: { sheet: "Automobile Dep Summary" },                         // Automobile
    20: { sheet: "Maintenance Dep Summary" },                      // Maintenance
    24: { sheet: "Farm cordination Dep Summary" },                // Farm Cordination
    27: { sheet: "Procurement Dep Summary", fractionValues: true, absent: [4] },   // Procurement
    29: { sheet: "Feedmill Dep Full data" }                        // Feed Operation
};

const OPS = { "≥": ">=", "≤": "<=", ">=": ">=", "<=": "<=", ">": ">", "<": "<", "=": "=" };
const SYM = { ">=": "≥", "<=": "≤", ">": ">", "<": "<", "=": "=" };
const MONTHS = ["january", "february", "march", "april", "may", "june", "july",
                "august", "september", "october", "november", "december"];

const toNum = t => parseFloat(String(t).replace(/,/g, ""));
const fmt = n => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const withUnit = (n, unit) => fmt(n) + (unit ? (unit === "%" ? "%" : " " + unit) : "");

function metricForRow(row, src, fallbackStandard) {
    const parsed = parseStandard(row["Standard"]);
    const std = parsed ? { ...parsed } : (fallbackStandard ? { ...fallbackStandard } : null);
    let value = String(row["Value"] || "").trim() === "" ? NaN : toNum(row["Value"]);
    let unit = std ? std.unit : "";

    if (std && src.fractionPercent && !unit && std.op !== "range" && std.n > 0 && std.n <= 1) {
        std.n *= 100;
        unit = "%";
        if (!isNaN(value)) value *= 100;
    } else if (std && (src.fractionValues || src.fractionPercent) && unit === "%" && !isNaN(value)) {
        value *= 100;
    }
    return { value, unit, standard: std };
}

// "≥ 100 %" | "> 95%" | "≥ 2,500 Kg/hr" | "1.8 – 2.4 kg" | "0.79"
function parseStandard(text) {
    const t = String(text || "").replace(/\s+/g, " ").trim();
    if (!t) return null;
    let m = t.match(/^(-?[\d,.]+)\s*[–-]\s*(-?[\d,.]+)\s*(.*)$/);
    if (m) return { op: "range", n: toNum(m[1]), n2: toNum(m[2]), unit: m[3].trim() };
    m = t.match(/^(≥|≤|>=|<=|>|<|=)?\s*(-?[\d,.]+)\s*(.*)$/);
    if (!m) return null;
    return { op: OPS[m[1]] || null, n: toNum(m[2]), unit: m[3].trim() };
}

function meets(v, std, op) {
    if (isNaN(v) || !std) return null;
    if (std.op === "range") return v >= std.n && v <= std.n2;
    switch (op) {
        case ">=": return v >= std.n;
        case "<=": return v <= std.n;
        case ">":  return v > std.n;
        case "<":  return v < std.n;
        case "=":  return v === std.n;
        default:   return null;
    }
}

// How much of the standard is achieved, in %
//   >= / >  : value / standard          (higher is better; can go above 100%)
//   <= / <  : standard / value          (lower is better, 100% when within the limit)
//   range   : 100% inside, otherwise how close to the nearest limit
function attainment(v, std, op) {
    if (isNaN(v) || !std) return null;
    const clamp = x => Math.max(0, Math.min(100, x));
    const floor0 = x => Math.max(0, x);
    if (std.op === "range") {
        if (v >= std.n && v <= std.n2) return 100;
        return clamp(v < std.n ? (v / std.n) * 100 : (std.n2 / v) * 100);
    }
    if (op === ">=" || op === ">") return std.n > 0 ? floor0((v / std.n) * 100) : (v >= std.n ? 100 : 0);
    if (op === "<=" || op === "<") {
        if (v <= std.n) return 100;
        return v > 0 ? clamp((std.n / v) * 100) : 0;
    }
    return null;
}

// Month text -> sortable number ("December 2026", "2026-12", "12/1/2026", "2026")
function monthKey(t) {
    t = String(t || "").trim();
    let m;
    if ((m = t.match(/^(\d{4})$/))) return new Date(+m[1], 0, 1).getTime();
    if ((m = t.match(/^(\d{4})-(\d{1,2})/))) return new Date(+m[1], +m[2] - 1, 1).getTime();
    if ((m = t.match(/^([A-Za-z]+)[\s-]+(\d{4})$/))) {
        const i = MONTHS.findIndex(x => x.startsWith(m[1].toLowerCase().slice(0, 3)));
        return i >= 0 ? new Date(+m[2], i, 1).getTime() : 0;
    }
    if ((m = t.match(/^Week of (\d{1,2})\/(\d{1,2})\/(\d{4})$/i))) return new Date(+m[3], +m[2] - 1, +m[1]).getTime();   // dd/mm/yyyy
    const d = Date.parse(t);
    return isNaN(d) ? 0 : d;
}
