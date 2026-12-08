// =====================================================================
//  SHARED DATA: edit seasonal events and gift codes HERE ONLY.
//  Both eternal-crown-server-timer.html and snowlotus-server-timer.html
//  load this file, so a change here shows up in both.
//  Keep this file in the same folder as the two HTML files.
//  All dates are "YYYY-MM-DD" and take effect at the daily reset (8:00 AM Eastern).
// =====================================================================

// ===== SEASONAL EVENTS (limited-time) =====
// start = date it starts, end = date it ends (give every event both dates)
const SEASONAL = [
  { name: "Haunted Carnival", start: "2026-10-25", end: "2026-11-15" },
  { name: "Clockwork Vitalis", start: "2026-11-15", end: "2026-11-30" },
  { name: "Slime Collab", start: "2026-12-01", end: "2026-12-27" }
];

// ===== GIFT CODES =====
// code    = the code (this is what gets copied)
// reward  = (optional) what it gives
// expires = date it expires, or "" for no expiry
// Expired codes show "Expired", disable the copy button, and sort to the bottom.
const GIFT_CODES = [
  { code: "ASTRID", reward: "", expires: "2026-12-01" },
  { code: "MUMPKIN", reward: "", expires: "2026-11-17" },
  { code: "CARNIVAL", reward: "", expires: "2026-11-10" },
  { code: "HALLOWEEN", reward: "", expires: "2026-11-03" },
  { code: "SXSTENSURA", reward: "", expires: "" },
  { code: "SS000", reward: "", expires: "" },
  { code: "SS777", reward: "", expires: "" },
  { code: "SS888", reward: "", expires: "" },
  { code: "SS999", reward: "", expires: "" },
  { code: "ZJ777", reward: "", expires: "" },
  { code: "ZJ888", reward: "", expires: "" },
  { code: "ZJ999", reward: "", expires: "" },
  { code: "SXSDCTHANKS", reward: "", expires: "" },
  { code: "SXSFBTHANKS", reward: "", expires: "" },
  { code: "SXSREDDIT", reward: "", expires: "" }
];
